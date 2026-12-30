import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { buyingGuides, buyingBySlug } from "@/lib/content";
import { Container, DetailHero, SectionHead } from "@/components/templates";
import { GenericCard } from "@/components/cards";
import { BodyText, FaqList, JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return buyingGuides.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = buyingBySlug(slug);
  if (!guide) return {};
  return pageMeta(guide.title, guide.excerpt, `/buying-guides/${guide.slug}`, guide.image, { type: "article", publishedTime: "2026-12-26" });
}

export default async function BuyingGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = buyingBySlug(slug);
  if (!guide) notFound();
  const related = buyingGuides.filter((b) => b.slug !== slug).slice(0, 3);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Buying Guides", href: "/buying-guides" }, { label: guide.title, href: `/buying-guides/${guide.slug}` }])} />
      <JsonLd data={faqLd(guide.faqs)} />
      <DetailHero
        eyebrow="Buying guide"
        title={guide.title}
        tagline={guide.excerpt}
        image={guide.image}
        alt={guide.alt}
        trail={[{ label: "Buying Guides", href: "/buying-guides" }, { label: guide.title, href: `/buying-guides/${guide.slug}` }]}
        saveItem={{ href: `/buying-guides/${guide.slug}`, title: guide.title, image: guide.image, alt: guide.alt, kind: "Buying guide" }}
      />
      <Container className="py-14">
        <div className="max-w-3xl">
          <details className="toc-dropdown no-print rounded-2xl border border-line bg-linen px-5 py-3">
            <summary className="flex items-center justify-between font-display text-lg text-ink">
              Table of Contents <span className="toc-arrow text-xl text-brass" aria-hidden="true">&#9662;</span>
            </summary>
            <nav aria-label="Table of contents">
              <ul className="space-y-2.5 py-4">
                <li><a href="#what-to-consider" className="text-cocoa hover:text-clay">What to consider</a></li>
                <li><a href="#sizing" className="text-cocoa hover:text-clay">Sizing that works</a></li>
                <li><a href="#care" className="text-cocoa hover:text-clay">Care and maintenance</a></li>
                <li><a href="#price" className="text-cocoa hover:text-clay">About price</a></li>
                <li><a href="#faqs" className="text-cocoa hover:text-clay">FAQs</a></li>
              </ul>
            </nav>
          </details>
          <aside className="mt-8 rounded-3xl border border-line bg-sand/50 p-6 text-cocoa">
            <p><strong className="text-ink">How we write buying guides:</strong> {guide.methodology}</p>
            <p className="mt-3 text-sm">
              Affiliate disclosure: Home Decor may earn a commission from qualifying purchases made through
              links on this site in future. No affiliate links are live on this page today, and no brand has
              paid for placement. See our <Link href="/affiliate-disclosure" className="font-bold text-clay hover:underline">affiliate disclosure</Link>.
            </p>
          </aside>
          <h2 id="what-to-consider" className="mt-12 scroll-mt-36 font-display text-3xl text-ink sm:text-4xl">What to consider</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {guide.considerations.map((c, i) => (
              <article key={c.title} className="rounded-3xl border border-line bg-linen p-6">
                <p className="font-display text-4xl text-sage">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-2xl text-ink">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-cocoa">{c.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-line bg-linen p-6">
              <h3 className="font-display text-2xl text-ink">The case for investing</h3>
              <ul className="mt-4 space-y-2.5 text-cocoa">
                {guide.pros.map((p) => <li key={p} className="flex gap-2.5"><span className="text-olive" aria-hidden="true">✓</span>{p}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-linen p-6">
              <h3 className="font-display text-2xl text-ink">Honest trade-offs</h3>
              <ul className="mt-4 space-y-2.5 text-cocoa">
                {guide.cons.map((c) => <li key={c} className="flex gap-2.5"><span className="text-clay" aria-hidden="true">✕</span>{c}</li>)}
              </ul>
            </div>
          </div>
          <h2 id="sizing" className="mt-12 scroll-mt-36 font-display text-3xl text-ink sm:text-4xl">Sizing that works</h2>
          <div className="mt-4 text-lg"><BodyText body={guide.sizing} /></div>
          <h2 id="care" className="mt-12 scroll-mt-36 font-display text-3xl text-ink sm:text-4xl">Care and maintenance</h2>
          <div className="mt-4 text-lg"><BodyText body={guide.care} /></div>
          <h2 id="price" className="mt-12 scroll-mt-36 font-display text-3xl text-ink sm:text-4xl">About price</h2>
          <div className="mt-4 text-lg"><BodyText body={guide.priceNote} /></div>
          <h2 id="faqs" className="mt-12 scroll-mt-36 font-display text-3xl text-ink sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-6"><FaqList faqs={guide.faqs} /></div>
        </div>
        <section className="mt-20">
          <SectionHead eyebrow="More buying guides" title="Choose the rest well too" href="/buying-guides" linkLabel="All buying guides" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((b) => (
              <GenericCard key={b.slug} href={`/buying-guides/${b.slug}`} image={b.image} alt={b.alt} kicker="Buying guide" title={b.title} excerpt={b.excerpt} />
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
