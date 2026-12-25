import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { wingCategories, wingCategoryBySlug, wingArticles } from "@/lib/content";
import { Container, SectionHead } from "@/components/templates";
import { GenericCard } from "@/components/cards";
import { Breadcrumbs, BodyText, FaqList, JsonLd, Reveal } from "@/components/ui";
import { AdContainer, WingSubNav } from "@/components/wing";
import { NewsletterForm } from "@/components/newsletter";
import { SaveButton, ShareButton } from "@/components/personal";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return wingCategories.map((c) => ({ category: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = wingCategoryBySlug(category);
  if (!cat) return {};
  return pageMeta(`${cat.name} | Home Improvement`, cat.tagline, `/home-improvement/${cat.slug}`, cat.image);
}

export default async function WingCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = wingCategoryBySlug(category);
  if (!cat) notFound();
  const relatedArticles = wingArticles.filter((a) => a.relatedCategory === cat.slug);
  const featured = relatedArticles[0] ?? wingArticles[0];
  const beginner = cat.subcategories.slice(0, 4);
  const advanced = cat.subcategories.slice(4);
  const relatedCats = wingCategories.filter((c) => c.slug !== cat.slug).slice(0, 4);

  return (
    <>
      <WingSubNav />
      <JsonLd data={breadcrumbLd([{ label: "Home Improvement", href: "/home-improvement" }, { label: cat.name, href: `/home-improvement/${cat.slug}` }])} />
      <JsonLd data={faqLd(cat.faqs)} />
      <section className="relative overflow-hidden bg-forest text-cream">
        <img src={cat.image} alt={cat.alt} className="kenburns absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent" aria-hidden="true" />
        <Container className="relative pb-16 pt-10">
          <Breadcrumbs trail={[{ label: "Home Improvement", href: "/home-improvement" }, { label: cat.name }]} />
          <p className="mt-14 text-[11px] font-bold uppercase tracking-[0.3em] text-sage-light">Home Improvement category</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.05] sm:text-6xl">{cat.name}</h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-cream/90">{cat.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SaveButton item={{ href: `/home-improvement/${cat.slug}`, title: cat.name, image: cat.image, alt: cat.alt, kind: "Home improvement" }} />
            <ShareButton title={cat.name} />
          </div>
        </Container>
      </section>
      <Container className="py-14">
        <div className="max-w-3xl text-lg"><BodyText body={cat.intro} /></div>

        <section className="mt-14">
          <SectionHead eyebrow="Featured story" title="Start here" />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <GenericCard href={`/home-improvement/articles/${featured.slug}`} image={featured.image} alt={featured.alt}
              kicker={`${featured.category} · Featured`} title={featured.title} excerpt={featured.excerpt} />
            <div className="rounded-3xl border border-line bg-linen p-7">
              <h3 className="font-display text-2xl text-ink">In this category</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {cat.subcategories.map((sub) => (
                  <li key={sub.slug}>
                    <Link href={`/home-improvement/${cat.slug}/${sub.slug}`}
                      className="block rounded-xl px-3 py-2.5 font-medium text-cocoa hover:bg-sand hover:text-clay">
                      {sub.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <SectionHead eyebrow="Topic guides" title={`Explore ${cat.name.toLowerCase()}`} />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cat.subcategories.map((sub, i) => (
              <Reveal key={sub.slug} delay={(i % 4) * 70}>
                <Link href={`/home-improvement/${cat.slug}/${sub.slug}`}
                  className="card-lift block h-full rounded-3xl border border-line bg-linen p-6">
                  <p className="font-display text-3xl text-sage">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-3 font-display text-xl leading-snug text-ink">{sub.name}</p>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-cocoa">{sub.intro}</p>
                  <p className="mt-4 text-sm font-bold text-clay">Read the guide →</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-ink">Beginner friendly</h2>
            <ul className="mt-5 space-y-3">
              {beginner.map((sub) => (
                <li key={sub.slug}>
                  <Link href={`/home-improvement/${cat.slug}/${sub.slug}`} className="flex items-center justify-between rounded-2xl border border-line bg-linen px-6 py-4 font-semibold text-ink hover:border-brass hover:text-clay">
                    {sub.name}<span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl text-ink">Go deeper</h2>
            <ul className="mt-5 space-y-3">
              {advanced.map((sub) => (
                <li key={sub.slug}>
                  <Link href={`/home-improvement/${cat.slug}/${sub.slug}`} className="flex items-center justify-between rounded-2xl border border-line bg-linen px-6 py-4 font-semibold text-ink hover:border-brass hover:text-clay">
                    {sub.name}<span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {relatedArticles.length > 0 && (
          <section className="mt-16">
            <SectionHead eyebrow="Popular guides" title="Guides in this category" href="/home-improvement/articles" linkLabel="All improvement guides" />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedArticles.slice(0, 3).map((a) => (
                <GenericCard key={a.slug} href={`/home-improvement/articles/${a.slug}`} image={a.image} alt={a.alt}
                  kicker={`${a.category} · ${a.readMinutes} min read`} title={a.title} excerpt={a.excerpt} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-14"><AdContainer slot="in-content" /></div>

        <section className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-ink">Questions, answered</h2>
            <div className="mt-6"><FaqList faqs={cat.faqs} /></div>
          </div>
          <div>
            <h2 className="font-display text-3xl text-ink">Related categories</h2>
            <ul className="mt-6 space-y-3">
              {relatedCats.map((c) => (
                <li key={c.slug}>
                  <Link href={`/home-improvement/${c.slug}`} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-linen px-6 py-5 hover:border-brass">
                    <span>
                      <span className="block font-display text-xl text-ink">{c.name}</span>
                      <span className="mt-0.5 block text-sm text-cocoa">{c.tagline}</span>
                    </span>
                    <span className="text-clay" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-3xl bg-sand/60 p-6">
              <h3 className="font-display text-2xl text-ink">Make Every Home Project a Better One.</h3>
              <div className="mt-4"><NewsletterForm /></div>
            </div>
          </div>
        </section>
      </Container>
    </>
  );
}
