import { transformations, hubBySlug, hubs } from "@/lib/content";
import { GenericCard } from "@/components/cards";
import { HubView, SectionHead } from "@/components/templates";
import { Reveal } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const hub = hubBySlug("home-transformations")!;
export const metadata = pageMeta(hub.name, `${hub.tagline}. Conceptual transformation plans, clearly labelled, with before problems, step plans, palettes and lessons.`, "/home-transformations", hub.image);

export default function TransformationsPage() {
  const relatedHubs = hub.relatedHubs.map((s) => hubs.find((h) => h.slug === s)).filter((h): h is NonNullable<typeof h> => Boolean(h));
  return (
    <HubView hub={hub} featured={[]} relatedHubs={relatedHubs}>
      <section className="mt-16">
        <SectionHead eyebrow="Transformations" title="Before, plan, after"
          copy="These are conceptual design plans, labelled as such on every page. When documented real projects join the library, they will be labelled real with dates and sources." />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {transformations.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 80}>
              <GenericCard href={`/home-transformations/${t.slug}`} image={t.image} alt={t.alt}
                kicker={`${t.kind} · ${t.room}`} title={t.title} excerpt={t.excerpt} />
            </Reveal>
          ))}
        </div>
      </section>
    </HubView>
  );
}
