import type { Metadata } from "next";
import { CartDrawer } from "@/components";
import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "@/context/cart-context";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cookiora | Flavors that inspire smiles",
  description:
    "Cookiora’s pink bow-themed café in Mount Lavinia for loaded cookies, brownies, savoury bakes, drinks and celebrations.",
  authors: [{ name: "Cookiora" }],
  openGraph: {
    title: "Cookiora | Flavors that inspire smiles",
    description: "Good things come in pink boxes. Discover Cookiora in Mount Lavinia.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fontVariables} antialiased`}>
      <body>
        <CartProvider>
          {children}
          <CartDrawer />
          <Toaster position="bottom-center" closeButton />
        </CartProvider>
      </body>
    </html>
  );
}
