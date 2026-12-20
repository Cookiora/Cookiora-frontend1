import type { ReactNode } from "react";
import { SiteFooter, SiteHeader, SnowLayer, SnowToggle, WhatsAppButton } from "@/components";
import { CHRISTMAS_ENABLED } from "@/lib/seasonal";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      {children}
      <SiteFooter />
      <WhatsAppButton />
      {CHRISTMAS_ENABLED ? (
        <>
          <SnowLayer />
          <SnowToggle />
        </>
      ) : null}
    </div>
  );
}
