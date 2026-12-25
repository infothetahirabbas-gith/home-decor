import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles, counts } from "@/lib/content";
import { ArticleCard } from "@/components/cards";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return [{ slug: "home-decor-editorial-team" }];
}

export const dynamicParams = false;

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta(
    "Home Decor Editorial Team",
    "The editorial team behind Home Decor guides, room and style pages, DIY projects and buying guides.",
    "/authors/home-decor-editorial-team"
  );
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== "home-decor-editorial-team") notFound();
  return (
    <Container className="py-14">
      <JsonLd data={breadcrumbLd([{ label: "Authors", href: "/authors/home-decor-editorial-team" }, { label: "Home Decor Editorial Team", href: "/authors/home-decor-editorial-team" }])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Home Decor Editorial Team",
        url: `${siteUrl()}/authors/home-decor-editorial-team`,
        description: "Editorial team publishing Home Decor guides under a shared byline until named authors with verifiable credentials join.",
      }} />
      <Breadcrumbs trail={[{ label: "Authors" }, { label: "Home Decor Editorial Team" }]} />
      <div className="mt-12 flex flex-wrap items-start gap-8">
        <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-ink font-display text-4xl text-cream" aria-hidden="true">
          HD
        </div>
        <div className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-clay">Author</p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-ink">Home Decor Editorial Team</h1>
          <p className="mt-5 text-lg leading-relaxed text-cocoa">
            Home Decor content is published under a shared editorial byline. We would rather be honest about
            that than invent named authors with credentials nobody can verify. When individual authors and
            reviewers join with real, checkable backgrounds, they will get their own profile pages here and
            bylines on the pieces they write and review.
          </p>
          <p className="mt-4 leading-relaxed text-cocoa">
            The team writes and maintains {counts.rooms} room guides, {counts.styles} style guides,{" "}
            {counts.articles} practical articles, {counts.diy} DIY projects, {counts.buying} buying guides
            and {counts.glossary} glossary terms, under the rules in our editorial policy: no invented
            prices, ratings, reviews or statistics, and honest labels on anything conceptual.
          </p>
        </div>
      </div>
      <section className="mt-16">
        <SectionHead eyebrow="Latest from the team" title="Recent guides" href="/blog" linkLabel="All guides" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 6).map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>
    </Container>
  );
}
