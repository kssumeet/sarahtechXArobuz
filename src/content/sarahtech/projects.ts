/**
 * Website builds by the Sarahtech × Arobuz team, added by the owner on 2026-12-05 (5 more the same day) ("show as our work").
 * Everything below describes what is visibly on the live sites; no traffic or sales figures are claimed.
 * Screenshots in /public/projects were captured from the live sites on 2026-12-05.
 */
export type Project = {
  slug: string;
  name: string;
  url: string;
  sector: string;
  location?: string;
  summary: string;
  theme: "dark" | "light";
  /** Accent from the client's own site: eyebrow text and button. `ink` = text on the button. */
  accent: string;
  ink: string;
  /** Light cards only: soft background tint taken from the site. */
  tint?: string;
  services: string[];
  highlights: string[];
  hero: string;
  mobile: string;
  shots: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "j-curve",
    name: "J-Curve Business Solutions",
    url: "https://jcb-ten.vercel.app/",
    sector: "Commercial lending & capital advisory",
    location: "Chicago, USA",
    summary: "A sharp, institutional website for a US capital advisory and direct lender, built to make complex financing feel fast, credible and easy to start.",
    theme: "dark",
    accent: "#ef4444",
    ink: "#ffffff",
    services: ["Website design", "Interactive tools", "Conversion design"],
    highlights: [
      "Interactive loan calculator in the hero",
      "Live-desk style stats strip",
      "Eight capital programs with a hover-preview panel",
      "Execution-speed chart with sourced notes",
      "Industry playbooks across ten asset classes",
      "Case study carousel, testimonials and a sticky “Talk to an Expert” CTA",
    ],
    hero: "/projects/jcurve-hero.webp",
    mobile: "/projects/jcurve-mobile.webp",
    shots: [
      { src: "/projects/jcurve-programs.webp", alt: "J-Curve capital programs" },
      { src: "/projects/jcurve-industries.webp", alt: "J-Curve industries served" },
      { src: "/projects/jcurve-performance.webp", alt: "J-Curve execution speed chart" },
    ],
  },
  {
    slug: "detailgod",
    name: "Detail God India",
    url: "https://detailgod.vercel.app/",
    sector: "Premium car care studio",
    location: "Patna, India",
    summary: "A dark, high-tech website for a paint protection and detailing studio, built to make PPF, ceramic and graphene coatings feel as engineered as they are.",
    theme: "dark",
    accent: "#00d4ff",
    ink: "#00141a",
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
    accent: "#0b1b3a",
    ink: "#ffffff",
    tint: "#eef4ff",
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
  {
    slug: "republic-of-sound",
    name: "Republic of Sound",
    url: "https://ros-flax.vercel.app/",
    sector: "Home theatre & acoustics studio",
    location: "Ranchi, India",
    summary: "A moody, cinematic website for a home theatre, Hi-Fi and acoustics company, where the site itself sounds like the product: press play and hear the room.",
    theme: "dark",
    accent: "#c9a25a",
    ink: "#1a1408",
    services: ["Website design", "Sound & interaction", "Content design"],
    highlights: [
      "Animated sound-wave hero with a “play the room” button",
      "Brand film reel embedded on the home page",
      "Six service disciplines in a photo-led grid",
      "Interactive Dolby Atmos speaker map (5.1, 5.1.2, 7.1.4)",
      "Visit → Design → Build → Calibrate process slider",
      "Demo-room booking and WhatsApp CTAs",
    ],
    hero: "/projects/ros-hero.webp",
    mobile: "/projects/ros-mobile.webp",
    shots: [
      { src: "/projects/ros-services.webp", alt: "Republic of Sound service grid" },
      { src: "/projects/ros-speakers.webp", alt: "Republic of Sound interactive speaker layout" },
      { src: "/projects/ros-process.webp", alt: "Republic of Sound project process" },
    ],
  },
  {
    slug: "xoro-visuals",
    name: "Xoro Visuals",
    url: "https://xorovisual.vercel.app/",
    sector: "AI film & video studio",
    summary: "A bold, full-bleed website for an AI video studio, built around motion: a looping film hero, oversized type and a live prompt-to-film demo.",
    theme: "dark",
    accent: "#38b6ff",
    ink: "#001726",
    services: ["Website design", "Motion & video", "Branding"],
    highlights: [
      "Full-screen video hero with a camera-viewfinder frame",
      "Scroll-revealed brand statement",
      "“Type an idea, get a film” prompt demo",
      "Horizontal-scroll selected work reel",
      "Separate journeys for brands and agencies",
      "Pricing and project-start flow",
    ],
    hero: "/projects/xoro-hero.webp",
    mobile: "/projects/xoro-mobile.webp",
    shots: [
      { src: "/projects/xoro-prompt.webp", alt: "Xoro Visuals prompt-to-film demo" },
      { src: "/projects/xoro-statement.webp", alt: "Xoro Visuals brand statement" },
      { src: "/projects/xoro-work.webp", alt: "Xoro Visuals selected work reel" },
    ],
  },
  {
    slug: "manodhairya-foundation",
    name: "Manodhairya Foundation",
    url: "https://manodhairyaorg.vercel.app/",
    sector: "Non-profit foundation",
    location: "Karnataka, India",
    summary: "A calm, editorial website for a non-profit that puts transparency first, with nine programmes, published methods and an honest approach to impact reporting.",
    theme: "light",
    accent: "#1f4a3a",
    ink: "#ffffff",
    tint: "#f3f0e8",
    services: ["Website design", "Content & UX", "Information design"],
    highlights: [
      "Nine programmes laid out as a clickable grid in the hero",
      "Upcoming events with dates, places and reminders",
      "Programme chart built from published records",
      "Nine-stage delivery method, explained",
      "Evidence standard: period, method, source, confidence",
      "CSR, transparency and volunteer journeys",
    ],
    hero: "/projects/mano-hero.webp",
    mobile: "/projects/mano-mobile.webp",
    shots: [
      { src: "/projects/mano-programmes.webp", alt: "Manodhairya programme list" },
      { src: "/projects/mano-method.webp", alt: "Manodhairya delivery method" },
      { src: "/projects/mano-evidence.webp", alt: "Manodhairya evidence standard" },
    ],
  },
  {
    slug: "ketz-realty",
    name: "Ketz Realty",
    url: "https://ketzreality.vercel.app/",
    sector: "Real estate advisory",
    location: "Bengaluru, India",
    summary: "A premium, lead-focused website for a property advisory, with a site-visit form in the hero, filterable projects and browse-by-neighbourhood pages.",
    theme: "light",
    accent: "#b8912f",
    ink: "#ffffff",
    tint: "#f7f3ea",
    services: ["Website design", "Lead generation", "Conversion design"],
    highlights: [
      "Site-visit booking form right in the hero",
      "Area insights section with key growth drivers",
      "Featured project cards with status, size and price",
      "Browse by micro-market",
      "Trust and advisory section",
      "Reviews, blog and WhatsApp enquiry",
    ],
    hero: "/projects/ketz-hero.webp",
    mobile: "/projects/ketz-mobile.webp",
    shots: [
      { src: "/projects/ketz-projects.webp", alt: "Ketz Realty featured projects" },
      { src: "/projects/ketz-locations.webp", alt: "Ketz Realty browse by location" },
      { src: "/projects/ketz-why.webp", alt: "Ketz Realty area insights" },
    ],
  },
  {
    slug: "moventiti",
    name: "Moventiti",
    url: "https://moventiticom.vercel.app/",
    sector: "Corporate travel SaaS",
    location: "Bengaluru, India",
    summary: "A bright SaaS website for a corporate travel platform, showing the product in action with live-style dashboards, a booking flow and a clear onboarding path.",
    theme: "light",
    accent: "#6cbf1f",
    ink: "#ffffff",
    tint: "#f2fae6",
    services: ["Website design", "SaaS UX", "Conversion design"],
    highlights: [
      "Product dashboard card in the hero",
      "Four core capabilities, one platform",
      "Animated product tour with a live booking card",
      "Five-step 48-hour onboarding",
      "Adoption chart and training phases",
      "Demo booking throughout",
    ],
    hero: "/projects/moventiti-hero.webp",
    mobile: "/projects/moventiti-mobile.webp",
    shots: [
      { src: "/projects/moventiti-features.webp", alt: "Moventiti core features" },
      { src: "/projects/moventiti-product.webp", alt: "Moventiti product tour" },
      { src: "/projects/moventiti-onboarding.webp", alt: "Moventiti onboarding steps" },
    ],
  },
];
