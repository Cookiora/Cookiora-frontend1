export const SITE = {
  name: "Cookiora",
  streetAddress: "1 Old Quarry Road",
  city: "Mount Lavinia",
  cityLine: "Mount Lavinia, Colombo 10370",
  opens: "3:00 PM",
  closes: "9:30 PM",
  instagramHandle: "@cookiora.lk",
  instagramUrl: "https://www.instagram.com/cookiora.lk/",
  mapsUrl:
    "https://www.google.com/maps?q=Cookiora,+Old+Quarry+Road,+Dehiwala-Mount+Lavinia+10370",
} as const;

export const OPENING_HOURS = `${SITE.opens} – ${SITE.closes}`;

export const NAV_ITEMS = [
  { label: "Our story", href: "/#story" },
  { label: "Menu", href: "/#menu" },
  { label: "Celebrations", href: "/#celebrations" },
  { label: "Visit", href: "/#visit" },
] as const;
