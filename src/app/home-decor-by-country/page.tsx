import { countries, hubBySlug, hubs } from "@/lib/content";
import { GenericCard } from "@/components/cards";
import { HubView, SectionHead } from "@/components/templates";
import { Reveal } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const hub = hubBySlug("home-decor-by-country")!;
export const metadata = pageMeta(hub.name, `${hub.tagline}. Regional interior guidance for ${countries.length} countries and regions: climate, materials, palettes and living patterns.`, "/home-decor-by-country", hub.image);

export default function CountriesPage() {
  const relatedHubs = hub.relatedHubs.map((s) => hubs.find((h) => h.slug === s)).filter((h): h is NonNullable<typeof h> => Boolean(h));
  return (
    <HubView hub={hub} featured={[]} relatedHubs={relatedHubs}>
      <section className="mt-16">
        <SectionHead eyebrow="Regional inspiration" title="Decor that fits where you live"
          copy="Climate, light, materials and living patterns shape good interiors. These guides keep each region separate and never present one country's standards as universal." />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 80}>
              <GenericCard href={`/home-decor-by-country/${c.slug}`} image={c.image} alt={c.alt}
                kicker="Country guide" title={c.name} excerpt={c.tagline} />
            </Reveal>
          ))}
        </div>
      </section>
    </HubView>
  );
}
