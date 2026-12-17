import type { ReactNode } from "react";
import { SiteFooter, SiteHeader, WhatsAppButton } from "@/components";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      {children}
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
