"use client";

import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/menu";
import { cn } from "@/lib/utils";

export function OrderTotals({ className }: { className?: string }) {
  const { subtotal, deliveryFee, total, fulfillment } = useCart();

  return (
    <dl className={cn("space-y-3 text-sm", className)}>
      <div className="flex justify-between text-muted-foreground">
        <dt>Subtotal</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between text-muted-foreground">
        <dt>{fulfillment === "delivery" ? "Colombo delivery" : "Pickup"}</dt>
        <dd>{deliveryFee ? formatPrice(deliveryFee) : "Free"}</dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-border pt-4 text-xl font-extrabold">
        <dt>Total</dt>
        <dd className="font-display text-2xl font-normal text-primary">{formatPrice(total)}</dd>
      </div>
    </dl>
  );
}
