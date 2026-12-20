"use client";

import { useId } from "react";
import { TreePine } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useFestiveTheme } from "@/hooks/use-festive-theme";
import { cn } from "@/lib/utils";

type FestiveSwitchProps = {
  className?: string;
  /** Show the "Christmas" text next to the switch (otherwise screen-reader only). */
  showLabel?: boolean;
};

/** Lets a visitor turn the Christmas theme on or off; the choice is remembered. */
export function FestiveSwitch({ className, showLabel = false }: FestiveSwitchProps) {
  const id = useId();
  const { festive, setFestive } = useFestiveTheme();

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Label
        htmlFor={id}
        className="flex cursor-pointer items-center gap-1.5 text-sm font-extrabold text-foreground"
      >
        <TreePine
          className={cn("size-5 transition-colors", festive ? "text-pine" : "text-muted-foreground")}
          aria-hidden="true"
        />
        <span className={showLabel ? undefined : "sr-only"}>Christmas theme</span>
      </Label>
      <Switch id={id} checked={festive} onCheckedChange={setFestive} />
    </div>
  );
}
