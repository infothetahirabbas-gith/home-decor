import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { glossary } from "@/lib/content";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { siteUrl, tools } from "@/lib/site";

export function generateStaticParams() {
  return glossary.map((g) => ({ term: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ term: string }> }): Promise<Metadata> {
  const { term } = await params;
  const entry = glossary.find((g) => g.slug === term);
  if (!entry) return {};
  const img = tools[glossary.findIndex((g) => g.slug === term) % tools.length];
  return pageMeta(`${entry.term}: Definition`, entry.definition, `/glossary/${entry.slug}`, img.image);
}

export default async function GlossaryTermPage({ params }: { params: Promise<{ term: string }> }) {
  const { term } = await params;
  const entry = glossary.find((g) => g.slug === term);
  if (!entry) notFound();
  const index = glossary.findIndex((g) => g.slug === term);
  const neighbours = [glossary[index - 1], glossary[index + 1]].filter(Boolean);
  const img = tools[index % tools.length];
  const related = glossary
    .filter((g) => g.slug !== term && g.term[0] === entry.term[0])
    .slice(0, 4);

  return (
    <Container className="py-14">
      <JsonLd data={breadcrumbLd([{ label: "Glossary", href: "/glossary" }, { label: entry.term, href: `/glossary/${entry.slug}` }])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "DefinedTerm",
        name: entry.term,
        description: entry.definition,
        url: `${siteUrl()}/glossary/${entry.slug}`,
        inDefinedTermSet: `${siteUrl()}/glossary`,
      }} />
      <Breadcrumbs trail={[{ label: "Glossary", href: "/glossary" }, { label: entry.term }]} />
      <p className="mt-12 text-[11px] font-bold uppercase tracking-[0.3em] text-clay">Glossary term</p>
      <h1 className="mt-4 font-display text-5xl leading-tight text-ink sm:text-6xl">{entry.term}</h1>
      <p className="mt-7 max-w-3xl text-2xl leading-relaxed text-cocoa">{entry.definition}</p>
      <figure className="mt-9 max-w-3xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.image} alt={img.alt} width={1600} height={1000} loading="lazy" className="w-full rounded-3xl object-cover" />
        <figcaption className="mt-2 text-sm text-cocoa">{entry.term} in context: {img.alt.charAt(0).toLowerCase() + img.alt.slice(1)}.</figcaption>
      </figure>
      {entry.example && (
        <aside className="mt-9 max-w-3xl rounded-3xl border border-line bg-linen p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">In a sentence</p>
          <p className="mt-3 font-display text-xl italic leading-relaxed text-ink">"{entry.example}"</p>
        </aside>
      )}
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/glossary" className="rounded-full bg-clay px-6 py-3 font-bold text-cream hover:bg-clay-deep">Browse the glossary</Link>
        <Link href={`/search?q=${encodeURIComponent(entry.term)}`} className="rounded-full border border-line bg-linen px-6 py-3 font-bold text-ink hover:border-brass">
          See it in guides
        </Link>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <SectionHead eyebrow="More terms" title={`More terms beginning with ${entry.term[0].toUpperCase()}`} href="/glossary" linkLabel="Full glossary" />
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {related.map((g) => (
              <div key={g.slug} className="rounded-3xl border border-line bg-linen p-6">
                <dt><Link href={`/glossary/${g.slug}`} className="font-display text-xl text-ink hover:text-clay">{g.term}</Link></dt>
                <dd className="mt-2 leading-relaxed text-cocoa">{g.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {neighbours.length > 0 && (
        <nav className="mt-12 flex flex-wrap gap-4" aria-label="Previous and next terms">
          {neighbours.map((g) => (
            <Link key={g.slug} href={`/glossary/${g.slug}`} className="rounded-full border border-line bg-linen px-5 py-2.5 font-semibold text-ink hover:border-brass">
              {g.term}
            </Link>
          ))}
        </nav>
      )}
    </Container>
  );
}
