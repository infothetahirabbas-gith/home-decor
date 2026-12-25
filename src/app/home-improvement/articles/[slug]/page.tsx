import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { wingArticles, wingArticleBySlug, wingCategoryBySlug } from "@/lib/content";
import { Container, SectionHead } from "@/components/templates";
import { GenericCard } from "@/components/cards";
import { Breadcrumbs, BodyText, ChecklistBox, FaqList, JsonLd } from "@/components/ui";
import { AdContainer, BackToTop, PrintButton, ReadingProgress, WingSubNav } from "@/components/wing";
import { NewsletterForm } from "@/components/newsletter";
import { SaveButton, ShareButton } from "@/components/personal";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return wingArticles.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = wingArticleBySlug(slug);
  if (!article) return {};
  return pageMeta(article.title, article.excerpt, `/home-improvement/articles/${article.slug}`, article.image);
}

export default async function WingArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = wingArticleBySlug(slug);
  if (!article) notFound();
  const category = wingCategoryBySlug(article.relatedCategory);
  const related = wingArticles.filter((a) => a.slug !== slug && a.relatedCategory === article.relatedCategory).slice(0, 3);
  const fallback = wingArticles.filter((a) => a.slug !== slug).slice(0, 3);
  const relatedShown = related.length ? related : fallback;

  return (
    <>
      <ReadingProgress />
      <BackToTop />
      <WingSubNav />
      <JsonLd data={breadcrumbLd([
        { label: "Home Improvement", href: "/home-improvement" },
        { label: "Guides", href: "/home-improvement/articles" },
        { label: article.title, href: `/home-improvement/articles/${article.slug}` },
      ])} />
      <JsonLd data={faqLd(article.faqs)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        image: article.image,
        datePublished: "2026-12-26",
        dateModified: "2026-12-26",
        author: { "@type": "Organization", name: "Home Decor Editorial Team", url: `${siteUrl()}/authors/home-decor-editorial-team` },
        publisher: { "@type": "Organization", name: "Home Decor", url: siteUrl() },
        mainEntityOfPage: `${siteUrl()}/home-improvement/articles/${article.slug}`,
      }} />
      <section className="relative overflow-hidden bg-forest text-cream">
        <img src={article.image} alt={article.alt} className="kenburns absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent" aria-hidden="true" />
        <Container className="relative pb-16 pt-10">
          <Breadcrumbs trail={[
            { label: "Home Improvement", href: "/home-improvement" },
            { label: "Guides", href: "/home-improvement/articles" },
            { label: article.title },
          ]} />
          <p className="mt-14 text-[11px] font-bold uppercase tracking-[0.3em] text-sage-light">
            {article.category} · {article.difficulty} · {article.readMinutes} min read
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.05] sm:text-6xl">{article.title}</h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-cream/90">{article.excerpt}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SaveButton item={{ href: `/home-improvement/articles/${article.slug}`, title: article.title, image: article.image, alt: article.alt, kind: "Improvement guide" }} />
            <ShareButton title={article.title} />
            <PrintButton />
          </div>
          <p className="mt-6 text-xs text-cream/60">Photography via Unsplash. {article.alt}.</p>
        </Container>
      </section>
      <Container className="py-14">
        <div className="no-print mb-8 lg:hidden">
          <details className="faq rounded-2xl border border-line bg-linen px-5 py-3">
            <summary className="flex items-center justify-between font-display text-lg text-ink">
              Contents <span className="faq-plus text-xl text-brass" aria-hidden="true">+</span>
            </summary>
            <ul className="space-y-2.5 py-4">
              {article.sections.map((sec, i) => (
                <li key={sec.h}><a href={`#section-${i}`} className="text-cocoa hover:text-clay">{sec.h}</a></li>
              ))}
              <li><a href="#checklist" className="text-cocoa hover:text-clay">Checklist</a></li>
              <li><a href="#faqs" className="text-cocoa hover:text-clay">FAQs</a></li>
            </ul>
          </details>
        </div>
        <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
          <aside className="lg:sticky lg:top-44 lg:self-start">
            <p className="text-sm leading-relaxed text-cocoa">
              By{" "}
              <Link href="/authors/home-decor-editorial-team" className="font-bold text-clay hover:underline">
                Home Decor Editorial Team
              </Link>
              <br />Published 26 December 2026
              <br />Updated 26 December 2026
              <br />{article.readMinutes} minute read · {article.difficulty}
            </p>
            <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.28em] text-clay">Contents</p>
            <ul className="mt-4 space-y-2.5">
              {article.sections.map((sec, i) => (
                <li key={sec.h}><a href={`#section-${i}`} className="text-cocoa hover:text-clay">{sec.h}</a></li>
              ))}
              <li><a href="#checklist" className="text-cocoa hover:text-clay">Checklist</a></li>
              <li><a href="#faqs" className="text-cocoa hover:text-clay">FAQs</a></li>
            </ul>
            {category && (
              <div className="mt-8 rounded-3xl bg-sand/60 p-6">
                <p className="font-display text-xl text-ink">{category.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-cocoa">{category.tagline}</p>
                <Link href={`/home-improvement/${category.slug}`} className="mt-3 inline-block font-bold text-clay hover:underline">
                  Explore the category →
                </Link>
              </div>
            )}
            <div className="mt-8 hidden lg:block"><AdContainer slot="sidebar" /></div>
          </aside>
          <div className="min-w-0 max-w-3xl">
            <aside className="rounded-3xl bg-forest p-6 text-cream">
              <h2 className="font-display text-2xl">Safety and region notes</h2>
              <p className="mt-3 leading-relaxed text-cream/90">{article.safety}</p>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                Region label: codes, permits, licensing and costs vary by country and municipality.
                Verify with local authorities and licensed professionals. Sources approach:{" "}
                <Link href="/sources-and-references" className="font-bold text-sage-light hover:underline">sources and references</Link>.
              </p>
            </aside>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-line bg-linen p-6">
                <h2 className="font-display text-xl text-ink">Materials</h2>
                <ul className="mt-3 space-y-2 text-cocoa">
                  {article.materials.map((m) => <li key={m} className="flex gap-2.5"><span className="text-brass" aria-hidden="true">✦</span>{m}</li>)}
                </ul>
              </div>
              <div className="rounded-3xl border border-line bg-linen p-6">
                <h2 className="font-display text-xl text-ink">Tools</h2>
                <ul className="mt-3 space-y-2 text-cocoa">
                  {article.tools.map((t) => <li key={t} className="flex gap-2.5"><span className="text-brass" aria-hidden="true">✦</span>{t}</li>)}
                </ul>
              </div>
            </div>
            {article.sections.map((section, i) => (
              <section key={section.h} id={`section-${i}`} className="mt-12 scroll-mt-44">
                <h2 className="font-display text-3xl text-ink sm:text-4xl">{section.h}</h2>
                <div className="mt-4 text-lg"><BodyText body={section.body} /></div>
                {i === 1 && <div className="mt-8"><AdContainer slot="in-content" /></div>}
              </section>
            ))}
            <section id="checklist" className="mt-14 scroll-mt-44">
              <ChecklistBox title="Put it into practice" items={article.checklist} />
            </section>
            <section id="faqs" className="mt-14 scroll-mt-44">
              <h2 className="font-display text-3xl text-ink sm:text-4xl">Frequently asked questions</h2>
              <div className="mt-6"><FaqList faqs={article.faqs} /></div>
            </section>
            <div className="mt-14"><AdContainer slot="article-end" /></div>
            <section className="mt-8 rounded-3xl bg-sand/60 p-6 sm:p-8">
              <h2 className="font-display text-2xl text-ink">Make Every Home Project a Better One.</h2>
              <div className="mt-5"><NewsletterForm /></div>
            </section>
          </div>
        </div>
        <section className="mt-20">
          <SectionHead eyebrow="Keep reading" title="Related improvement guides" href="/home-improvement/articles" linkLabel="All improvement guides" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {relatedShown.map((a) => (
              <GenericCard key={a.slug} href={`/home-improvement/articles/${a.slug}`} image={a.image} alt={a.alt}
                kicker={`${a.category} · ${a.readMinutes} min read`} title={a.title} excerpt={a.excerpt} />
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
