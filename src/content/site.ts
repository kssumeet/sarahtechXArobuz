/**
 * Sarahtech — company configuration.
 * Contact details are pending (owner will supply USA details). Unknown values are
 * null and the UI falls back to the contact form — nothing is invented.
 */

export const company = {
  name: "Sarahtech",
  positioning: "We build the growth engines behind ambitious businesses.",
  proposition:
    "Strategy, creativity, technology and performance — integrated to help businesses build stronger brands, reach more customers and grow.",
  country: "USA",
  email: null as string | null,
  phone: null as string | null,
  /** WhatsApp number in international format, e.g. "+1 555 123 4567", from NEXT_PUBLIC_WHATSAPP_NUMBER.
   *  When set, a chat button appears on every page, in the footer and on the contact page. Real number only. */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || null) as string | null,
  address: null as string | null,
} as const;

/**
 * Trust signals US buyers look for. Each one appears on the site (hero, footer, contact)
 * only once it is filled in with REAL, verifiable details. Never fill with placeholders.
 */
export const trust = {
  /** e.g. { score: 4.9, count: 32, source: "Clutch", href: "https://clutch.co/profile/..." } */
  rating: null as null | { score: number; count: number; source: string; href: string },
  /** e.g. "Projects from $2,500 / month" */
  startingPrice: null as string | null,
  /** Confirmed partner programmes, e.g. ["Google Partner", "Meta Business Partner"] */
  partners: [] as string[],
  /** Awards won, e.g. ["Clutch Top Digital Marketing Agency 2026"] */
  awards: [] as string[],
};

/** Social profiles — none confirmed for Sarahtech yet. */
export const socials: readonly { label: string; href: string }[] = [];

export const primaryNav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Free tools", href: "/tools" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

/** Set NEXT_PUBLIC_SITE_URL once the Sarahtech domain is confirmed. On Vercel it falls back to the
 *  project's production URL (a system env var Vercel exposes to Next.js builds). */
const vercelUrl = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");
