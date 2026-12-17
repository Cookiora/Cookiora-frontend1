import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const pillButtonVariants = cva("button-press rounded-full font-extrabold", {
  variants: {
    tone: {
      primary: "bg-primary text-primary-foreground hover:bg-accent",
      dark: "bg-foreground text-background hover:bg-primary",
      outline: "border-2 border-foreground bg-card text-foreground hover:bg-secondary",
      soft: "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground",
    },
    scale: {
      xs: "px-4 py-2 text-xs font-black",
      sm: "px-4 py-2 text-sm",
      md: "px-5 py-3 text-sm",
      lg: "px-6 py-4 text-base",
      xl: "gap-3 px-7 py-4 text-base",
    },
  },
  defaultVariants: {
    tone: "primary",
    scale: "md",
  },
});

type PillButtonProps = Omit<ComponentProps<typeof Button>, "variant" | "size"> &
  VariantProps<typeof pillButtonVariants>;

/** The brand's rounded button. Null variant/size switches off shadcn's defaults, keeping its base styles. */
export function PillButton({ className, tone, scale, ...props }: PillButtonProps) {
  return (
    <Button
      variant={null}
      size={null}
      className={cn(pillButtonVariants({ tone, scale }), className)}
      {...props}
    />
  );
}
