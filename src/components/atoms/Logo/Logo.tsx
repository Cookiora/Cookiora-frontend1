import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { Bow } from "../Bow";

type LogoProps = {
  className?: string;
  bowClassName?: string;
};

export function Logo({ className, bowClassName }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} home`}
      className={cn(
        "group inline-flex items-center gap-2 font-display text-4xl tracking-tight text-primary",
        className,
      )}
    >
      <span className="transition-transform group-hover:-rotate-3">{SITE.name}</span>
      <Bow
        className={cn("h-7 w-10 text-accent transition-transform group-hover:rotate-6", bowClassName)}
      />
    </Link>
  );
}
