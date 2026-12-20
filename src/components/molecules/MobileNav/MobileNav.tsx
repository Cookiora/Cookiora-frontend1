"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_ITEMS } from "@/lib/site";

type MobileNavProps = {
  /** Extra controls shown under the links (e.g. the Christmas theme switch). */
  children?: ReactNode;
};

export function MobileNav({ children }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Button
        type="button"
        variant={null}
        size={null}
        onClick={() => setOpen((current) => !current)}
        className="size-11 rounded-full border border-border bg-card"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label="Toggle navigation"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-y border-border bg-background px-5 py-5"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 font-display text-2xl text-foreground hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
            {children ? (
              <div className="mt-2 border-t border-border px-4 pt-4">{children}</div>
            ) : null}
          </div>
        </nav>
      )}
    </div>
  );
}
