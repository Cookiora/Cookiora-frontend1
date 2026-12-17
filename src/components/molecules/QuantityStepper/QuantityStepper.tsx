"use client";

import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type QuantityStepperProps = {
  itemName: string;
  quantity: number;
  onChange: (quantity: number) => void;
  tone?: "outline" | "primary";
};

export function QuantityStepper({
  itemName,
  quantity,
  onChange,
  tone = "outline",
}: QuantityStepperProps) {
  const buttonClassName = cn(
    "size-7 rounded-full",
    tone === "primary" ? "hover:bg-accent" : "hover:bg-secondary",
  );

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-full px-2 py-1",
        tone === "primary" ? "bg-primary text-primary-foreground" : "border border-border",
      )}
    >
      <Button
        type="button"
        variant={null}
        size={null}
        onClick={() => onChange(quantity - 1)}
        className={buttonClassName}
        aria-label={`Decrease ${itemName} quantity`}
      >
        <Minus className="size-3.5" />
      </Button>
      <span className="min-w-4 text-center text-sm font-extrabold">{quantity}</span>
      <Button
        type="button"
        variant={null}
        size={null}
        onClick={() => onChange(quantity + 1)}
        className={buttonClassName}
        aria-label={`Increase ${itemName} quantity`}
      >
        <Plus className="size-3.5" />
      </Button>
    </div>
  );
}
