"use client";

import { useLayoutEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CreditCard, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Bow, Eyebrow, PillButton } from "@/components/atoms";
import {
  FormField,
  FulfillmentToggle,
  OrderTotals,
  fieldControlClassName,
} from "@/components/molecules";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/menu";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type Confirmation = { reference: string; total: number };

export function CheckoutView() {
  const { lines, total, fulfillment, clearCart } = useCart();
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  // Next.js keeps visited pages mounted but hidden, so drop the old confirmation on leaving.
  useLayoutEffect(() => () => setConfirmation(null), []);

  function placeDemoOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lines.length === 0) return;
    setConfirmation({ reference: `CK-DEMO-${Date.now().toString().slice(-6)}`, total });
    clearCart();
    toast.success("Your demo order is wrapped!");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (confirmation) {
    return (
      <section className="mx-auto max-w-2xl rounded-[2rem] border-2 border-foreground bg-card p-8 text-center sticker-shadow motion-safe:animate-hero sm:p-12">
        <div className="relative mx-auto grid size-24 place-items-center rounded-full bg-secondary">
          <Check className="size-10 text-primary" />
          <Bow className="absolute -top-7 -right-10 text-accent" />
        </div>
        <Eyebrow className="mt-8">Pretty choices.</Eyebrow>
        <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">
          Your demo order is wrapped!
        </h1>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          Reference <strong className="text-foreground">{confirmation.reference}</strong> ·{" "}
          {formatPrice(confirmation.total)}
        </p>
        <div className="mt-6 rounded-2xl bg-butter p-4 text-sm font-bold text-cocoa">
          No payment was taken and nothing has been sent to the café. This was a website demo.
        </div>
        <PillButton asChild scale="lg" className="mt-8">
          <Link href="/#menu">
            Build another treat box <ArrowRight />
          </Link>
        </PillButton>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="mx-auto max-w-xl py-16 text-center">
        <ShoppingBag className="mx-auto size-14 text-primary" />
        <h1 className="mt-6 font-display text-5xl">Your treat box is empty.</h1>
        <p className="mt-4 text-muted-foreground">
          The checkout is much more fun with a cookie in it.
        </p>
        <PillButton asChild scale="lg" className="mt-7">
          <Link href="/#menu">
            Browse the menu <ArrowRight />
          </Link>
        </PillButton>
      </section>
    );
  }

  return (
    <>
      <Link
        href="/#menu"
        className="inline-flex items-center gap-2 text-sm font-extrabold text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" /> Back to the menu
      </Link>
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Eyebrow>One last little step</Eyebrow>
          <h1 className="mt-2 font-display text-6xl leading-none">Wrap it up.</h1>
        </div>
        <span className="w-fit rounded-full bg-secondary px-4 py-2 text-xs font-black tracking-wide text-secondary-foreground uppercase">
          Demo checkout · No real charge
        </span>
      </div>

      <form
        onSubmit={placeDemoOrder}
        className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_380px]"
      >
        <div className="min-w-0 space-y-6">
          <section className="rounded-[2rem] border border-border bg-card p-6 sm:p-8">
            <FulfillmentToggle />
          </section>

          <section className="rounded-[2rem] border border-border bg-card p-6 sm:p-8">
            <h2 className="font-display text-3xl text-primary">Your details</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <FormField label="Name" htmlFor="checkout-name">
                <Input
                  id="checkout-name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className={fieldControlClassName}
                />
              </FormField>
              <FormField label="Phone" htmlFor="checkout-phone">
                <Input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="07X XXX XXXX"
                  className={fieldControlClassName}
                />
              </FormField>
              {fulfillment === "delivery" ? (
                <FormField
                  label="Colombo delivery address"
                  htmlFor="checkout-address"
                  className="sm:col-span-2"
                >
                  <Textarea
                    id="checkout-address"
                    name="address"
                    required
                    rows={3}
                    autoComplete="street-address"
                    placeholder="Street, area and a helpful landmark"
                    className={cn(fieldControlClassName, "min-h-24 resize-none")}
                  />
                </FormField>
              ) : (
                <div className="rounded-2xl bg-muted p-4 text-sm leading-relaxed text-muted-foreground sm:col-span-2">
                  Pickup from{" "}
                  <strong className="text-foreground">
                    {SITE.streetAddress}, {SITE.city}
                  </strong>
                  , between {SITE.opens} and {SITE.closes}.
                </div>
              )}
            </div>
          </section>

          <section className="rounded-[2rem] border-2 border-primary bg-secondary p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl text-primary">DemoPay</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  A pretend payment step for this preview.
                </p>
              </div>
              <CreditCard className="size-8 text-primary" />
            </div>
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-primary bg-card p-4">
              <span className="size-4 shrink-0 rounded-full border-4 border-primary" />
              <div>
                <p className="text-sm font-extrabold">Demo card ···· 4242</p>
                <p className="text-xs text-muted-foreground">
                  No card details needed. No money moves.
                </p>
              </div>
            </div>
          </section>
        </div>

        <aside className="rounded-[2rem] border-2 border-foreground bg-card p-6 sticker-shadow lg:sticky lg:top-28">
          <h2 className="font-display text-3xl">Your treat box</h2>
          <ul className="mt-5 space-y-4 border-b border-border pb-5">
            {lines.map(({ item, quantity }) => (
              <li key={item.id} className="flex justify-between gap-4 text-sm">
                <span>
                  <strong>{quantity}×</strong> {item.name}
                </span>
                <span className="shrink-0 font-extrabold">
                  {formatPrice(item.price * quantity)}
                </span>
              </li>
            ))}
          </ul>
          <OrderTotals className="mt-5" />
          <PillButton type="submit" scale="lg" className="mt-6 w-full">
            Place demo order · {formatPrice(total)}
          </PillButton>
          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            By continuing, you’re placing a pretend order only. No payment or café order is created.
          </p>
        </aside>
      </form>
    </>
  );
}
