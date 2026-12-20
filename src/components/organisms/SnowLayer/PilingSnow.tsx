"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPileEngine, type PileEngine } from "@/lib/snow/engine";

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(onChange: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const getDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;
const getServerDesktop = () => false;

/**
 * Snow that lands on and piles up along headline letters (and other
 * `data-snow-target` elements). Desktop only; smaller screens keep the static
 * CSS snow caps.
 */
export function PilingSnow({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<PileEngine | null>(null);
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktop, getServerDesktop);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!isDesktop || !canvas) return;
    const engine = createPileEngine(canvas);
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [isDesktop]);

  useEffect(() => {
    engineRef.current?.setActive(active);
  }, [active, isDesktop]);

  if (!isDesktop) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[35] size-full"
    />
  );
}
