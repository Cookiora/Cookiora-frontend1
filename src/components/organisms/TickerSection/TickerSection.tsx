import { Bow } from "@/components/atoms";

const TICKER_ITEMS = [
  "Loaded cookies",
  "Fudgy brownies",
  "Cheesy savouries",
  "Pretty pink boxes",
  "Coffee & frappes",
];

export function TickerSection() {
  return (
    <div className="overflow-hidden border-y-2 border-foreground bg-accent py-4 text-accent-foreground">
      <div className="flex w-max motion-safe:animate-marquee">
        {/* Rendered twice so the loop has no visible seam. */}
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
            {TICKER_ITEMS.map((item) => (
              <div key={item} className="flex items-center">
                <span className="px-7 font-display text-2xl whitespace-nowrap sm:text-3xl">
                  {item}
                </span>
                <Bow className="h-6 w-9 shrink-0" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
