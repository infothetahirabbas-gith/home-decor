import { buyingGuides, hubBySlug, hubs } from "@/lib/content";
import { GenericCard } from "@/components/cards";
import { HubView, SectionHead } from "@/components/templates";
import { Reveal } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const hub = hubBySlug("buying-guides")!;
export const metadata = pageMeta(hub.name, `${hub.tagline}. Criteria-based buying guides with methodology, sizing, care and honest price notes. No invented prices or ratings.`, "/buying-guides", hub.image);

export default function BuyingGuidesPage() {
  const relatedHubs = hub.relatedHubs.map((s) => hubs.find((h) => h.slug === s)).filter((h): h is NonNullable<typeof h> => Boolean(h));
  return (
    <HubView hub={hub} featured={[]} relatedHubs={relatedHubs}>
      <section className="mt-16">
        <SectionHead eyebrow="Buying guides" title="Choose once, choose well"
          copy="Every guide states its methodology, sizing rules, material trade-offs and care. Prices are never invented: we show you how to compare like for like in your country." />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {buyingGuides.map((b, i) => (
            <Reveal key={b.slug} delay={(i % 3) * 80}>
              <GenericCard href={`/buying-guides/${b.slug}`} image={b.image} alt={b.alt} kicker="Buying guide" title={b.title} excerpt={b.excerpt} />
            </Reveal>
          ))}
        </div>
      </section>
    </HubView>
  );
}
