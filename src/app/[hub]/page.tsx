import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hubs, hubBySlug, searchIndex } from "@/lib/content";
import { hubFeatured } from "@/lib/hub-links";
import { HubView } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

// Hubs with their own route folders and detail pages.
const SPECIAL = new Set(["buying-guides", "diy-home-improvement", "home-transformations", "home-decor-by-country"]);
const genericHubs = hubs.filter((h) => !SPECIAL.has(h.slug));

export function generateStaticParams() {
  return genericHubs.map((h) => ({ hub: h.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ hub: string }> }): Promise<Metadata> {
  const { hub: slug } = await params;
  const hub = hubBySlug(slug);
  if (!hub || SPECIAL.has(slug)) return {};
  return pageMeta(hub.name, `${hub.tagline}. ${hub.intro.split(". ").slice(0, 2).join(". ")}.`, `/${hub.slug}`, hub.image);
}

export default async function HubPage({ params }: { params: Promise<{ hub: string }> }) {
  const { hub: slug } = await params;
  const hub = hubBySlug(slug);
  if (!hub || SPECIAL.has(slug)) notFound();
  const index = searchIndex();
  const featured = (hubFeatured[slug] ?? [])
    .map((href) => index.find((i) => i.href === href))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));
  const relatedHubs = hub.relatedHubs
    .map((s) => hubBySlug(s))
    .filter((h): h is NonNullable<typeof h> => Boolean(h));
  return <HubView hub={hub} featured={featured} relatedHubs={relatedHubs} />;
}
