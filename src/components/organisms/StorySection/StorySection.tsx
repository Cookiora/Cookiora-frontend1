"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Bow, Eyebrow, PillButton, SnowyText } from "@/components/atoms";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    eyebrow: "Chapter one · The craving",
    title: "A little café with big bow energy.",
    text: "In Mount Lavinia, Cookiora turns loaded cookies, fudgy brownies and cheesy savouries into little reasons to smile.",
    image: "/images/cafe-cups.jpg",
    alt: "Pink Cookiora cups arranged inside the Mount Lavinia café",
    note: "Flavors that inspire smiles",
  },
  {
    eyebrow: "Chapter two · The pink box",
    title: "Then we tied it all with a bow.",
    text: "Pink boxes. Red ribbons. Bakes for birthdays, break-ups and just-because days. Happiness looks good wrapped in pink.",
    image: "/images/brownie-box.jpg",
    alt: "Assorted Cookiora brownies arranged in a pink gift box",
    note: "Made for your main-character moments",
  },
];

export function StorySection() {
  const [active, setActive] = useState(0);
  const slide = SLIDES[active];

  const showPrevious = () => setActive((active - 1 + SLIDES.length) % SLIDES.length);
  const showNext = () => setActive((active + 1) % SLIDES.length);

  return (
    <section id="story" className="scroll-mt-20 overflow-hidden bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <Eyebrow>Our tiny love story</Eyebrow>
            <h2 className="mt-2 font-display text-5xl leading-none sm:text-6xl">
              <SnowyText>Two chapters. Plenty of crumbs.</SnowyText>
            </h2>
          </div>
          <div className="hidden gap-3 sm:flex">
            <PillButton
              type="button"
              tone="outline"
              onClick={showPrevious}
              className="size-12 bg-transparent p-0 hover:bg-foreground hover:text-background"
              aria-label="Previous story chapter"
            >
              <ArrowLeft className="size-5" />
            </PillButton>
            <PillButton
              type="button"
              tone="dark"
              onClick={showNext}
              className="size-12 p-0"
              aria-label="Next story chapter"
            >
              <ArrowRight className="size-5" />
            </PillButton>
          </div>
        </div>

        <div className="grid overflow-hidden rounded-[2rem] border-2 border-foreground bg-card sticker-shadow lg:grid-cols-2">
          <div
            key={active}
            className="relative min-h-[320px] overflow-hidden motion-safe:animate-hero lg:min-h-[520px]"
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="(min-width: 1280px) 608px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-border bg-background/95 px-5 py-4 font-hand text-2xl font-bold text-primary backdrop-blur-sm">
              “{slide.note}”
            </div>
          </div>
          <div className="paper-texture relative flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <Bow className="absolute top-8 right-8 h-14 w-20 text-primary motion-safe:animate-bow" />
            <div aria-live="polite">
              <p className="text-xs font-black tracking-[0.18em] text-primary uppercase">
                {slide.eyebrow}
              </p>
              <h3 className="mt-6 max-w-lg font-display text-5xl leading-[1.02] sm:text-6xl">
                {slide.title}
              </h3>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
                {slide.text}
              </p>
            </div>
            <div
              role="group"
              className="mt-10 flex items-center gap-3"
              aria-label={`Story chapter ${active + 1} of ${SLIDES.length}`}
            >
              {SLIDES.map((item, index) => (
                <button
                  key={item.eyebrow}
                  type="button"
                  onClick={() => setActive(index)}
                  className={cn(
                    "h-3 rounded-full transition-all",
                    index === active ? "w-12 bg-primary" : "w-3 bg-border hover:bg-primary",
                  )}
                  aria-label={`Show story chapter ${index + 1}`}
                  aria-current={index === active ? "step" : undefined}
                />
              ))}
              <span className="ml-2 text-sm font-extrabold text-muted-foreground">
                0{active + 1} / 0{SLIDES.length}
              </span>
            </div>
            <div className="mt-8 flex gap-3 sm:hidden">
              <PillButton
                type="button"
                tone="outline"
                onClick={showPrevious}
                className="bg-transparent py-2 text-base"
              >
                Previous
              </PillButton>
              <PillButton type="button" tone="dark" onClick={showNext} className="py-2 text-base">
                Next
              </PillButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
