import type { Metadata } from "next";
import { arobuzLegal } from "@/content/arobuz/core";
import { LegalPage } from "@/components/content/LegalPage";

export const metadata: Metadata = { title: "Terms & conditions", alternates: { canonical: "/terms-conditions" } };

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" text={arobuzLegal.terms.text} source={arobuzLegal.terms.url} />;
}
