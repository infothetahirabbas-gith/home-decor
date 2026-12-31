import type { Metadata } from "next";
import { SITE_NAME, siteUrl, heroImage } from "@/lib/site";

export interface PageMetaOpts {
  type?: "website" | "article";
  robots?: { index: boolean; follow: boolean };
  publishedTime?: string;
  modifiedTime?: string;
}

export function clampDescription(raw: string): string {
  let d = raw.replace(/\s+/g, " ").trim();
  if (d.length < 110) {
    d = `${d.replace(/\.*$/, "")}. Practical guidance with clear steps, checks before you spend, and mistakes to avoid.`;
  }
  if (d.length > 158) {
    const cut = d.slice(0, 158);
    const dot = cut.lastIndexOf(". ");
    d = dot > 100 ? cut.slice(0, dot + 1) : `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]+$/, "")}.`;
  }
  if (d.length < 110) d = `${d.replace(/\.*$/, "")}. Clear steps, honest checks and mistakes to avoid, explained in plain English.`.slice(0, 158);
  return d;
}

export function clampTitle(title: string): string {
  const full = `${title} | ${SITE_NAME}`;
  if (full.length <= 65) return full;
  if (title.length <= 65) return title;
  const cut = title.slice(0, 65);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:|\-]+$/, "").trim();
}

export function pageMeta(title: string, rawDescription: string, path: string, image?: string, opts: PageMetaOpts = {}): Metadata {
  const description = clampDescription(rawDescription);
  const url = `${siteUrl()}${path}`;
  const img = image || heroImage.src;
  const seoTitle = clampTitle(title);
  return {
    title: seoTitle,
    description,
    alternates: { canonical: url },
    ...(opts.robots ? { robots: opts.robots } : {}),
    openGraph: {
      title: seoTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: opts.type || "website",
      images: [{ url: img }],
      ...(opts.type === "article" && opts.publishedTime
        ? { publishedTime: opts.publishedTime, modifiedTime: opts.modifiedTime || opts.publishedTime }
        : {}),
    },
    twitter: { card: "summary_large_image", title: seoTitle, description, images: [img] },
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
