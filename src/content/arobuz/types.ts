/** Shapes of the content imported from the live arobuz.com (see *.json in this folder). */
export type Img = { src: string; alt: string | null };
export type Cta = { label: string; href: string };

export type Section = {
  heading?: string | null;
  subheading?: string | null;
  body?: string[];
  bullets?: string[];
  ctas?: Cta[];
  images?: Img[];
};

export type Testimonial = { quote: string; name: string; role?: string | null; company?: string | null };
export type Stat = { value: string | null; label: string };
export type Faq = { q: string; a: string };

export type Block = {
  type: "h2" | "h3" | "h4" | "p" | "ul" | "ol" | "quote" | "img";
  text?: string | null;
  items?: string[] | null;
  src?: string | null;
  alt?: string | null;
};
