import { cn } from "@/lib/utils";

const BULB_COUNT = 42;
const BULBS = Array.from({ length: BULB_COUNT }, (_, index) => index);

/** A string of twinkling festive lights. Purely decorative. */
export function LightRope({ className }: { className?: string }) {
  return (
    <ul className={cn("lightrope", className)} aria-hidden="true">
      {BULBS.map((bulb) => (
        <li key={bulb} />
      ))}
    </ul>
  );
}
