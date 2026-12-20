import Image from "next/image";
import { PartyPopper } from "lucide-react";
import { Eyebrow, SnowyText } from "@/components/atoms";
import { CelebrationForm } from "../CelebrationForm";

export function CelebrationSection() {
  return (
    <section id="celebrations" className="scroll-mt-20 bg-blush py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-lg">
          <div className="rotate-[-3deg] overflow-hidden rounded-[2rem] border-2 border-foreground bg-card sticker-shadow">
            <Image
              src="/images/celebration-arch-post.jpg"
              alt="A pink Cookiora celebration arch with a white bow"
              width={545}
              height={640}
              sizes="(min-width: 640px) 512px, 100vw"
              className="aspect-[4/4.5] w-full object-cover"
            />
          </div>
          <div className="absolute -right-3 -bottom-6 flex rotate-3 items-center gap-3 rounded-2xl border-2 border-foreground bg-butter px-5 py-4 text-cocoa sticker-shadow">
            <PartyPopper className="size-6 text-primary" />
            <span className="font-hand text-2xl font-bold">You bring the people.</span>
          </div>
        </div>

        <div className="min-w-0">
          <Eyebrow>Big days taste better</Eyebrow>
          <h2 className="mt-2 font-display text-6xl leading-[0.95] sm:text-7xl">
            <SnowyText>We’ll bring the treats.</SnowyText>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Weddings, engagements, birthdays, office treats and everything in between. Plan your
            enquiry here, then send it straight to Cookiora.
          </p>
          <CelebrationForm />
        </div>
      </div>
    </section>
  );
}
