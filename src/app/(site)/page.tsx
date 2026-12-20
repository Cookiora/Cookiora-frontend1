import type { Metadata } from "next";
import {
  CelebrationSection,
  ChristmasSection,
  HeroSection,
  MenuSection,
  SocialSection,
  StorySection,
  TickerSection,
  VisitSection,
} from "@/components";

export const metadata: Metadata = {
  title: "Cookiora | Pink-boxed happiness in Mount Lavinia",
  description:
    "Discover Cookiora’s loaded cookies, fudgy brownies, savoury bakes, drinks and celebration boxes in Mount Lavinia.",
  openGraph: {
    title: "Cookiora | Good things come in pink boxes",
    description:
      "A little bite. A lot of happy. Explore Cookiora’s playful pink world and build your demo treat box.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TickerSection />
      <ChristmasSection />
      <StorySection />
      <MenuSection />
      <SocialSection />
      <CelebrationSection />
      <VisitSection />
    </main>
  );
}
