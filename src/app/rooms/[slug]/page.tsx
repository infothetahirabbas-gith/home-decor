import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { rooms, roomBySlug, styleBySlug, articleBySlug } from "@/lib/content";
import { GuideDetail } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const room = roomBySlug(slug);
  if (!room) return {};
  return pageMeta(`${room.name} Decor Guide`, room.excerpt, `/rooms/${room.slug}`, room.image);
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = roomBySlug(slug);
  if (!room) notFound();
  const related = room.relatedSlugs
    .map((s) => styleBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const relatedArticles = room.relatedArticleSlugs
    .map((s) => articleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  return <GuideDetail guide={room} kind="room" related={related} relatedArticles={relatedArticles} />;
}
