import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { styles, styleBySlug, roomBySlug, articleBySlug } from "@/lib/content";
import { GuideDetail } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return styles.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const style = styleBySlug(slug);
  if (!style) return {};
  return pageMeta(`${style.name} Interior Style Guide`, style.excerpt, `/interior-design-styles/${style.slug}`, style.image);
}

export default async function StylePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const style = styleBySlug(slug);
  if (!style) notFound();
  const related = style.relatedSlugs
    .map((s) => roomBySlug(s))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));
  const relatedArticles = style.relatedArticleSlugs
    .map((s) => articleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  return <GuideDetail guide={style} kind="style" related={related} relatedArticles={relatedArticles} />;
}
