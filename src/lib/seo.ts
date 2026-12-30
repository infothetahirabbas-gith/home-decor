import type { Metadata } from "next";
import { SITE_NAME, siteUrl, heroImage } from "@/lib/site";

export interface PageMetaOpts {
  type?: "website" | "article";
  robots?: { index: boolean; follow: boolean };
  publishedTime?: string;
  modifiedTime?: string;
}

export function pageMeta(title: string, description: string, path: string, image?: string, opts: PageMetaOpts = {}): Metadata {
  const url = `${siteUrl()}${path}`;
  const img = image || heroImage.src;
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    alternates: { canonical: url },
    ...(opts.robots ? { robots: opts.robots } : {}),
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: opts.type || "website",
      images: [{ url: img }],
      ...(opts.type === "article" && opts.publishedTime
        ? { publishedTime: opts.publishedTime, modifiedTime: opts.modifiedTime || opts.publishedTime }
        : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [img] },
  };
}

export function breadcrumbLd(trail: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
      ...trail.map((t, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: t.label,
        item: `${siteUrl()}${t.href}`,
      })),
    ],
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
