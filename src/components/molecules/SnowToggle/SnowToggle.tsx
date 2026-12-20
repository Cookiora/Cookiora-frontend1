"use client";

import { Snowflake } from "lucide-react";
import { PillButton } from "@/components/atoms";
import { useFestiveTheme } from "@/hooks/use-festive-theme";
import { useSnowEnabled } from "@/hooks/use-snow-enabled";
import { cn } from "@/lib/utils";

export function SnowToggle() {
  const { preference, setPreference } = useSnowEnabled();
  const { festive } = useFestiveTheme();
  const label = preference ? "Pause snow" : "Let it snow";

  if (!festive) return null;

  return (
    <PillButton
      type="button"
      tone="outline"
      onClick={() => setPreference(!preference)}
      aria-pressed={preference}
      aria-label={label}
      className="fixed bottom-5 left-5 z-30 px-4 font-black sticker-shadow sm:bottom-7 sm:left-7"
    >
      <Snowflake
        className={cn("size-5 text-primary", preference && "motion-safe:animate-[spin_6s_linear_infinite]")}
      />
      <span className="hidden sm:inline">{label}</span>
    </PillButton>
  );
}
