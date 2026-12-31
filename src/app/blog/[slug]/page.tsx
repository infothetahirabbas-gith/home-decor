import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { articles, articleBySlug } from "@/lib/content";
import { Container, DetailHero, SectionHead } from "@/components/templates";
import { ArticleCard } from "@/components/cards";
import { BodyText, ChecklistBox, FaqList, JsonLd } from "@/components/ui";
import { NewsletterForm } from "@/components/newsletter";
import { AdContainer, BackToTop, PrintButton, ReadingProgress } from "@/components/wing";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) return {};
  return pageMeta(article.title, article.metaDescription || article.excerpt, `/blog/${article.slug}`, article.image, {
    type: "article",
    publishedTime: article.date ?? "2026-12-26",
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();
  const related = article.related
    .map((s) => articleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <ReadingProgress />
      <BackToTop />
      <JsonLd data={breadcrumbLd([{ label: "Blog", href: "/blog" }, { label: article.title, href: `/blog/${article.slug}` }])} />
      <JsonLd data={faqLd(article.faqs)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        image: article.image,
        datePublished: article.date ?? "2026-12-26",
        dateModified: article.date ?? "2026-12-26",
        author: { "@type": "Organization", name: "Home Decor Editorial Team", url: `${siteUrl()}/authors/home-decor-editorial-team` },
        publisher: { "@type": "Organization", name: "Home Decor", url: siteUrl() },
        mainEntityOfPage: `${siteUrl()}/blog/${article.slug}`,
      }} />
      <DetailHero
        eyebrow={`${article.category} · ${article.readMinutes} min read`}
        title={article.title}
        tagline={article.excerpt}
        image={article.image}
        alt={article.alt}
        trail={[{ label: "Blog", href: "/blog" }, { label: article.category, href: "/blog" }, { label: article.title, href: `/blog/${article.slug}` }]}
        saveItem={{ href: `/blog/${article.slug}`, title: article.title, image: article.image, alt: article.alt, kind: "Guide" }}
      />
      <Container className="py-14">
        <div className="no-print mb-8 flex flex-wrap items-center gap-3 lg:hidden">
          <PrintButton />
        </div>
        <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
          <aside className="lg:sticky lg:top-36 lg:self-start">
            <p className="text-sm leading-relaxed text-cocoa">
              By{" "}
              <Link href="/authors/home-decor-editorial-team" className="font-bold text-clay hover:underline">
                Home Decor Editorial Team
              </Link>
              <br />
              Published {new Date(`${article.date ?? "2026-12-26"}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
              <br />
              Updated {new Date(`${article.date ?? "2026-12-26"}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
              <br />
              {article.readMinutes} minute read
            </p>
            <details className="toc-dropdown no-print mt-8 rounded-2xl border border-line bg-linen px-5 py-3">
              <summary className="flex items-center justify-between font-display text-lg text-ink">
                Table of Contents <span className="toc-arrow text-xl text-brass" aria-hidden="true">&#9662;</span>
              </summary>
              <nav aria-label="Table of contents">
                <ul className="space-y-2.5 py-4">
                  {article.sections.map((s, i) => (
                    <li key={s.h}><a href={`#section-${i}`} className="text-cocoa hover:text-clay">{s.h}</a></li>
                  ))}
                  <li><a href="#checklist" className="text-cocoa hover:text-clay">Checklist</a></li>
                  <li><a href="#faqs" className="text-cocoa hover:text-clay">FAQs</a></li>
                  {article.sources && article.sources.length > 0 && (
                    <li><a href="#sources" className="text-cocoa hover:text-clay">Sources and further reading</a></li>
                  )}
                </ul>
              </nav>
            </details>
            <div className="mt-6 hidden lg:block"><PrintButton /></div>
            <div className="mt-8 hidden lg:block"><AdContainer slot="sidebar" /></div>
          </aside>
          <div className="min-w-0 max-w-3xl">
            <aside className="rounded-3xl border border-line bg-linen p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">Quick answer</p>
              <p className="mt-3 text-lg leading-relaxed text-ink">{article.excerpt}</p>
              <p className="mt-3 leading-relaxed text-cocoa">Start with the first section for the decision that matters most, then use the checklist at the end before you buy or book anything.</p>
            </aside>
            <div className="mt-8 overflow-x-auto rounded-3xl border border-line">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <caption className="bg-linen px-5 py-3 text-left font-display text-lg text-ink">This guide at a glance</caption>
                <thead><tr className="border-b border-line bg-linen"><th scope="col" className="px-5 py-3">Section</th><th scope="col" className="px-5 py-3">What it covers</th></tr></thead>
                <tbody>
                  {article.sections.map((section, i) => (
                    <tr key={section.h} className="border-b border-line last:border-0">
                      <th scope="row" className="px-5 py-3 font-semibold text-ink"><a className="hover:text-clay hover:underline" href={`#section-${i}`}>{section.h}</a></th>
                      <td className="px-5 py-3 leading-relaxed text-cocoa">{section.body.split(". ")[0]}.</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {article.sections.map((section, i) => (
              <section key={section.h} id={`section-${i}`} className="mt-12 scroll-mt-36 first:mt-0">
                <h2 className="font-display text-3xl text-ink sm:text-4xl">{section.h}</h2>
                <div className="mt-4 text-lg"><BodyText body={section.body} /></div>
              </section>
            ))}
            <section id="checklist" className="mt-14 scroll-mt-36">
              <ChecklistBox title="Put it into practice" items={article.checklist} />
            </section>
            <section id="faqs" className="mt-14 scroll-mt-36">
              <h2 className="font-display text-3xl text-ink sm:text-4xl">Frequently asked questions</h2>
              <div className="mt-6"><FaqList faqs={article.faqs} /></div>
            </section>
            {article.sources && article.sources.length > 0 && (
              <section id="sources" className="mt-14 scroll-mt-36">
                <h2 className="font-display text-3xl text-ink sm:text-4xl">Sources and further reading</h2>
                <ul className="mt-6 list-disc space-y-2 pl-6 text-lg text-cocoa">
                  {article.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-clay hover:underline">{s.label}</a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <div className="mt-14"><AdContainer slot="article-end" /></div>
            <section className="mt-8 rounded-3xl bg-sand/60 p-6 sm:p-8">
              <h2 className="font-display text-2xl text-ink">One useful room idea, every Sunday</h2>
              <p className="mt-2 leading-relaxed text-cocoa">Join the list for the Sunday Room Letter when it launches.</p>
              <div className="mt-5"><NewsletterForm /></div>
            </section>
          </div>
        </div>
        {related.length > 0 && (
          <section className="mt-20">
            <SectionHead eyebrow="Keep reading" title="Related guides" href="/blog" linkLabel="All guides" />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}
