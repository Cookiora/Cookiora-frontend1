"use client";

import { ShoppingBag } from "lucide-react";
import { PillButton } from "@/components/atoms";
import { useCart } from "@/context/cart-context";

export function CartButton() {
  const { itemCount, setIsOpen } = useCart();

  return (
    <PillButton
      type="button"
      tone="dark"
      onClick={() => setIsOpen(true)}
      className="h-11 px-4 py-0 sm:px-5"
      aria-label={`Open cart with ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
    >
      <ShoppingBag />
      <span className="hidden sm:inline">Your treats</span>
      <span className="grid h-6 min-w-6 place-items-center rounded-full bg-secondary px-1 text-xs text-secondary-foreground">
        {itemCount}
      </span>
    </PillButton>
  );
}
