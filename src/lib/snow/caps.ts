/**
 * Static snow caps: settled snow drawn once per word, following the real letter
 * tops (same profile as the live piling snow). Used wherever live snow isn't
 * running: small screens, reduced motion, snow paused.
 *
 * Canvases register themselves after they hydrate. One shared ResizeObserver
 * repaints a word when its size changes (viewport, web font swapping in).
 */
import { buildCaps, fillSnow, getProbe, textMaxHeight, textSurface } from "./engine";

/**
 * Space above each word that its cap canvas covers, in CSS px. Must match the
 * canvas classes in SnowCapCanvas (`-top-4`, `h-[calc(100%+1rem)]`).
 */
export const CAP_PAD = 16;

type CapColors = { snow: string; shadow: string };

let colors: CapColors | null = null;
let resize: ResizeObserver | null = null;
const canvasByWord = new Map<Element, HTMLCanvasElement>();

function readColors(): CapColors {
  colors ??= (() => {
    const styles = getComputedStyle(document.documentElement);
    return {
      snow: styles.getPropertyValue("--snow").trim() || "white",
      shadow: styles.getPropertyValue("--snow-shadow").trim() || "transparent",
    };
  })();
  return colors;
}

function paintCap(canvas: HTMLCanvasElement) {
  const word = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  const probe = getProbe();
  if (!word || !ctx || !probe) return;

  // Layout size, unaffected by entrance transforms.
  const width = word.offsetWidth;
  const height = word.offsetHeight;
  if (width === 0 || height === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.ceil(width * dpr);
  canvas.height = Math.ceil((height + CAP_PAD) * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const surface = textSurface(word, width, height, probe);
  const caps = buildCaps(surface, textMaxHeight(height));
  // A gentle wave so the drift doesn't look machine-flat.
  const heights = caps.map((cap, i) => cap * (0.75 + 0.15 * Math.sin(i * 0.45 + width)));

  const { snow, shadow } = readColors();
  ctx.fillStyle = snow;
  ctx.shadowColor = shadow;
  ctx.shadowOffsetY = 1.5;
  fillSnow(ctx, 0, CAP_PAD, width, surface, heights);
}

const repaintAll = () => canvasByWord.forEach(paintCap);

function ensureObservers() {
  if (resize) return resize;
  resize = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const canvas = canvasByWord.get(entry.target);
      if (canvas) paintCap(canvas);
    }
  });
  document.fonts.addEventListener("loadingdone", repaintAll);
  void document.fonts.ready.then(repaintAll);
  return resize;
}

/** Starts painting a cap canvas; returns the cleanup for when it unmounts. */
export function registerSnowCap(canvas: HTMLCanvasElement) {
  const word = canvas.parentElement;
  if (!word) return () => {};
  canvasByWord.set(word, canvas);
  ensureObservers().observe(word); // Observing paints it straight away.

  return () => {
    resize?.unobserve(word);
    canvasByWord.delete(word);
  };
}
