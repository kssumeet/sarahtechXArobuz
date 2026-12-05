import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ToolShell } from "@/components/tools/ToolShell";
import { AdsCalculator } from "@/components/tools/AdsCalculator";

export const metadata: Metadata = pageMeta({
  title: "Free ads ROI calculator",
  description: "Work out your cost per click, cost per lead, ROAS and break-even ROAS from your own ad numbers, then model what-if improvements.",
  path: "/tools/ads-calculator",
});

export default function Page() {
  return (
    <ToolShell slug="ads-calculator" title="Are your ads" accent="making money?" intro="Enter last month’s numbers from Google, Meta or any ad platform. Everything is calculated from what you type: no guesses, no industry averages.">
      <AdsCalculator />
    </ToolShell>
  );
}
