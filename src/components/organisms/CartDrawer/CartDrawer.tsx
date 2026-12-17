"use client";

import Link from "next/link";
import { ShoppingBag, Trash2, X } from "lucide-react";
import { Bow, PillButton } from "@/components/atoms";
import { FulfillmentToggle, OrderTotals, QuantityStepper } from "@/components/molecules";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/menu";

export function CartDrawer() {
  const { lines, isOpen, setIsOpen, setQuantity } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        showCloseButton={false}
        className="h-dvh w-full gap-0 border-border shadow-pink sm:max-w-md"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <SheetTitle className="font-display text-3xl font-normal text-primary">
              Your treat box
            </SheetTitle>
            <SheetDescription className="mt-1">Good choices, all in one place.</SheetDescription>
          </div>
          <SheetClose asChild>
            <Button
              variant={null}
              size={null}
              className="size-10 rounded-full border border-border bg-card hover:bg-secondary"
              aria-label="Close cart"
            >
              <X className="size-5" />
            </Button>
          </SheetClose>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="relative mb-6 grid size-28 place-items-center rounded-full bg-secondary">
              <ShoppingBag className="size-10 text-primary" />
              <Bow className="absolute -top-5 -right-7 text-accent" />
            </div>
            <h2 className="font-display text-3xl">Your box is feeling light</h2>
            <p className="mt-3 max-w-xs text-muted-foreground">
              Add a cookie, a brownie, or both. We won’t judge.
            </p>
            <PillButton asChild className="mt-6 px-6 text-base">
              <Link href="/#menu" onClick={() => setIsOpen(false)}>
                Find a favourite
              </Link>
            </PillButton>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
              <ul className="space-y-4">
                {lines.map(({ item, quantity }) => (
                  <li key={item.id} className="rounded-2xl border border-border bg-card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-extrabold">{item.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {formatPrice(item.price)} each
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant={null}
                        size={null}
                        onClick={() => setQuantity(item.id, 0)}
                        className="size-8 rounded-full text-muted-foreground hover:bg-secondary hover:text-primary"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <QuantityStepper
                        itemName={item.name}
                        quantity={quantity}
                        onChange={(next) => setQuantity(item.id, next)}
                      />
                      <span className="font-display text-xl text-primary">
                        {formatPrice(item.price * quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <FulfillmentToggle />
            </div>

            <div className="border-t border-border bg-card px-6 py-5">
              <OrderTotals />
              <PillButton asChild scale="lg" className="mt-5 w-full">
                <Link href="/checkout" onClick={() => setIsOpen(false)}>
                  Continue to demo checkout
                </Link>
              </PillButton>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Demo only — no real payment will be taken.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
