"use client";

import { useId } from "react";
import { Bike, Store } from "lucide-react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCart } from "@/context/cart-context";
import { COLOMBO_DELIVERY_FEE } from "@/lib/cart";
import { formatPrice } from "@/lib/menu";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "pickup", label: "Pickup", detail: "Old Quarry Road", icon: Store },
  {
    value: "delivery",
    label: "Delivery",
    detail: `${formatPrice(COLOMBO_DELIVERY_FEE)} in Colombo`,
    icon: Bike,
  },
] as const;

export function FulfillmentToggle() {
  const { fulfillment, setFulfillment } = useCart();
  const id = useId();

  return (
    <div>
      <p id={`${id}-legend`} className="mb-3 text-sm font-extrabold">
        How would you like your treats?
      </p>
      <RadioGroup
        value={fulfillment}
        onValueChange={(value) => setFulfillment(value === "delivery" ? "delivery" : "pickup")}
        aria-labelledby={`${id}-legend`}
        className="grid-cols-2"
      >
        {OPTIONS.map(({ value, label, detail, icon: Icon }) => (
          <Label
            key={value}
            htmlFor={`${id}-${value}`}
            className={cn(
              "relative cursor-pointer flex-col items-start rounded-2xl border-2 p-4 text-base leading-normal transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50",
              fulfillment === value ? "border-primary bg-secondary" : "border-border bg-card",
            )}
          >
            <RadioGroupItem
              id={`${id}-${value}`}
              value={value}
              className="pointer-events-none absolute opacity-0"
            />
            <Icon className="size-5 text-primary" />
            <span className="font-extrabold">{label}</span>
            <span className="text-xs leading-relaxed font-normal text-muted-foreground">
              {detail}
            </span>
          </Label>
        ))}
      </RadioGroup>
      {fulfillment === "delivery" && (
        <p className="mt-3 rounded-xl bg-muted px-3 py-2 text-xs font-bold text-muted-foreground">
          One-day delivery inside Colombo.
        </p>
      )}
    </div>
  );
}
