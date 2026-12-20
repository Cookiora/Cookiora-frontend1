import { MapPin } from "lucide-react";
import { Eyebrow, PillButton, SnowyText } from "@/components/atoms";
import { OPENING_HOURS, SITE } from "@/lib/site";

export function VisitSection() {
  return (
    <section id="visit" className="scroll-mt-20 bg-butter py-20 text-cocoa sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <Eyebrow>Your next little detour</Eyebrow>
          <h2 className="mt-3 max-w-4xl font-display text-6xl leading-[0.9] sm:text-8xl">
            <SnowyText>Meet you at the pink café.</SnowyText>
          </h2>
        </div>
        <div className="rounded-[2rem] border-2 border-foreground bg-card p-7 sticker-shadow">
          <p className="font-extrabold">
            {SITE.streetAddress}
            <br />
            {SITE.cityLine}
          </p>
          <p className="mt-4 text-muted-foreground">Open {OPENING_HOURS}</p>
          <PillButton asChild tone="dark" className="mt-6 text-base">
            <a href={SITE.mapsUrl} target="_blank" rel="noreferrer">
              <MapPin /> Get directions
            </a>
          </PillButton>
        </div>
      </div>
    </section>
  );
}
