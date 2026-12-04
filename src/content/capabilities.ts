/**
 * The four Growth Signal nodes and the service taxonomy beneath them.
 * Service list comes from the master directive (§7). Descriptions describe the
 * service — they make no claims about past results.
 */

export type CapabilityId = "strategy" | "creativity" | "technology" | "performance";

export type Service = {
  id: string;
  name: string;
  summary: string;
  /** Flag services whose depth still needs founder confirmation (see CONTENT_GAPS). */
  needsConfirmation?: boolean;
};

export type Capability = {
  id: CapabilityId;
  index: string;
  name: string;
  role: string;
  statement: string;
  services: Service[];
};

export const capabilities: Capability[] = [
  {
    id: "strategy",
    index: "01",
    name: "Strategy",
    role: "Finds the direction",
    statement:
      "Clear positioning, audience understanding and a growth plan that every other discipline can execute against.",
    services: [
      {
        id: "brand-strategy",
        name: "Brand strategy",
        summary: "Positioning, messaging and the story a business is built around.",
      },
      {
        id: "growth-consulting",
        name: "Growth consulting & digital transformation",
        summary: "Prioritised roadmaps that connect marketing, sales and technology.",
      },
    ],
  },
  {
    id: "creativity",
    index: "02",
    name: "Creativity",
    role: "Earns attention",
    statement:
      "Identity, content and production that make a brand recognisable — and give every channel something worth showing.",
    services: [
      { id: "branding", name: "Brand identity", summary: "Visual systems, guidelines and brand assets." },
      {
        id: "content-production",
        name: "Content & creative production",
        summary: "Campaign creative, design and copy for every channel.",
      },
      {
        id: "video-production",
        name: "Photography & video production",
        summary: "Shoots and edits built for social, web and ads.",
      },
      {
        id: "social-media",
        name: "Social media strategy & management",
        summary: "Channel strategy, calendars, community and reporting.",
      },
    ],
  },
  {
    id: "technology",
    index: "03",
    name: "Technology",
    role: "Scales it",
    statement:
      "Websites, commerce, CRM and automation that turn attention into a system that runs every day.",
    services: [
      {
        id: "web-design-development",
        name: "Website design & development",
        summary: "Fast, accessible sites built to convert and easy to manage.",
      },
      { id: "ui-ux", name: "UI/UX & digital experiences", summary: "Research-led interfaces and product journeys." },
      { id: "ecommerce", name: "E-commerce", summary: "Storefronts, catalogues and checkout optimisation." },
      {
        id: "crm-automation",
        name: "CRM, lead management & automation",
        summary: "Pipelines, integrations and follow-up that doesn’t rely on memory.",
      },
      {
        id: "whatsapp-automation",
        name: "WhatsApp automation",
        summary: "Conversational journeys for enquiries, bookings and support.",
      },
      {
        id: "ai-solutions",
        name: "AI implementation",
        summary: "Practical AI in workflows, content operations and customer journeys.",
        needsConfirmation: true,
      },
    ],
  },
  {
    id: "performance",
    index: "04",
    name: "Performance",
    role: "Proves it",
    statement:
      "Paid, organic and lifecycle channels managed against business outcomes — measured, reported and improved.",
    services: [
      {
        id: "performance-marketing",
        name: "Performance marketing",
        summary: "Full-funnel paid media planned around cost per outcome.",
      },
      { id: "google-ads", name: "Google Ads & paid search", summary: "Search, Shopping, Performance Max and YouTube." },
      { id: "meta-ads", name: "Meta advertising", summary: "Facebook and Instagram campaigns, creative testing." },
      { id: "seo", name: "SEO & organic growth", summary: "Technical SEO, content and search visibility." },
      { id: "email-marketing", name: "Email marketing", summary: "Lifecycle flows, newsletters and segmentation." },
      { id: "lead-generation", name: "Lead generation", summary: "Offers, landing pages and qualification." },
      {
        id: "conversion-optimization",
        name: "Conversion optimisation",
        summary: "Testing and UX changes that lift the rate, not just the traffic.",
      },
    ],
  },
];

export const allServices = capabilities.flatMap((c) =>
  c.services.map((s) => ({ ...s, capability: c.id })),
);

export const approachSteps = [
  "Understand",
  "Strategize",
  "Create",
  "Build",
  "Activate",
  "Optimize",
  "Grow",
] as const;
