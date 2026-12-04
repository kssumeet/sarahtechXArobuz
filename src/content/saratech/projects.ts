/**
 * Website builds by the Saratech × Arobuz team, added by the owner on 2026-12-05 ("show as our work").
 * Everything below describes what is visibly on the live sites; no traffic or sales figures are claimed.
 * Screenshots in /public/projects were captured from the live sites on 2026-12-05.
 */
export type Project = {
  slug: string;
  name: string;
  url: string;
  sector: string;
  location: string;
  summary: string;
  theme: "dark" | "light";
  accent: string;
  services: string[];
  highlights: string[];
  hero: string;
  mobile: string;
  shots: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "detailgod",
    name: "Detail God India",
    url: "https://detailgod.vercel.app/",
    sector: "Premium car care studio",
    location: "Patna, India",
    summary: "A dark, high-tech website for a paint protection and detailing studio, built to make PPF, ceramic and graphene coatings feel as engineered as they are.",
    theme: "dark",
    accent: "#00d4ff",
    services: ["Website design", "3D & interaction", "Branding", "Conversion design"],
    highlights: [
      "Interactive 3D car in the hero",
      "Free paint health check-up shown as a live scan dashboard",
      "Scroll-driven 4-stage transformation story",
      "3D protection-layer visualiser",
      "Drag-to-compare before / after slider",
      "Filterable project gallery and booking + WhatsApp CTAs",
    ],
    hero: "/projects/detailgod-hero.webp",
    mobile: "/projects/detailgod-mobile.webp",
    shots: [
      { src: "/projects/detailgod-paint-check.webp", alt: "Detail God paint health check-up dashboard" },
      { src: "/projects/detailgod-before-after.webp", alt: "Detail God before and after slider" },
      { src: "/projects/detailgod-services.webp", alt: "Detail God services grid" },
    ],
  },
  {
    slug: "urbanassist",
    name: "UrbanAssist",
    url: "https://urbanassit.vercel.app/",
    sector: "Urban assistance & workforce platform",
    location: "Mumbai, India",
    summary: "A clean, trust-first website for a verified home and corporate assistance service, designed so families and businesses can book help in under a minute.",
    theme: "light",
    accent: "#2563eb",
    services: ["Website design", "UX & content", "Conversion design"],
    highlights: [
      "Hero with floating service-plan cards",
      "Verification and trust section up front",
      "Four clear service plans with a “most popular” pick",
      "Three-step “how it works” flow",
      "Live neighbourhood coverage map",
      "Partner sign-up journey, tabbed testimonials and WhatsApp booking",
    ],
    hero: "/projects/urbanassist-hero.webp",
    mobile: "/projects/urbanassist-mobile.webp",
    shots: [
      { src: "/projects/urbanassist-services.webp", alt: "UrbanAssist service plans" },
      { src: "/projects/urbanassist-map.webp", alt: "UrbanAssist neighbourhood coverage map" },
      { src: "/projects/urbanassist-trust.webp", alt: "UrbanAssist trust and verification section" },
    ],
  },
];
