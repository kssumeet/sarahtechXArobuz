import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { arobuzLegal } from "@/content/arobuz/core";
import { LegalPage } from "@/components/content/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description: "How Sarahtech collects, uses and protects the personal information you share through this website, our forms and our free marketing tools.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" text={arobuzLegal.privacy.text} source={arobuzLegal.privacy.url} />;
}
