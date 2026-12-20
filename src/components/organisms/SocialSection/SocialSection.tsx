import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, InstagramIcon, PillButton, SnowyText } from "@/components/atoms";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const POSTS = [
  {
    image: "/images/savoury-deal-post.jpg",
    alt: "Cookiora savoury pastry deal post",
    href: "https://www.instagram.com/cookiora.lk/p/DhAmGymNhUW/",
    caption: "Your dinner plans, sorted.",
  },
  {
    image: "/images/lotus-cookie-post.jpg",
    alt: "Cookiora Lotus Luxe cookie post",
    href: "https://www.instagram.com/cookiora.lk/p/DhAiWDETDQ7/",
    caption: "Lotus Luxe looking lovely.",
  },
  {
    image: "/images/savoury-buns-post.jpg",
    alt: "Fresh Cookiora savoury buns",
    href: "https://www.instagram.com/cookiora.lk/reel/DhAgLJathCJ/",
    caption: "Freshly baked, fully irresistible.",
  },
  {
    image: "/images/coffee-post.jpg",
    alt: "A creamy Cookiora coffee",
    href: "https://www.instagram.com/cookiora.lk/reel/Dg9TA43Nrsx/",
    caption: "A little coffee break.",
  },
  {
    image: "/images/emergency-cookie-post.jpg",
    alt: "Cookiora emergency cookie campaign",
    href: "https://www.instagram.com/cookiora.lk/p/Dg7vn1bt9zo/",
    caption: "In case of emergency…",
  },
  {
    image: "/images/cheese-bomb-post.jpg",
    alt: "Cookiora’s playful cheese bomb poster",
    href: SITE.instagramUrl,
    caption: "Have you seen our cheese bomb?",
  },
];

const TILTS = ["-rotate-2", "rotate-1", "rotate-2"];

export function SocialSection() {
  return (
    <section className="overflow-hidden bg-foreground py-20 text-background sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Eyebrow className="text-secondary">Fresh from the grid</Eyebrow>
            <h2 className="mt-2 font-display text-6xl leading-none sm:text-7xl">
              <SnowyText>Worth a double tap.</SnowyText>
            </h2>
          </div>
          <PillButton asChild className="w-fit text-base">
            <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">
              <InstagramIcon className="size-5" /> {SITE.instagramHandle} <ArrowUpRight />
            </a>
          </PillButton>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {POSTS.map((post, index) => (
            <a
              key={post.image}
              href={post.href}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "group relative block overflow-hidden rounded-2xl border-2 border-background/70 bg-card transition-transform duration-300 hover:z-10 hover:scale-[1.03] hover:rotate-0",
                TILTS[index % TILTS.length],
              )}
            >
              <Image
                src={post.image}
                alt={post.alt}
                width={640}
                height={640}
                sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, 50vw"
                className="aspect-square w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-foreground/90 px-4 py-3 text-background transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:hover)]:opacity-0">
                <span className="text-xs font-extrabold sm:text-sm">{post.caption}</span>
                <ArrowUpRight className="size-4 shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
