import type { Metadata } from "next";
import { arobuzLegal } from "@/content/arobuz/core";
import { LegalPage } from "@/components/content/LegalPage";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy-policy" } };

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" text={arobuzLegal.privacy.text} source={arobuzLegal.privacy.url} />;
}
