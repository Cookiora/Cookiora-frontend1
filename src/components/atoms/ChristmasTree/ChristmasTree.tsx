import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { TREE_PATHS, TREE_STAR_PATH } from "./tree-paths";

type ChristmasTreeProps = {
  className?: string;
};

/** Sets the per-shape stagger used by the `animate-tree-star` animation. */
const stagger = (no: number) => ({ "--no": no }) as CSSProperties;

const shapeClass =
  "origin-center [stroke-width:0.2] [transform-box:fill-box] motion-safe:animate-tree-star";

/**
 * Star-burst Christmas tree whose shapes pop in, sparkle, then fall away on a loop.
 * Drawing and animation idea by Uwe Chardon (CodePen).
 */
export function ChristmasTree({ className }: ChristmasTreeProps) {
  return (
    <svg
      viewBox="0 0 131 140"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-auto w-40 overflow-visible", className)}
      aria-hidden="true"
    >
      {TREE_PATHS.map((d, index) => (
        <path
          key={d}
          d={d}
          style={stagger(index + 1)}
          className={cn(shapeClass, "fill-pine stroke-pine")}
        />
      ))}
      <path d={TREE_STAR_PATH} style={stagger(100)} className={cn(shapeClass, "fill-gold stroke-gold")} />
    </svg>
  );
}
