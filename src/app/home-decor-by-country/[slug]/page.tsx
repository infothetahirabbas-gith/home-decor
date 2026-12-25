import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { countries, countryBySlug } from "@/lib/content";
import { Container, DetailHero, SectionHead } from "@/components/templates";
import { GenericCard } from "@/components/cards";
import { BodyText, FaqList, JsonLd, PaletteRow } from "@/components/ui";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const country = countryBySlug(slug);
  if (!country) return {};
  return pageMeta(`Home Decor in ${country.name}`, country.tagline, `/home-decor-by-country/${country.slug}`, country.image);
}

export default async function CountryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = countryBySlug(slug);
  if (!country) notFound();
  const related = countries.filter((c) => c.slug !== slug).slice(0, 3);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Home Decor by Country", href: "/home-decor-by-country" }, { label: country.name, href: `/home-decor-by-country/${country.slug}` }])} />
      <JsonLd data={faqLd(country.faqs)} />
      <DetailHero
        eyebrow="Country guide"
        title={`Home Decor in ${country.name}`}
        tagline={country.tagline}
        image={country.image}
        alt={country.alt}
        trail={[{ label: "Home Decor by Country", href: "/home-decor-by-country" }, { label: country.name, href: `/home-decor-by-country/${country.slug}` }]}
        saveItem={{ href: `/home-decor-by-country/${country.slug}`, title: `Home Decor in ${country.name}`, image: country.image, alt: country.alt, kind: "Country guide" }}
      />
      <Container className="py-14">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Climate and light</h2>
          <div className="mt-4 text-lg"><BodyText body={country.climate} /></div>
          <h2 className="mt-12 font-display text-3xl text-ink sm:text-4xl">Materials that make sense here</h2>
          <div className="mt-4 text-lg"><BodyText body={country.materials} /></div>
          <h2 className="mt-12 font-display text-3xl text-ink sm:text-4xl">A regional palette</h2>
          <div className="mt-6"><PaletteRow palette={country.palette} label={`${country.name} palette`} /></div>
          <h2 className="mt-12 font-display text-3xl text-ink sm:text-4xl">Living patterns and layout</h2>
          <div className="mt-4 text-lg"><BodyText body={country.notes} /></div>
          <aside className="mt-10 rounded-3xl border border-line bg-sand/50 p-6 text-cocoa">
            <strong className="text-ink">Money note:</strong> {country.currencyNote}
          </aside>
          <h2 className="mt-12 font-display text-3xl text-ink sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-6"><FaqList faqs={country.faqs} /></div>
        </div>
        <section className="mt-20">
          <SectionHead eyebrow="More regions" title="Decor around the world" href="/home-decor-by-country" linkLabel="All countries" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((c) => (
              <GenericCard key={c.slug} href={`/home-decor-by-country/${c.slug}`} image={c.image} alt={c.alt}
                kicker="Country guide" title={c.name} excerpt={c.tagline} />
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
