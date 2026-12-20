import { CHRISTMAS_ENABLED } from "@/lib/seasonal";
import { cn } from "@/lib/utils";
import { SnowCapCanvas } from "../SnowCapCanvas";

type SnowyTextProps = {
  children: string;
  className?: string;
};

/**
 * Splits text into words that collect snow: a static cap that follows the
 * letter shapes by default, and real snow piling up on the letters on desktop
 * while the live snow canvas runs.
 * Renders plain text when the seasonal theme is switched off.
 */
export function SnowyText({ children, className }: SnowyTextProps) {
  if (!CHRISTMAS_ENABLED) return children;

  const words = children.split(/\s+/).filter(Boolean);

  return (
    <>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span
            data-snow-target=""
            data-snow-shape="text"
            className={cn("relative inline-block", className)}
          >
            {word}
            <SnowCapCanvas />
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
