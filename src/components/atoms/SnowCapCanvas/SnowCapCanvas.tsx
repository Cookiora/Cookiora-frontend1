"use client";

import { useEffect, useRef } from "react";
import { registerSnowCap } from "@/lib/snow/caps";

/**
 * Static snow cap for one word (place inside a `relative` word box). Painted
 * after hydration from the real letter shapes; hidden while the desktop
 * piling-snow canvas draws live drifts, and when the festive theme is off.
 */
export function SnowCapCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    return canvas ? registerSnowCap(canvas) : undefined;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -top-4 left-0 h-[calc(100%+1rem)] w-full everyday:hidden snow-live:hidden"
    />
  );
}
