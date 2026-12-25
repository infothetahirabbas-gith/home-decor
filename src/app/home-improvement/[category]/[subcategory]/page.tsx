import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { wingCategories, wingCategoryBySlug, wingArticles } from "@/lib/content";
import { Container, SectionHead } from "@/components/templates";
import { GenericCard } from "@/components/cards";
import { Breadcrumbs, BodyText, ChecklistBox, FaqList, JsonLd } from "@/components/ui";
import { AdContainer, WingSubNav } from "@/components/wing";
import { SaveButton, ShareButton } from "@/components/personal";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return wingCategories.flatMap((c) =>
    c.subcategories.map((s) => ({ category: c.slug, subcategory: s.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ category: string; subcategory: string }> }): Promise<Metadata> {
  const { category, subcategory } = await params;
  const cat = wingCategoryBySlug(category);
  const sub = cat?.subcategories.find((s) => s.slug === subcategory);
  if (!cat || !sub) return {};
  return pageMeta(`${sub.name} | ${cat.name}`, sub.intro.slice(0, 155), `/home-improvement/${cat.slug}/${sub.slug}`, cat.image);
}

const toolLinks = [
  { label: "Renovation budget calculator", href: "/tools/renovation-budget-calculator" },
  { label: "Paint calculator", href: "/tools/paint-calculator" },
  { label: "Flooring calculator", href: "/tools/flooring-calculator" },
  { label: "Maintenance checklist", href: "/tools/home-maintenance-checklist" },
  { label: "Renovation planning guide", href: "/tools/renovation-planning-guide" },
  { label: "Tool comparison explorer", href: "/tools/tool-comparison-explorer" },
];

export default async function WingSubcategoryPage({ params }: { params: Promise<{ category: string; subcategory: string }> }) {
  const { category, subcategory } = await params;
  const cat = wingCategoryBySlug(category);
  const sub = cat?.subcategories.find((s) => s.slug === subcategory);
  if (!cat || !sub) notFound();
  const siblings = cat.subcategories.filter((s) => s.slug !== sub.slug);
  const relatedArticles = wingArticles.filter((a) => a.relatedCategory === cat.slug).slice(0, 3);

  return (
    <>
      <WingSubNav />
      <JsonLd data={breadcrumbLd([
        { label: "Home Improvement", href: "/home-improvement" },
        { label: cat.name, href: `/home-improvement/${cat.slug}` },
        { label: sub.name, href: `/home-improvement/${cat.slug}/${sub.slug}` },
      ])} />
      <JsonLd data={faqLd(sub.faqs)} />
      <section className="relative overflow-hidden bg-forest text-cream">
        <img src={cat.image} alt={cat.alt} className="kenburns absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent" aria-hidden="true" />
        <Container className="relative pb-14 pt-10">
          <Breadcrumbs trail={[
            { label: "Home Improvement", href: "/home-improvement" },
            { label: cat.name, href: `/home-improvement/${cat.slug}` },
            { label: sub.name },
          ]} />
          <p className="mt-12 text-[11px] font-bold uppercase tracking-[0.3em] text-sage-light">{cat.name}</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.05] sm:text-6xl">{sub.name}</h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <SaveButton item={{ href: `/home-improvement/${cat.slug}/${sub.slug}`, title: sub.name, image: cat.image, alt: cat.alt, kind: "Home improvement" }} />
            <ShareButton title={sub.name} />
          </div>
        </Container>
      </section>
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0">
            <div className="max-w-3xl text-lg"><BodyText body={sub.intro} /></div>
            <aside className="mt-9 max-w-3xl rounded-3xl bg-forest p-6 text-cream">
              <h2 className="font-display text-2xl">Safety notes</h2>
              <p className="mt-3 leading-relaxed text-cream/90">{sub.safety}</p>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                Codes, permits and licensing differ by country and municipality. Check local rules and use
                licensed professionals for electrical, structural, roofing, gas and plumbing work.
              </p>
            </aside>
            <div className="mt-10 max-w-3xl">
              <ChecklistBox title={`${sub.name} checklist`} items={sub.checklist} />
            </div>
            <div className="mt-10 max-w-3xl"><AdContainer slot="in-content" /></div>
            <section className="mt-12 max-w-3xl">
              <h2 className="font-display text-3xl text-ink">Frequently asked questions</h2>
              <div className="mt-6"><FaqList faqs={sub.faqs} /></div>
            </section>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-44 lg:self-start">
            <div className="rounded-3xl border border-line bg-linen p-6">
              <h2 className="font-display text-xl text-ink">More in {cat.name}</h2>
              <ul className="mt-4 space-y-1.5">
                {siblings.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/home-improvement/${cat.slug}/${s.slug}`}
                      className="block rounded-xl px-3 py-2 font-medium text-cocoa hover:bg-sand hover:text-clay">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-linen p-6">
              <h2 className="font-display text-xl text-ink">Free tools</h2>
              <ul className="mt-4 space-y-2.5">
                {toolLinks.map((t) => (
                  <li key={t.href}>
                    <Link href={t.href} className="font-semibold text-clay hover:underline">{t.label} →</Link>
                  </li>
                ))}
              </ul>
            </div>
            <AdContainer slot="sidebar" />
          </aside>
        </div>

        {relatedArticles.length > 0 && (
          <section className="mt-16">
            <SectionHead eyebrow="Related guides" title="Read next" href="/home-improvement/articles" linkLabel="All improvement guides" />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedArticles.map((a) => (
                <GenericCard key={a.slug} href={`/home-improvement/articles/${a.slug}`} image={a.image} alt={a.alt}
                  kicker={`${a.category} · ${a.readMinutes} min read`} title={a.title} excerpt={a.excerpt} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}
