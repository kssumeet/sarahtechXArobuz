export const enquiryTypes = [
  { value: "project", label: "A new project" },
  { value: "service", label: "A specific service" },
  { value: "partnership", label: "A strategic partnership" },
  { value: "general", label: "A general question" },
] as const;

export const marketOptions = [
  { value: "us", label: "United States" },
  { value: "ca", label: "Canada" },
  { value: "uk", label: "United Kingdom" },
  { value: "other", label: "Other" },
] as const;

export const budgetOptions: Record<string, string[]> = {
  us: ["Under $10k", "$10k–25k", "$25k–75k", "$75k+", "Not sure yet"],
  ca: ["Under $10k", "$10k–25k", "$25k–75k", "$75k+", "Not sure yet"],
  uk: ["Under $10k", "$10k–25k", "$25k–75k", "$75k+", "Not sure yet"],
  other: ["Under $10k", "$10k–25k", "$25k–75k", "$75k+", "Not sure yet"],
};

/** The 13 services on the site (slugs match /services/[slug]). Kept as a small static list so the
 *  client form doesn't bundle the full services content. Update together with the services data. */
export const serviceOptions = [
  { value: "paid-search-marketing", label: "Paid search marketing" },
  { value: "search-engine-optimization", label: "Search engine optimization (SEO)" },
  { value: "email-marketing", label: "Email marketing" },
  { value: "conversion-rate-optimization", label: "Conversion rate optimization" },
  { value: "social-media-marketing", label: "Social media marketing" },
  { value: "ad-campaign", label: "Ad campaigns" },
  { value: "influencer-marketing", label: "Influencer marketing" },
  { value: "website-design", label: "Website design" },
  { value: "content-marketing", label: "Content marketing" },
  { value: "branding-and-identity", label: "Branding & identity" },
  { value: "video-and-motion", label: "Video & motion" },
  { value: "amazon-and-ecommerce", label: "Amazon & e-commerce" },
  { value: "analytics-and-automation", label: "Analytics & automation" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export type FieldErrors = Partial<Record<"name" | "email" | "company" | "market" | "website" | "message" | "enquiry", string>>;

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors; values: Record<string, string> }
  | { status: "sent"; market: string }
  | { status: "not_configured"; values: Record<string, string> }
  | { status: "error"; message: string; values: Record<string, string> };

const FREE_EMAIL = /@(gmail|yahoo|hotmail|outlook|icloud|aol|proton|rediffmail)\./i;

export function validate(v: Record<string, string>): FieldErrors {
  const e: FieldErrors = {};
  if (!v.name || v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!v.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "Please enter a valid email address.";
  if (!v.company || v.company.trim().length < 2) e.company = "Please enter your company or organisation.";
  if (!v.market) e.market = "Please choose where you’re based.";
  if (!v.enquiry) e.enquiry = "Please choose what you’d like to discuss.";
  if (v.website && !/^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(v.website.trim()))
    e.website = "Please enter a valid website address, e.g. example.com.";
  if (!v.message || v.message.trim().length < 20)
    e.message = "Please tell us a little more (at least 20 characters).";
  if (v.message && v.message.length > 4000) e.message = "Please keep your message under 4,000 characters.";
  return e;
}

/** Soft signal only — never blocks a submission. */
export const isFreeEmail = (email: string) => FREE_EMAIL.test(email);
