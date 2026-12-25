import { diyProjects, hubBySlug, hubs } from "@/lib/content";
import { GenericCard } from "@/components/cards";
import { HubView, SectionHead } from "@/components/templates";
import { Reveal } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const hub = hubBySlug("diy-home-improvement")!;
export const metadata = pageMeta(hub.name, `${hub.tagline}. Step-by-step DIY projects with difficulty, time, materials, tools and honest safety notes.`, "/diy-home-improvement", hub.image);

export default function DiyPage() {
  const relatedHubs = hub.relatedHubs.map((s) => hubs.find((h) => h.slug === s)).filter((h): h is NonNullable<typeof h> => Boolean(h));
  return (
    <HubView hub={hub} featured={[]} relatedHubs={relatedHubs}>
      <section className="mt-16">
        <SectionHead eyebrow="DIY projects" title="Transform it yourself, safely"
          copy="Every project lists difficulty, time, materials, tools, numbered steps and troubleshooting. Electrical, structural and chemical work is never presented as beginner-safe by default." />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {diyProjects.map((d, i) => (
            <Reveal key={d.slug} delay={(i % 3) * 80}>
              <GenericCard href={`/diy-home-improvement/${d.slug}`} image={d.image} alt={d.alt}
                kicker={`${d.difficulty} · ${d.time}`} title={d.title} excerpt={d.excerpt} />
            </Reveal>
          ))}
        </div>
      </section>
    </HubView>
  );
}
