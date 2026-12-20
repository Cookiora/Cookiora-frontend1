/**
 * Piling-snow simulation drawn on one fixed canvas.
 *
 * Every element marked `data-snow-target` becomes a "pile". Text targets
 * (`data-snow-shape="text"`, set by the SnowyText atom) are rendered once into
 * an offscreen probe canvas to find the real top edge of each letter, so snow
 * settles on the glyphs themselves, slips off steep curves and leaves gaps
 * between letters. Other targets get a flat top edge.
 *
 * Each pile keeps a heightmap of snow depth per 3px column. Landing flakes add
 * to it, a repose pass slides snow sideways so drifts stay soft, and per-column
 * caps keep piles rounded at the ends and thin on slopes.
 */

export type PileEngine = {
  setActive: (active: boolean) => void;
  destroy: () => void;
};

type Flake = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
};

type Pile = {
  isText: boolean;
  offset: number;
  visible: boolean;
  dirty: boolean;
  rect: DOMRect | null;
  /** Size the surface profile was built for. */
  builtWidth: number;
  builtHeight: number;
  /** Top of the solid surface per column, in px below rect.top. NaN = gap. */
  surface: Float32Array;
  /** Most snow each column can hold. */
  caps: Float32Array;
  /** Current snow depth per column. */
  heights: Float32Array;
};

/** Width of one heightmap column, in CSS pixels. */
const COLUMN = 3;
/** Most landing flakes in the air at once. */
const MAX_FLAKES = 90;
/** How much snow one flake adds, relative to its radius. */
const DEPOSIT = 2.2;
/** Largest depth step between neighbouring columns before snow slides. */
const REPOSE = 1.4;
/** How far snow overlaps down into the letter so no seam shows. */
const SINK = 1.2;
/** Spread of one landing flake across neighbouring columns. */
const SPLASH = [-3, -2, -1, 0, 1, 2, 3].map((k) => ({ k, weight: Math.exp(-(k * k) / 3) }));

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function resample(source: Float32Array, length: number) {
  const next = new Float32Array(length);
  if (source.length === 0) return next;
  for (let i = 0; i < length; i++) {
    next[i] = source[Math.floor((i * source.length) / length)] ?? 0;
  }
  return next;
}

function peak(heights: Float32Array) {
  let max = 0;
  for (const height of heights) if (height > max) max = height;
  return max;
}

/** Deepest snow a text target can hold, from its line-box height. */
export const textMaxHeight = (height: number) => clamp(height * 0.11, 3, 13);

let sharedProbe: CanvasRenderingContext2D | null = null;
/** One offscreen canvas reused for every text measurement. */
export function getProbe() {
  sharedProbe ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  return sharedProbe;
}

/** Renders the element's text offscreen and returns the glyph top per column. */
export function textSurface(
  element: HTMLElement,
  width: number,
  height: number,
  probe: CanvasRenderingContext2D,
) {
  const columns = Math.max(1, Math.ceil(width / COLUMN));
  const surface = new Float32Array(columns).fill(Number.NaN);
  const text = element.textContent ?? "";
  const style = getComputedStyle(element);
  const probeWidth = Math.ceil(width) + 2;
  const probeHeight = Math.ceil(height) + 2;

  probe.canvas.width = probeWidth;
  probe.canvas.height = probeHeight;
  probe.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  probe.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
  probe.textBaseline = "alphabetic";
  // Only the alpha channel of this hidden mask is read, so the fill colour is irrelevant.
  probe.fillStyle = "black";

  // Match the browser's inline layout: the font's content box is centred in the line box.
  const metrics = probe.measureText(text);
  const ascent = metrics.fontBoundingBoxAscent;
  const descent = metrics.fontBoundingBoxDescent;
  const baseline = (height - (ascent + descent)) / 2 + ascent;
  probe.fillText(text, 0, baseline);

  const { data } = probe.getImageData(0, 0, probeWidth, probeHeight);
  for (let column = 0; column < columns; column++) {
    const startX = column * COLUMN;
    const endX = Math.min(probeWidth, startX + COLUMN);
    rows: for (let y = 0; y < probeHeight; y++) {
      for (let x = startX; x < endX; x++) {
        if (data[(y * probeWidth + x) * 4 + 3] > 110) {
          surface[column] = y;
          break rows;
        }
      }
    }
  }
  return surface;
}

/** Per-column snow limits: rounded at segment ends, thin on steep slopes. */
export function buildCaps(surface: Float32Array, maxHeight: number) {
  const count = surface.length;
  const caps = new Float32Array(count);
  const fromLeft = new Float32Array(count);
  const fromRight = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    fromLeft[i] = Number.isNaN(surface[i]) ? -1 : i > 0 ? fromLeft[i - 1] + 1 : 0;
  }
  for (let i = count - 1; i >= 0; i--) {
    fromRight[i] = Number.isNaN(surface[i]) ? -1 : i < count - 1 ? fromRight[i + 1] + 1 : 0;
  }
  for (let i = 0; i < count; i++) {
    if (Number.isNaN(surface[i])) continue;
    const left = surface[i - 1] ?? Number.NaN;
    const right = surface[i + 1] ?? Number.NaN;
    const slope =
      Number.isNaN(left) || Number.isNaN(right) ? 0 : Math.abs(right - left) / (2 * COLUMN);
    const taper = 1.2 + Math.min(fromLeft[i], fromRight[i]) * 0.9;
    caps[i] = Math.min(maxHeight, taper) * clamp(1 - slope / 1.4, 0, 1);
  }
  return caps;
}

function fillSegment(
  ctx: CanvasRenderingContext2D,
  left: number,
  top: number,
  right: number,
  surface: Float32Array,
  heights: Float32Array,
  start: number,
  end: number,
) {
  let deepest = 0;
  for (let i = start; i <= end; i++) deepest = Math.max(deepest, heights[i]);
  if (deepest < 0.3) return;

  const x = (i: number) => Math.min(right, left + (i + 0.5) * COLUMN);
  const snowTop = (i: number) => top + surface[i] - heights[i];
  const snowBottom = (i: number) => top + surface[i] + SINK;

  ctx.beginPath();
  ctx.moveTo(x(start) - COLUMN / 2, snowBottom(start));
  ctx.lineTo(x(start), snowTop(start));
  for (let i = start + 1; i <= end; i++) {
    ctx.quadraticCurveTo(
      x(i - 1),
      snowTop(i - 1),
      (x(i - 1) + x(i)) / 2,
      (snowTop(i - 1) + snowTop(i)) / 2,
    );
  }
  ctx.lineTo(x(end), snowTop(end));
  ctx.lineTo(x(end) + COLUMN / 2, snowBottom(end));
  for (let i = end; i >= start; i--) ctx.lineTo(x(i), snowBottom(i));
  ctx.closePath();
  ctx.fill();
}

/**
 * Fills the snow resting on a target whose box starts at (left, top): one
 * shape per run of solid columns, so gaps between letters stay clear.
 */
export function fillSnow(
  ctx: CanvasRenderingContext2D,
  left: number,
  top: number,
  right: number,
  surface: Float32Array,
  heights: Float32Array,
) {
  let start = -1;
  for (let i = 0; i <= surface.length; i++) {
    const solid = i < surface.length && !Number.isNaN(surface[i]);
    if (solid && start < 0) start = i;
    if (!solid && start >= 0) {
      fillSegment(ctx, left, top, right, surface, heights, start, i - 1);
      start = -1;
    }
  }
}

export function createPileEngine(canvas: HTMLCanvasElement): PileEngine {
  const ctx = canvas.getContext("2d");
  const probe = getProbe();
  if (!ctx || !probe) return { setActive: () => {}, destroy: () => {} };

  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const colors = {
    snow: styles.getPropertyValue("--snow").trim() || "white",
    shadow: styles.getPropertyValue("--snow-shadow").trim() || "transparent",
    flake: styles.getPropertyValue("--snowflake").trim() || "white",
  };

  const piles = new Map<HTMLElement, Pile>();
  let flakes: Flake[] = [];
  let active = false;
  let destroyed = false;
  let frame = 0;
  let lastTime = 0;
  let viewWidth = 0;
  let viewHeight = 0;
  let dpr = 1;

  const intersection = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const pile = piles.get(entry.target as HTMLElement);
        if (pile) pile.visible = entry.isIntersecting;
      }
    },
    { rootMargin: "120px 0px" },
  );

  function collectTargets() {
    const found = new Set(document.querySelectorAll<HTMLElement>("[data-snow-target]"));
    for (const element of piles.keys()) {
      if (!found.has(element)) {
        intersection.unobserve(element);
        piles.delete(element);
      }
    }
    for (const element of found) {
      if (piles.has(element)) continue;
      piles.set(element, {
        isText: element.dataset.snowShape === "text",
        offset: Number(element.dataset.snowOffset) || 0,
        visible: false,
        dirty: true,
        rect: null,
        builtWidth: 0,
        builtHeight: 0,
        surface: new Float32Array(0),
        caps: new Float32Array(0),
        heights: new Float32Array(0),
      });
      intersection.observe(element);
    }
  }

  let mutationTimer = 0;
  const mutations = new MutationObserver(() => {
    window.clearTimeout(mutationTimer);
    mutationTimer = window.setTimeout(collectTargets, 200);
  });

  /** Web fonts change glyph shapes, so rebuild every text profile once they load. */
  const invalidateText = () => {
    for (const pile of piles.values()) if (pile.isText) pile.dirty = true;
  };

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    // The canvas's own box (excludes the scrollbar), so drawing isn't stretched.
    viewWidth = canvas.clientWidth || window.innerWidth;
    viewHeight = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.round(viewWidth * dpr);
    canvas.height = Math.round(viewHeight * dpr);
  }

  function measure(element: HTMLElement, pile: Pile) {
    const rect = element.getBoundingClientRect();
    pile.rect = rect;
    const resized =
      Math.abs(rect.width - pile.builtWidth) > 0.5 || Math.abs(rect.height - pile.builtHeight) > 0.5;
    if (!pile.dirty && !resized) return;

    const columns = Math.max(1, Math.ceil(rect.width / COLUMN));
    pile.surface =
      pile.isText && probe
        ? textSurface(element, rect.width, rect.height, probe)
        : new Float32Array(columns).fill(pile.offset);
    const maxHeight = pile.isText ? textMaxHeight(rect.height) : clamp(rect.height * 0.14, 4, 16);
    pile.caps = buildCaps(pile.surface, maxHeight);
    pile.heights = resample(pile.heights, columns);
    pile.builtWidth = rect.width;
    pile.builtHeight = rect.height;
    pile.dirty = false;
  }

  function deposit(pile: Pile, column: number, amount: number) {
    const { heights, surface } = pile;
    for (const { k, weight } of SPLASH) {
      const index = column + k;
      if (index >= 0 && index < heights.length && !Number.isNaN(surface[index])) {
        heights[index] += amount * weight;
      }
    }
  }

  function settle(pile: Pile) {
    const { heights, surface, caps } = pile;
    const last = heights.length - 1;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < last; i++) {
        if (Number.isNaN(surface[i]) || Number.isNaN(surface[i + 1])) continue;
        const diff = heights[i] - heights[i + 1];
        if (Math.abs(diff) <= REPOSE) continue;
        const move = (Math.abs(diff) - REPOSE) * 0.25 * Math.sign(diff);
        heights[i] -= move;
        heights[i + 1] += move;
      }
    }
    for (let i = 0; i <= last; i++) if (heights[i] > caps[i]) heights[i] = caps[i];
  }

  function spawn(visible: Pile[], dt: number) {
    if (flakes.length >= MAX_FLAKES || Math.random() > 0.6 * dt) return;
    const targets = visible.filter(
      (pile) => pile.rect && pile.rect.width > 0 && pile.rect.top > 40 && pile.rect.top < viewHeight,
    );
    if (targets.length === 0) return;

    // Favour wide targets, but not so much that one wide band takes every flake.
    const weights = targets.map((pile) => Math.sqrt(pile.rect?.width ?? 0));
    let pick = Math.random() * weights.reduce((sum, weight) => sum + weight, 0);
    let target = targets[0];
    for (let i = 0; i < targets.length; i++) {
      pick -= weights[i];
      if (pick <= 0) {
        target = targets[i];
        break;
      }
    }
    const rect = target.rect;
    if (!rect) return;

    flakes.push({
      x: rect.left + Math.random() * rect.width,
      y: -8 - Math.random() * 40,
      vx: (Math.random() - 0.5) * 0.3,
      vy: 0.9 + Math.random() * 0.9,
      r: 1.2 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
    });
  }

  function landOn(visible: Pile[], flake: Flake, previousBottom: number) {
    for (const pile of visible) {
      const rect = pile.rect;
      if (!rect || flake.x < rect.left || flake.x >= rect.right) continue;
      const column = Math.min(pile.heights.length - 1, Math.floor((flake.x - rect.left) / COLUMN));
      const top = pile.surface[column];
      if (Number.isNaN(top)) continue; // between letters: keep falling
      const surfaceY = rect.top + top - pile.heights[column];
      // Land only when crossing the surface from above (not when spawned under it).
      if (flake.y + flake.r >= surfaceY && previousBottom <= surfaceY + 4) {
        deposit(pile, column, flake.r * DEPOSIT);
        return true;
      }
    }
    return false;
  }

  function updateFlakes(visible: Pile[], dt: number) {
    if (!active) {
      flakes = [];
      return;
    }
    const next: Flake[] = [];
    for (const flake of flakes) {
      const previousBottom = flake.y + flake.r;
      flake.phase += 0.03 * dt;
      flake.x += (flake.vx + Math.sin(flake.phase) * 0.35) * dt;
      flake.y += flake.vy * dt;
      if (!landOn(visible, flake, previousBottom) && flake.y < viewHeight + 10) next.push(flake);
    }
    flakes = next;
  }

  function drawPile(pile: Pile) {
    const rect = pile.rect;
    if (!ctx || !rect || rect.bottom < -20 || rect.top > viewHeight + 20) return;
    fillSnow(ctx, rect.left, rect.top, rect.right, pile.surface, pile.heights);
  }

  function draw(visible: Pile[]) {
    if (!ctx) return;
    // Re-applied every frame: resizing (or a remount) resets the context state.
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewWidth, viewHeight);

    ctx.fillStyle = colors.snow;
    ctx.shadowColor = colors.shadow;
    ctx.shadowOffsetY = 1.5;
    ctx.shadowBlur = 0;
    for (const pile of visible) drawPile(pile);

    ctx.shadowColor = "transparent";
    ctx.fillStyle = colors.flake;
    for (const flake of flakes) {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function tick(now: number) {
    frame = 0;
    if (destroyed) return;
    const dt = lastTime ? Math.min((now - lastTime) / 16.67, 3) : 1;
    lastTime = now;

    const visible: Pile[] = [];
    for (const [element, pile] of piles) {
      if (!pile.visible) continue;
      measure(element, pile);
      visible.push(pile);
    }

    if (active) spawn(visible, dt);
    updateFlakes(visible, dt);

    let snowLeft = flakes.length > 0;
    const melt = Math.pow(0.9, dt);
    for (const pile of piles.values()) {
      if (!active) for (let i = 0; i < pile.heights.length; i++) pile.heights[i] *= melt;
      if (pile.visible) settle(pile);
      if (!snowLeft && peak(pile.heights) > 0.2) snowLeft = true;
    }

    draw(visible);

    if (active || snowLeft) {
      frame = requestAnimationFrame(tick);
    } else {
      // Fully melted: hand back to the static CSS snow caps.
      lastTime = 0;
      delete root.dataset.snowLive;
    }
  }

  resizeCanvas();
  collectTargets();
  window.addEventListener("resize", resizeCanvas);
  mutations.observe(document.body, { childList: true, subtree: true });
  document.fonts.addEventListener("loadingdone", invalidateText);
  void document.fonts.ready.then(invalidateText);

  return {
    setActive(next) {
      if (destroyed) return;
      active = next;
      if (next) root.dataset.snowLive = "";
      if (!frame) frame = requestAnimationFrame(tick);
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(mutationTimer);
      window.removeEventListener("resize", resizeCanvas);
      document.fonts.removeEventListener("loadingdone", invalidateText);
      intersection.disconnect();
      mutations.disconnect();
      delete root.dataset.snowLive;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}
