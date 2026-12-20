import { Gift } from "lucide-react";
import { ChristmasTree, Eyebrow, SnowyText } from "@/components/atoms";
import { MenuCategoryLink } from "@/components/molecules";
import { CHRISTMAS_ENABLED, CHRISTMAS_SECTION } from "@/lib/seasonal";

/** Festive band promoting gift boxes, with the big glowing star tree. */
export function ChristmasSection() {
  if (!CHRISTMAS_ENABLED) return null;

  return (
    <section
      id="christmas"
      className="relative scroll-mt-20 overflow-hidden bg-evergreen text-evergreen-foreground everyday:hidden"
    >
      <div className="snow-scallop absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-24 pb-16 sm:px-8 sm:pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:pb-20">
        <div>
          <Eyebrow className="text-gold">{CHRISTMAS_SECTION.eyebrow}</Eyebrow>
          <h2 className="mt-3 font-display text-6xl leading-none text-secondary sm:text-7xl">
            <SnowyText>{CHRISTMAS_SECTION.title}</SnowyText>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-evergreen-foreground/85">
            {CHRISTMAS_SECTION.body}
          </p>
          <MenuCategoryLink category="boxes" className="mt-9">
            <Gift className="size-5" /> {CHRISTMAS_SECTION.cta}
          </MenuCategoryLink>
          <p className="mt-8 font-hand text-2xl text-evergreen-foreground/90">
            {CHRISTMAS_SECTION.note}
          </p>
        </div>

        <div className="tree-glow mx-auto flex w-full max-w-md justify-center p-6 sm:p-10">
          <ChristmasTree tone="holly" goldEvery={6} className="w-64 sm:w-80 lg:w-full" />
        </div>
      </div>
    </section>
  );
}
