/**
 * Sarahtech homepage, v16 = the owner's chosen mix: the v14 3D hero (bar-chart city that tilts with
 * the cursor) on top of the full v13 page (frosted panels, numbered threads and chapter rail,
 * proof infographics, brands + client list, services hub, process walker, client voices, CTA).
 * v15 (Story3D, Tiles, LogoWorld) was rejected: "previous ones were better".
 */
import { homeData } from "@/components/home/award/data";
import { ArtCta, Brands, HowWeWork, Results, ServiceGrid, Voices } from "@/components/home/art/ArtHome";
import { ArtBackdrop, PageFx, Rail, Thread } from "@/components/home/art/Flow";
import { Hero3D } from "@/components/home/v14/Hero3D";
import { BuildsWall } from "@/components/work/BuildsWall";
import { GrowthStory } from "@/components/home/art/GrowthStory";
import { company, siteUrl } from "@/content/site";

const chapters = [
  { id: "top", label: "Intro" },
  { id: "results", label: "Proof" },
  { id: "brands", label: "Brands" },
  { id: "builds", label: "Websites" },
  { id: "story", label: "Growth story" },
  { id: "services", label: "Services" },
  { id: "how", label: "How we work" },
  { id: "clients", label: "Clients" },
  { id: "start", label: "Start" },
];

export default function HomePage() {
  const d = homeData();
  const jsonLd = { "@context": "https://schema.org", "@type": "Organization", name: company.name, url: siteUrl, description: company.proposition };
  return (
    <div className="on-art relative isolate">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArtBackdrop />
      <PageFx />
      <Rail items={chapters} />
      <Hero3D d={d} />
      <Results d={d} />
      <Thread n="02" label="Who we’ve grown" href="#brands" />
      <Brands d={d} />
      <Thread n="03" label="Websites we built" href="#builds" />
      <BuildsWall n="03" />
      <Thread n="04" label="A growth story" href="#story" />
      <GrowthStory n="04" />
      <Thread n="05" label="How we do it" href="#services" />
      <ServiceGrid d={d} n="05" />
      <Thread n="06" label="The process" href="#how" />
      <HowWeWork n="06" />
      <Thread n="07" label="What clients say" href="#clients" />
      <Voices d={d} n="07" />
      <Thread n="08" label="Your turn" href="#start" />
      <ArtCta d={d} n="08" />
    </div>
  );
}
