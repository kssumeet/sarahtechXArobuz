import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ToolShell } from "@/components/tools/ToolShell";
import { SocialScorecard } from "@/components/tools/SocialScorecard";

export const metadata: Metadata = pageMeta({
  title: "Free social media profile scorecard",
  description: "Score your Instagram, Facebook, LinkedIn, TikTok, YouTube or X profile in 2 minutes and see what to fix first.",
  path: "/tools/social-audit",
});

export default function Page() {
  return (
    <ToolShell slug="social-audit" title="How strong is" accent="your social profile?" intro="Ten quick yes / partly / no questions, based on what consistently matters on every platform. A self-check from your answers; we don’t connect to your account.">
      <SocialScorecard />
    </ToolShell>
  );
}
