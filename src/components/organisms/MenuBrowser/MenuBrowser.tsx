"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Bow, Eyebrow, PillButton } from "@/components/atoms";
import { QuantityStepper } from "@/components/molecules";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCart } from "@/context/cart-context";
import {
  MENU_CATEGORIES,
  MENU_CATEGORY_EVENT,
  MENU_ITEMS,
  formatPrice,
  type CategoryId,
  type MenuItem,
} from "@/lib/menu";

const CATEGORY_IMAGES: Record<CategoryId, { src: string; alt: string; caption: string }> = {
  cookies: {
    src: "/images/cookie-sharing-post.jpg",
    alt: "A loaded Cookiora cookie on a cream plate",
    caption: "Sharing is optional. Obviously.",
  },
  brownies: {
    src: "/images/brownie-box.jpg",
    alt: "Assorted Cookiora brownies in a pink box",
    caption: "A square deal. A very delicious one.",
  },
  savoury: {
    src: "/images/savoury-buns-post.jpg",
    alt: "Freshly baked Cookiora savoury buns",
    caption: "Not missing, just too good to go unnoticed.",
  },
  sips: {
    src: "/images/frappes-menu.jpg",
    alt: "Cookiora’s five loaded frappes",
    caption: "Whipped, drizzled and extra in the best way.",
  },
  cakes: {
    src: "/images/coffee-post.jpg",
    alt: "A cup of coffee at Cookiora",
    caption: "Cake and coffee: a love story.",
  },
  boxes: {
    src: "/images/pink-gift-boxes.jpg",
    alt: "Pink and red Cookiora gift boxes with white bows",
    caption: "Good things come in pink boxes.",
  },
};

export function MenuBrowser() {
  const [category, setCategory] = useState<CategoryId>("cookies");
  const { addItem, getQuantity, setQuantity } = useCart();
  const image = CATEGORY_IMAGES[category];

  function selectCategory(value: string) {
    const next = MENU_CATEGORIES.find((item) => item.id === value);
    if (next) setCategory(next.id);
  }

  // Lets links elsewhere on the page (e.g. "Pick a gift box") open a specific tab.
  useEffect(() => {
    const onRequest = (event: Event) => {
      if (!(event instanceof CustomEvent)) return;
      const next = MENU_CATEGORIES.find((item) => item.id === event.detail);
      if (next) setCategory(next.id);
    };
    window.addEventListener(MENU_CATEGORY_EVENT, onRequest);
    return () => window.removeEventListener(MENU_CATEGORY_EVENT, onRequest);
  }, []);

  function add(item: MenuItem) {
    addItem(item);
    toast.success(`${item.name} added to your treat box`);
  }

  return (
    <Tabs value={category} onValueChange={selectCategory} className="mt-9 gap-0">
      <TabsList
        aria-label="Menu categories"
        className="w-full justify-start gap-3 overflow-x-auto rounded-none bg-transparent p-1 pb-4 group-data-[orientation=horizontal]/tabs:h-auto"
      >
        {MENU_CATEGORIES.map((item) => (
          <TabsTrigger
            key={item.id}
            value={item.id}
            className="button-press h-auto flex-none rounded-full border-2 border-border bg-card px-5 py-3 font-extrabold text-foreground hover:border-primary hover:text-primary data-[state=active]:border-foreground data-[state=active]:bg-foreground data-[state=active]:text-background"
          >
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 rounded-[2rem] border-2 border-foreground bg-card p-5 sticker-shadow sm:p-8">
          {MENU_CATEGORIES.map((tab) => (
            <TabsContent key={tab.id} value={tab.id}>
              <div className="mb-4 flex items-start justify-between gap-4 border-b-2 border-dashed border-border pb-6">
                <div>
                  <h3 className="font-display text-4xl text-primary">{tab.label}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{tab.note}</p>
                </div>
                <Bow className="shrink-0 text-accent" />
              </div>

              {tab.id === "boxes" && (
                <p className="mb-4 rounded-xl bg-butter px-4 py-3 text-xs font-bold text-cocoa">
                  Concept boxes and prices are invented for this website demo.
                </p>
              )}

              <ul className="grid gap-x-8 md:grid-cols-2">
                {MENU_ITEMS.filter((item) => item.category === tab.id).map((item) => {
                  const quantity = getQuantity(item.id);
                  return (
                    <li
                      key={item.id}
                      className="flex min-h-28 flex-col justify-between gap-4 border-b border-border py-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          {item.group && (
                            <span className="mb-1 block text-[0.65rem] font-black tracking-[0.16em] text-primary uppercase">
                              {item.group}
                            </span>
                          )}
                          <h4 className="font-extrabold">{item.name}</h4>
                          {item.description && (
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                              {item.description}
                            </p>
                          )}
                          {item.concept && (
                            <span className="mt-2 inline-block rounded-full bg-secondary px-2 py-1 text-[0.65rem] font-black text-secondary-foreground uppercase">
                              Concept box
                            </span>
                          )}
                        </div>
                        <span className="shrink-0 font-display text-xl text-primary">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                      <div className="flex justify-end">
                        {quantity === 0 ? (
                          <PillButton
                            type="button"
                            tone="soft"
                            scale="xs"
                            onClick={() => add(item)}
                            aria-label={`Add ${item.name} to cart`}
                          >
                            <Plus /> Add to box
                          </PillButton>
                        ) : (
                          <QuantityStepper
                            tone="primary"
                            itemName={item.name}
                            quantity={quantity}
                            onChange={(next) => setQuantity(item.id, next)}
                          />
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </TabsContent>
          ))}
        </div>

        <aside className="relative overflow-hidden rounded-[2rem] border-2 border-foreground bg-secondary sticker-shadow lg:sticky lg:top-28">
          <div className="relative aspect-[4/4.3] overflow-hidden">
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 360px, 100vw"
              className="object-cover motion-safe:animate-hero"
            />
          </div>
          <div className="border-t-2 border-foreground p-6">
            <Eyebrow>{image.caption}</Eyebrow>
            <p className="mt-2 text-xs font-bold tracking-wide text-muted-foreground uppercase">
              Fresh from Cookiora’s world
            </p>
          </div>
        </aside>
      </div>
    </Tabs>
  );
}
