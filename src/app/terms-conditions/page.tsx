import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { arobuzLegal } from "@/content/arobuz/core";
import { LegalPage } from "@/components/content/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Terms & conditions",
  description: "The terms that apply when you use the Sarahtech website, free marketing tools, guides and services, delivered in partnership with Arobuz.",
  path: "/terms-conditions",
});

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" text={arobuzLegal.terms.text} source={arobuzLegal.terms.url} />;
}
