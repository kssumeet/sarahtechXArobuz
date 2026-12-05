import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/layout/Cursor";
import { WhatsAppButton } from "@/components/layout/WhatsApp";
import { motionBootScript } from "@/motion/env";
import { company, siteUrl } from "@/content/site";

// All three families are SIL Open Font License — self-hosted by next/font.
// Sarahtech type — both SIL Open Font License, self-hosted by next/font.
// Display face: Bricolage Grotesque (variable name kept for the existing tokens).
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-jakarta", weight: ["500", "700", "800"], display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sarahtech — Growth engines for ambitious businesses",
    template: "%s — Sarahtech",
  },
  description: company.proposition,
  applicationName: "Sarahtech",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Sarahtech",
    title: "We build the growth engines behind ambitious businesses.",
    description: company.proposition,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // Staging safety: nothing is indexed until launch is approved.
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "1" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div aria-hidden data-progress className="pointer-events-none fixed top-0 left-0 z-[70] h-[3px] w-full origin-left scale-x-0 bg-[image:var(--brand-gradient-x)]" />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Cursor />
      </body>
    </html>
  );
}
