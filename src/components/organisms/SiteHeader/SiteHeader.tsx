import Link from "next/link";
import { Logo } from "@/components/atoms";
import { CartButton, FestiveSwitch, LightRope, MobileNav } from "@/components/molecules";
import { COLOMBO_DELIVERY_FEE } from "@/lib/cart";
import { formatPrice } from "@/lib/menu";
import { CHRISTMAS_ENABLED, FESTIVE_BANNER } from "@/lib/seasonal";
import { NAV_ITEMS } from "@/lib/site";

export function SiteHeader() {
  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-xs font-extrabold tracking-[0.12em] text-primary-foreground uppercase sm:text-sm">
        {CHRISTMAS_ENABLED ? (
          <span className="everyday:hidden">
            {FESTIVE_BANNER} <span className="mx-2">✦</span>
          </span>
        ) : null}
        Colombo delivery {formatPrice(COLOMBO_DELIVERY_FEE)}
        {/* With the festive greeting added, keep the mobile banner to one line. */}
        <span className={CHRISTMAS_ENABLED ? "hidden sm:inline everyday:inline" : undefined}>
          {" "}
          <span className="mx-2">✦</span> One-day delivery inside Colombo
        </span>
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        {CHRISTMAS_ENABLED ? (
          <LightRope className="absolute inset-x-0 top-full everyday:hidden" />
        ) : null}
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo festive={CHRISTMAS_ENABLED} />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-extrabold text-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {CHRISTMAS_ENABLED ? (
              <FestiveSwitch className="mr-1 hidden h-11 rounded-full border border-border bg-card px-3 lg:flex" />
            ) : null}
            <CartButton />
            <MobileNav>{CHRISTMAS_ENABLED ? <FestiveSwitch showLabel /> : null}</MobileNav>
          </div>
        </div>
      </header>
    </>
  );
}
