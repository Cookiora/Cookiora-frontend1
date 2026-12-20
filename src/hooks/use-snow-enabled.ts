"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "cookiora-snow";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const listeners = new Set<() => void>();
/** Fallback for when localStorage is unavailable (e.g. blocked storage). */
let memoryPreference = true;

function readPreference(): boolean {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === null ? memoryPreference : stored !== "off";
  } catch {
    return memoryPreference;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const media = window.matchMedia(REDUCED_MOTION);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  media.addEventListener("change", listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** The visitor's own choice (toggle), ignoring motion preferences. */
const getPreference = () => readPreference();
/** Whether snow should actually animate right now. */
const getActive = () => readPreference() && !window.matchMedia(REDUCED_MOTION).matches;
const getServerSnapshot = () => false;

export function useSnowEnabled() {
  const preference = useSyncExternalStore(subscribe, getPreference, getServerSnapshot);
  const active = useSyncExternalStore(subscribe, getActive, getServerSnapshot);

  const setPreference = useCallback((next: boolean) => {
    memoryPreference = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Storage can be unavailable (private mode); the toggle still works for this visit.
    }
    listeners.forEach((listener) => listener());
  }, []);

  return { preference, active, setPreference };
}
