/**
 * Mobileri Çollaku: business facts in one place, from /home/claude/mobileri/collaku/FACTS.md
 * (Google Maps, Instagram @mobileri.collaku, Facebook, read 4 Dec 2026).
 * Unknown values stay null: null hides them everywhere (never guess a fact).
 */
export type SocialId = "instagram" | "facebook" | "tiktok" | "pinterest" | "youtube" | "x" | "threads";

export const site = {
  // The name on Google Maps, with Ç. The logo itself is set without it ("Mobileri Collaku").
  name: "Mobileri Çollaku",
  legalName: "Mobileri Çollaku",

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mobilericollaku.direktmarketing.dev",

  contact: {
    // Google Maps, Instagram bio and Facebook. TODO(client): confirm WhatsApp runs on this number
    // (not stated publicly) and whether 068 250 9533 (Facebook intro) is a second line.
    phoneDisplay: "+355 69 490 2314",
    phoneHref: "tel:+355694902314",
    whatsapp: "355694902314",
    // Facebook page.
    email: "mobilericollaku@gmail.com" as string | null,
  },

  address: {
    // Google Maps gives the street without a number. TODO(client): building number or landmark.
    street: "Rruga e Dibrës",
    area: null as string | null,
    city: "Tiranë",
    postalCode: null as string | null,
    country: "AL",
    // Maps pin (plus code 8RVP+G9 Tiranë).
    lat: 41.3438385,
    lng: 19.8359889,
  },

  /** Google Maps opening hours. */
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "18:00" },
    { days: ["Sunday"], opens: "09:00", closes: "15:00" },
  ] as { days: string[]; opens: string; closes: string }[],

  /** Google shows one 5.0 rating without text (Dec 2026): not shown anywhere. */
  google: {
    rating: null as number | null,
    reviewCount: null as number | null,
    mapsUrl: "https://www.google.com/maps/place/data=!4m2!3m1!1s0x135031003ba45897:0x58e47a824428ce78",
    embedUrl: "https://www.google.com/maps?q=41.3438385,19.8359889&z=16&output=embed",
  },

  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/mobileri.collaku/", handle: "@mobileri.collaku" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/p/MobileriCollaku-61563338424957/", handle: "Mobileri.Collaku" },
  ] as { id: SocialId; label: string; href: string; handle: string }[],

  // TODO(client): NIPT.
  registration: null as string | null,
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function social(id: SocialId) {
  return site.socials.find((s) => s.id === id) ?? null;
}

/** Street, area and city on one line. */
export function addressLine() {
  return [site.address.street, site.address.area, site.address.city].filter(Boolean).join(", ");
}
