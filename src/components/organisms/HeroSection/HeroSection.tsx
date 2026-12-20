import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Clock, MapPin } from "lucide-react";
import { Bow, ChristmasTree, PillButton, SnowyText } from "@/components/atoms";
import { ChristmasCountdown } from "@/components/molecules";
import { CHRISTMAS_ENABLED } from "@/lib/seasonal";
import { OPENING_HOURS } from "@/lib/site";
import { cn } from "@/lib/utils";

const stickerPosition = "absolute top-8 -left-4 rotate-[-8deg] sm:-left-10";

export function HeroSection() {
  return (
    <section className="paper-texture relative overflow-hidden">
      <Bow
        className="pointer-events-none absolute -top-10 left-[42%] h-56 w-80 rotate-12 text-secondary"
        strokeWidth={0.8}
      />
      <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="relative z-10 motion-safe:animate-hero">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary bg-card px-4 py-2 text-xs font-black tracking-[0.12em] text-primary uppercase">
            <span className="size-2 rounded-full bg-primary" /> Mount Lavinia’s pinkest little café
          </div>
          <h1 className="mt-7 max-w-3xl font-display text-[clamp(4.2rem,8vw,7.8rem)] leading-[0.84] tracking-[-0.035em] text-foreground">
            <SnowyText>Good things come in</SnowyText>{" "}
            <span className="relative inline-block text-primary">
              <SnowyText>pink boxes.</SnowyText>
              <Bow className="absolute -top-10 -right-12 h-12 w-16 rotate-12 text-accent sm:-right-16 sm:h-16 sm:w-20" />
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Loaded cookies, fudgy brownies and savoury little joys — made to make your day, then tied
            up with a bow.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <PillButton asChild scale="xl" className="shadow-pink">
              <Link href="/#menu">
                Explore the menu <ArrowDown className="size-5" />
              </Link>
            </PillButton>
            <PillButton asChild tone="outline" scale="xl">
              <Link href="/#story">
                Our little story <ArrowRight className="size-5" />
              </Link>
            </PillButton>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-bold text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Clock className="size-4 text-primary" /> {OPENING_HOURS}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-primary" /> Old Quarry Road, Mount Lavinia
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl pb-10 lg:pb-0">
          <div className="dot-grid absolute -top-10 -right-8 size-48 rounded-full" />
          {CHRISTMAS_ENABLED ? (
            <ChristmasTree className="absolute -top-28 -right-4 w-36 everyday:hidden sm:-right-10 sm:w-48" />
          ) : null}
          <div className="relative rotate-3 overflow-hidden rounded-[2rem] border-2 border-foreground bg-card p-3 sticker-shadow motion-safe:animate-hero">
            <Image
              src="/images/pink-gift-boxes.jpg"
              alt="Cookiora’s pink and red gift boxes with signature white bows"
              width={714}
              height={952}
              preload
              fetchPriority="high"
              sizes="(min-width: 640px) 552px, 100vw"
              className="aspect-[4/4.7] w-full rounded-[1.5rem] object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -left-3 w-36 rotate-[-8deg] overflow-hidden rounded-2xl border-2 border-foreground bg-card p-2 sticker-shadow motion-safe:animate-float sm:-left-8 sm:w-48">
            <Image
              src="/images/lotus-cookie-post.jpg"
              alt="Cookiora Lotus Luxe loaded cookie"
              width={522}
              height={640}
              loading="eager"
              sizes="192px"
              className="aspect-square w-full rounded-xl object-cover"
            />
          </div>
          {CHRISTMAS_ENABLED ? (
            <ChristmasCountdown className={`${stickerPosition} everyday:hidden`} />
          ) : null}
          {/* The everyday sticker comes back when a visitor switches the festive theme off. */}
          <div
            className={cn(
              stickerPosition,
              "rounded-xl border-2 border-foreground bg-butter px-4 py-3 font-hand text-2xl font-bold text-cocoa sticker-shadow",
              CHRISTMAS_ENABLED && "hidden everyday:block",
            )}
          >
            Bows &gt; boring
          </div>
          <div className="absolute right-0 -bottom-5 rotate-3 rounded-full border-2 border-foreground bg-secondary px-5 py-3 text-xs font-black tracking-wide text-secondary-foreground uppercase sm:right-6">
            Flavors that inspire smiles
          </div>
        </div>
      </div>
    </section>
  );
}
