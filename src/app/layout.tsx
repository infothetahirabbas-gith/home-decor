import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/ui";
import { rooms, styles, articles, tools } from "@/lib/content";
import { SITE_NAME, SITE_DESCRIPTION, SITE_TAGLINE, siteUrl, heroImage } from "@/lib/site";
import { clampDescription } from "@/lib/seo";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: `${SITE_NAME} | Room Guides, Styles and DIY Ideas`,
  description: clampDescription(SITE_DESCRIPTION),
  alternates: { canonical: siteUrl() },
  openGraph: {
    title: `${SITE_NAME} | Room Guides, Styles and DIY Ideas`,
    description: clampDescription(SITE_DESCRIPTION),
    url: siteUrl(),
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: heroImage.src }],
  },
  twitter: { card: "summary_large_image", title: `${SITE_NAME} | Room Guides, Styles and DIY Ideas`, description: clampDescription(SITE_DESCRIPTION), images: [heroImage.src] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="antialiased">
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: siteUrl(),
          description: SITE_DESCRIPTION,
          potentialAction: {
            "@type": "SearchAction",
            target: `${siteUrl()}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }} />
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_NAME,
          url: siteUrl(),
          slogan: SITE_TAGLINE,
        }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:font-bold focus:text-cream">
          Skip to content
        </a>
        <Header
          rooms={rooms.map((r) => ({ label: r.name, href: `/rooms/${r.slug}` }))}
          styles={styles.map((s) => ({ label: s.name, href: `/interior-design-styles/${s.slug}` }))}
          guides={articles.slice(0, 8).map((a) => ({ label: a.title.split(":")[0], href: `/blog/${a.slug}` }))}
          tools={tools.map((t) => ({ label: t.name, href: `/tools/${t.slug}` }))}
        />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
