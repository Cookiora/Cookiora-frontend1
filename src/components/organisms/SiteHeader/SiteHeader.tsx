import Link from "next/link";
import { Logo } from "@/components/atoms";
import { CartButton, MobileNav } from "@/components/molecules";
import { COLOMBO_DELIVERY_FEE } from "@/lib/cart";
import { formatPrice } from "@/lib/menu";
import { NAV_ITEMS } from "@/lib/site";

export function SiteHeader() {
  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-xs font-extrabold tracking-[0.12em] text-primary-foreground uppercase sm:text-sm">
        Colombo delivery {formatPrice(COLOMBO_DELIVERY_FEE)} <span className="mx-2">✦</span> One-day
        delivery inside Colombo
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo />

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
            <CartButton />
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}
