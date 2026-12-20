"use client";

import { useSyncExternalStore } from "react";
import Snowfall from "react-snowfall";
import { useFestiveTheme } from "@/hooks/use-festive-theme";
import { useSnowEnabled } from "@/hooks/use-snow-enabled";
import { PilingSnow } from "./PilingSnow";

const noopSubscribe = () => () => {};
const getFlakeColor = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--snowflake").trim();
const getServerFlakeColor = () => "";

/**
 * Site-wide festive snow: gentle falling flakes everywhere, plus snow that
 * piles up on headlines on desktop. Off for reduced-motion visitors and when
 * the snow toggle is paused.
 */
export function SnowLayer() {
  const { active: snowOn } = useSnowEnabled();
  const { festive } = useFestiveTheme();
  const flakeColor = useSyncExternalStore(noopSubscribe, getFlakeColor, getServerFlakeColor);
  // Switching the theme off stops new snow; existing piles melt away.
  const active = snowOn && festive;

  return (
    <>
      {active && flakeColor ? (
        <Snowfall
          color={flakeColor}
          snowflakeCount={80}
          radius={[0.8, 2.6]}
          speed={[0.6, 1.6]}
          wind={[-0.4, 1]}
          style={{
            position: "fixed",
            inset: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 35,
            pointerEvents: "none",
          }}
        />
      ) : null}
      <PilingSnow active={active} />
    </>
  );
}
