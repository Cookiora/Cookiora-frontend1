import type { Metadata } from "next";
import { CheckoutView } from "@/components";

export const metadata: Metadata = {
  title: "Demo Checkout | Cookiora",
  description:
    "Review your Cookiora treat box, choose pickup or Colombo delivery and try the no-charge demo checkout.",
  openGraph: {
    title: "Your Cookiora demo treat box",
    description:
      "Choose pickup or delivery and complete a Cookiora demo order. No real payment is taken.",
    type: "website",
  },
};

export default function CheckoutPage() {
  return (
    <main className="paper-texture min-h-[70vh] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <CheckoutView />
      </div>
    </main>
  );
}
