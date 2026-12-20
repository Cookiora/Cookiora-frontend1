import { Bow } from "@/components/atoms";
import { CHRISTMAS_ENABLED, FESTIVE_TICKER_ITEMS } from "@/lib/seasonal";
import { cn } from "@/lib/utils";

const EVERYDAY_TICKER_ITEMS = [
  "Loaded cookies",
  "Fudgy brownies",
  "Cheesy savouries",
  "Pretty pink boxes",
  "Coffee & frappes",
];

/**
 * With the festive theme available, both sets are rendered and CSS shows the
 * one matching the visitor's theme switch (`everyday:` variant).
 */
const TICKER_SETS = CHRISTMAS_ENABLED
  ? [
      { items: FESTIVE_TICKER_ITEMS, className: "flex everyday:hidden" },
      { items: EVERYDAY_TICKER_ITEMS, className: "hidden everyday:flex" },
    ]
  : [{ items: EVERYDAY_TICKER_ITEMS, className: "flex" }];

export function TickerSection() {
  return (
    <div
      data-snow-target={CHRISTMAS_ENABLED ? "" : undefined}
      className="overflow-hidden border-y-2 border-foreground bg-accent py-4 text-accent-foreground"
    >
      <div className="flex w-max motion-safe:animate-marquee">
        {/* Rendered twice so the loop has no visible seam. */}
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
            {TICKER_SETS.map((set) => (
              <div key={set.className} className={cn("items-center", set.className)}>
                {set.items.map((item) => (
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
        ))}
      </div>
    </div>
  );
}
