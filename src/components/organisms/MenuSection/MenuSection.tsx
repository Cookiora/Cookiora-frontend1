import { Eyebrow, SnowyText } from "@/components/atoms";
import { MenuBrowser } from "../MenuBrowser";

export function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Pick your pleasure</Eyebrow>
            <h2 className="mt-2 font-display text-6xl leading-none sm:text-7xl">
              <SnowyText>The good stuff.</SnowyText>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Every craving gets its own moment. Add your favourites now; pickup and delivery choices
            come next.
          </p>
        </div>
        <MenuBrowser />
      </div>
    </section>
  );
}
