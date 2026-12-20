"use client";

import { useCallback, useSyncExternalStore } from "react";
import { FESTIVE_ATTRIBUTE, FESTIVE_STORAGE_KEY } from "@/lib/seasonal";

const listeners = new Set<() => void>();

/** The <html data-festive="off"> attribute is the source of truth for CSS and JS alike. */
const getFestive = () => document.documentElement.getAttribute(FESTIVE_ATTRIBUTE) !== "off";
const getServerFestive = () => true;

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== FESTIVE_STORAGE_KEY) return;
    applyFestive(event.newValue !== "off");
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function applyFestive(festive: boolean) {
  const root = document.documentElement;
  if (festive) root.removeAttribute(FESTIVE_ATTRIBUTE);
  else root.setAttribute(FESTIVE_ATTRIBUTE, "off");
  listeners.forEach((listener) => listener());
}

/** Visitor's choice to show or hide the seasonal (Christmas) theme. */
export function useFestiveTheme() {
  const festive = useSyncExternalStore(subscribe, getFestive, getServerFestive);

  const setFestive = useCallback((next: boolean) => {
    try {
      window.localStorage.setItem(FESTIVE_STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Storage can be unavailable; the switch still works for this visit.
    }
    applyFestive(next);
  }, []);

  return { festive, setFestive };
}
