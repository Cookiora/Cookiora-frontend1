import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { Bow } from "../Bow";
import { SantaHat } from "../SantaHat";

type LogoProps = {
  className?: string;
  bowClassName?: string;
  /** Pops a Santa hat on the wordmark for the holidays. */
  festive?: boolean;
};

export function Logo({ className, bowClassName, festive = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} home`}
      className={cn(
        "group inline-flex items-center gap-2 font-display text-4xl tracking-tight text-primary",
        className,
      )}
    >
      <span className="relative transition-transform group-hover:-rotate-3">
        {festive ? (
          <SantaHat className="absolute -top-[0.55em] -left-[0.28em] h-[0.7em] w-[0.88em] -rotate-[18deg] everyday:hidden" />
        ) : null}
        {SITE.name}
      </span>
      <Bow
        className={cn("h-7 w-10 text-accent transition-transform group-hover:rotate-6", bowClassName)}
      />
    </Link>
  );
}
