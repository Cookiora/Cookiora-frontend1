/**
 * Seasonal theming switch. Set to `false` after the holidays and the site
 * returns to its everyday look — every festive piece checks this flag.
 */
export const CHRISTMAS_ENABLED = true;

/**
 * Visitors can also switch the theme off for themselves from the header.
 * Their choice lives in localStorage and is mirrored onto
 * <html data-festive="off">, which the `everyday:` Tailwind variant reads.
 */
export const FESTIVE_STORAGE_KEY = "cookiora-festive";
export const FESTIVE_ATTRIBUTE = "data-festive";

/**
 * Runs in <head> before first paint so a visitor who turned the theme off
 * never sees a flash of Christmas on reload.
 */
export const FESTIVE_BOOT_SCRIPT = `try{if(localStorage.getItem(${JSON.stringify(
  FESTIVE_STORAGE_KEY,
)})==="off")document.documentElement.setAttribute(${JSON.stringify(FESTIVE_ATTRIBUTE)},"off")}catch(e){}`;

export const FESTIVE_BANNER = "Merry Christmas from Cookiora";

export const FESTIVE_TICKER_ITEMS = [
  "Christmas cookie boxes",
  "Gingerbread brownies",
  "Pink & merry",
  "Secret Santa treats",
  "Hot cocoa season",
] as const;

export const CHRISTMAS_SECTION = {
  eyebrow: "’Tis the season for treats",
  title: "Christmas gift boxes",
  body: "Cookies, brownies and savoury bites, boxed in pink with a white bow and ready to go under the tree.",
  cta: "Pick a gift box",
  note: "One-day delivery inside Colombo, so there’s still time.",
} as const;

const DAY_MS = 24 * 60 * 60 * 1000;

/** Whole days from `now` until the next 25 December (0 on Christmas Day). */
export function daysUntilChristmas(now: Date): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let christmas = new Date(today.getFullYear(), 11, 25);
  if (today > christmas) christmas = new Date(today.getFullYear() + 1, 11, 25);
  return Math.round((christmas.getTime() - today.getTime()) / DAY_MS);
}
