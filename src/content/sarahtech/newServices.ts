/**
 * Services added by Sarahtech (not on arobuz.com). Copy drafted for owner approval, 2026-12-05.
 * Rules: describe the work plainly; no invented statistics, results, clients, prices or testimonials.
 * Results only come from real case studies (Branding links to Arobuz's published branding work).
 */
import type { Faq, Img, Section, Stat, Testimonial } from "../arobuz/types";

type S = Section & { images?: Img[] };

export type NewService = {
  slug: string;
  name: string;
  seoTitle: string;
  metaDescription: string;
  intro: string[];
  hero: S;
  story: S[];
  included: { intro: S; items: S[] };
  featuresHeading: string;
  features: { title: string; body: string }[];
  stats: Stat[];
  testimonials: Testimonial[];
  faqs: Faq[];
};

const items = (list: [string, string][]): S[] => list.map(([h, b], i) => ({ heading: h, subheading: `${i + 1}. ${h}`, body: [b] }));

export const newServices: NewService[] = [
  {
    slug: "branding-and-identity",
    name: "Branding & identity",
    seoTitle: "Branding & Brand Identity Design for US Brands",
    metaDescription: "Brand strategy, logo and visual identity, packaging and brand guidelines from the Sarahtech × Arobuz team.",
    intro: [
      "We build brands people remember: a clear position, a name and logo that fit, and a visual identity that works everywhere from your website to your packaging. The same team has branded businesses across retail, hospitality, food and manufacturing.",
    ],
    hero: { subheading: "Brand strategy and design" },
    story: [
      { heading: "Strategy before design", body: ["We start with your buyers, your competitors and what makes you different. That becomes a short brand strategy that every design decision is checked against."] },
      { heading: "An identity that works everywhere", body: ["Logo, colours, type and imagery are designed as one system, so your brand looks the same on a billboard, a social post and a product label."], bullets: ["Logo and logo variations", "Colour palette and typography", "Photography and illustration style"] },
      { heading: "Ready for your team to use", body: ["You get brand guidelines and ready-to-use templates, so everyone who touches your brand, in-house or agency, gets it right."] },
    ],
    included: {
      intro: { heading: "What's included in branding & identity" },
      items: items([
        ["Brand strategy", "Positioning, audience, personality and key messages, agreed with you before any design starts."],
        ["Logo design", "A primary logo plus the variations you need for small sizes, dark backgrounds and social profiles."],
        ["Visual identity", "Colour palette, typography, icons and image style that make your brand recognisable."],
        ["Packaging & print", "Labels, boxes, brochures and stationery designed to match the identity."],
        ["Brand guidelines", "A practical guide and templates so your team applies the brand consistently."],
        ["Rebrands", "Refreshing an existing brand without losing the recognition you have already built."],
      ]),
    },
    featuresHeading: "Why brands work with us",
    features: [
      { title: "Proven in real projects", body: "Branding is part of many published Arobuz case studies, from resorts to eco-packaging." },
      { title: "Built to market", body: "The same team runs your ads, social and website, so the brand is designed to perform, not just look good." },
      { title: "One clear process", body: "Strategy, concepts, refinement and handover, with a review with you at every step." },
    ],
    stats: [],
    testimonials: [],
    faqs: [
      { q: "How long does a branding project take?", a: "It depends on scope. A logo and core identity is shorter than a full rebrand with packaging. We agree the timeline with you before we start." },
      { q: "Can you refresh our brand instead of starting again?", a: "Yes. We often keep what customers already recognise and modernise the rest." },
      { q: "Do we own the final files?", a: "Yes. You receive the final logo files, guidelines and templates for your own use." },
    ],
  },
  {
    slug: "video-and-motion",
    name: "Video & motion",
    seoTitle: "Video Production & Motion Graphics for Marketing",
    metaDescription: "Short-form social video, video ads, product and explainer videos, and motion graphics, planned around your marketing goals.",
    intro: [
      "Video is what people stop scrolling for. We plan, script and produce short-form videos, ads and motion graphics built for the channel they will run on, then use the results to make the next ones better.",
    ],
    hero: { subheading: "Video that sells" },
    story: [
      { heading: "Made for each platform", body: ["A Reel, a YouTube pre-roll and a website hero video need different lengths, hooks and formats. We plan each one for where it will be seen."], bullets: ["Instagram Reels and TikTok", "YouTube and connected TV ads", "Website and landing page video"] },
      { heading: "Scripted around one message", body: ["Every video has one job. We write the hook, the message and the call to action before anything is filmed or animated."] },
      { heading: "Tested, not guessed", body: ["When videos run as ads we test variations of hooks and edits, and use what performs to brief the next round."] },
    ],
    included: {
      intro: { heading: "What's included in video & motion" },
      items: items([
        ["Concept & scripting", "Ideas, hooks and scripts written around your goal and audience."],
        ["Short-form social video", "Reels and short videos edited for each platform's format and pace."],
        ["Video ads", "Ad cuts in the lengths and ratios each ad platform needs, ready to test."],
        ["Product & explainer videos", "Clear videos that show what you sell and why it is worth buying."],
        ["Motion graphics", "Animated logos, text, infographics and transitions in your brand style."],
        ["Editing & repurposing", "Turning one shoot or long video into many short pieces of content."],
      ]),
    },
    featuresHeading: "Why our video works",
    features: [
      { title: "Marketing first", body: "Videos are planned with the people running your ads and social, so they fit the campaign." },
      { title: "Built for mobile", body: "Vertical formats, captions and fast hooks, because most viewing happens on phones with the sound off." },
      { title: "On brand", body: "Colours, type and motion follow your brand guidelines in every piece." },
    ],
    stats: [],
    testimonials: [],
    faqs: [
      { q: "Do you film, or only edit?", a: "Both are possible. We can work with footage you already have, plan a shoot, or create fully animated videos." },
      { q: "How many videos do we need?", a: "For social and ads, a steady set of short videos usually beats one big production. We recommend a number based on your channels and budget." },
    ],
  },
  {
    slug: "amazon-and-ecommerce",
    name: "Amazon & e-commerce",
    seoTitle: "Amazon & E-commerce Marketing for US Sellers",
    metaDescription: "Amazon and Shopify store setup, product listings, marketplace ads and e-commerce growth for brands selling in the US.",
    intro: [
      "Selling online in the US means competing on Amazon, on your own store, or both. We set up and optimise your listings and store, run marketplace ads, and connect it all to the rest of your marketing.",
    ],
    hero: { subheading: "Sell more online" },
    story: [
      { heading: "Listings that convert", body: ["Titles, bullet points, images and A+ content written for both shoppers and the marketplace search, so your products get found and chosen."] },
      { heading: "Your own store, done right", body: ["Shopify and other e-commerce stores set up for fast loading, clear product pages and a smooth checkout."], bullets: ["Store setup and theme design", "Product pages and collections", "Checkout and payment flow"] },
      { heading: "Ads that pay back", body: ["Amazon Sponsored Products and Brands, plus Google Shopping, managed against your target return on ad spend."] },
    ],
    included: {
      intro: { heading: "What's included in Amazon & e-commerce" },
      items: items([
        ["Marketplace setup", "Amazon seller and brand store setup and organisation."],
        ["Listing optimisation", "Keyword research, titles, bullets, images and A+ content."],
        ["Amazon advertising", "Sponsored Products, Sponsored Brands and campaign management."],
        ["Shopify & store builds", "Online store design and setup built to sell."],
        ["Shopping ads", "Google Shopping and product feed management."],
        ["Reporting", "Sales, ad spend and return tracked in one clear report."],
      ]),
    },
    featuresHeading: "Why sellers work with us",
    features: [
      { title: "Store and marketing together", body: "Listings, ads, SEO and social run by one team, pushing in the same direction." },
      { title: "Built for US buyers", body: "Copy, pricing presentation and imagery shaped for American shoppers." },
      { title: "Clear numbers", body: "You see what each channel spends and earns, in plain reports." },
    ],
    stats: [],
    testimonials: [],
    faqs: [
      { q: "Do you work with Amazon only or our own website too?", a: "Both. Many brands sell on Amazon and their own store; we can manage either or both together." },
      { q: "Can you help us launch new products?", a: "Yes. We can prepare listings, images and launch campaigns for new products." },
    ],
  },
  {
    slug: "analytics-and-automation",
    name: "Analytics & automation",
    seoTitle: "Marketing Analytics, Tracking & Automation",
    metaDescription: "GA4 and conversion tracking, marketing dashboards, CRM setup and marketing automation so you know what works and follow up automatically.",
    intro: [
      "You can't grow what you can't measure. We set up accurate tracking, build dashboards that show what's working, and automate the follow-up so no lead or customer slips through.",
    ],
    hero: { subheading: "Measure and automate" },
    story: [
      { heading: "Tracking you can trust", body: ["GA4, tag manager and conversion tracking set up properly across your website, ads and forms, so every number means something."], bullets: ["Google Analytics 4 and Tag Manager", "Ad platform conversion tracking", "Form, call and purchase tracking"] },
      { heading: "One dashboard", body: ["Your key numbers from every channel in a single dashboard, updated automatically, so decisions take minutes, not days."] },
      { heading: "Follow-up on autopilot", body: ["CRM and email automation that welcomes new leads, nudges abandoned carts and keeps customers coming back."] },
    ],
    included: {
      intro: { heading: "What's included in analytics & automation" },
      items: items([
        ["Tracking setup", "GA4, Google Tag Manager and conversion tracking audited and set up."],
        ["Dashboards", "Live reporting that combines your channels in one place."],
        ["CRM setup", "Setting up and organising your CRM, such as HubSpot, so leads are never lost."],
        ["Marketing automation", "Automated email and SMS journeys, for example with Klaviyo."],
        ["Lead routing", "New enquiries sent to the right person instantly."],
        ["Monthly insights", "A short report on what changed and what to do next."],
      ]),
    },
    featuresHeading: "Why it matters",
    features: [
      { title: "Better decisions", body: "Spend moves to what actually works when the data is right." },
      { title: "Nothing slips", body: "Automation follows up every lead and customer on time." },
      { title: "Connected to your marketing", body: "The same team runs your channels, so tracking and automation fit how you really market." },
    ],
    stats: [],
    testimonials: [],
    faqs: [
      { q: "We already have Google Analytics. Do we need this?", a: "Often tracking is installed but incomplete or counting the wrong things. We start with an audit and only fix what needs fixing." },
      { q: "Which tools do you work with?", a: "Common ones include Google Analytics 4, Google Tag Manager, Looker Studio, HubSpot and Klaviyo. We can also work with the tools you already use." },
    ],
  },
];
