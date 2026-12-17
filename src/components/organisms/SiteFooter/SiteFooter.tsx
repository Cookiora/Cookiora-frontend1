import { MapPin } from "lucide-react";
import { InstagramIcon, Logo } from "@/components/atoms";
import { OPENING_HOURS, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 border-b border-border pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="text-5xl tracking-normal" bowClassName="h-10 w-14" />
            <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
              Flavors that inspire smiles. Loaded bakes, pretty boxes and a little pink happiness in
              Mount Lavinia.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-black tracking-[0.16em] uppercase">Come say hi</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {SITE.streetAddress}
              <br />
              {SITE.cityLine}
            </p>
            <p className="mt-3 font-extrabold">{OPENING_HOURS}</p>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-primary hover:underline"
            >
              <MapPin className="size-4" /> Open in Google Maps
            </a>
          </div>
          <div>
            <h2 className="text-sm font-black tracking-[0.16em] uppercase">Keep in touch</h2>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-extrabold text-primary hover:underline"
            >
              <InstagramIcon /> {SITE.instagramHandle}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Daily specials, new bakes and a little behind-the-scenes joy.
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Cookiora. Made with butter, bows and a little code.</p>
          <p>Demo website · Checkout makes no real charge.</p>
        </div>
      </div>
    </footer>
  );
}
