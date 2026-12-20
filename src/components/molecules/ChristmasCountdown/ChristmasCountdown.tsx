"use client";

import { useSyncExternalStore } from "react";
import { daysUntilChristmas } from "@/lib/seasonal";
import { cn } from "@/lib/utils";

const noopSubscribe = () => () => {};
const getDays = () => daysUntilChristmas(new Date());
const getServerDays = () => null;

function countdownText(days: number) {
  if (days === 0) return "Merry Christmas!";
  if (days === 1) return "1 sleep till Christmas";
  if (days > 330) return "Merry & bright!";
  return `${days} sleeps till Christmas`;
}

/**
 * Hand-lettered sticker counting down to Christmas. The date is read in the
 * browser so a statically built page never shows a stale count.
 */
export function ChristmasCountdown({ className }: { className?: string }) {
  const days = useSyncExternalStore(noopSubscribe, getDays, getServerDays);

  return (
    <div
      className={cn(
        "rounded-xl border-2 border-foreground bg-pine px-4 py-3 font-hand text-2xl font-bold text-pine-foreground sticker-shadow",
        className,
      )}
    >
      {/* Reserve the line height before hydration so the sticker doesn't jump. */}
      {days === null ? " " : countdownText(days)}
    </div>
  );
}
