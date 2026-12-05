import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ToolShell } from "@/components/tools/ToolShell";
import { SeoChecker } from "@/components/tools/SeoChecker";

// Google's speed test can take up to ~40 s; give the server action room to finish.
export const maxDuration = 60;

export const metadata: Metadata = pageMeta({
  title: "Free website & SEO checker",
  description: "Check your website’s SEO and mobile speed for free: Google PageSpeed results plus 16 on-page checks, with a prioritised list of fixes.",
  path: "/tools/seo-checker",
});

export default function Page() {
  return (
    <ToolShell slug="seo-checker" title="How healthy is" accent="your website?" intro="A real scan of your page plus Google’s mobile speed test. You’ll get a score and the three fixes that matter most right away; unlock the full checklist for free.">
      <SeoChecker />
    </ToolShell>
  );
}
