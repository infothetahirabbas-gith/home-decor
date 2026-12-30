import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { diyProjects, diyBySlug } from "@/lib/content";
import { Container, DetailHero, SectionHead } from "@/components/templates";
import { GenericCard } from "@/components/cards";
import { FaqList, JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return diyProjects.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = diyBySlug(slug);
  if (!project) return {};
  return pageMeta(project.title, project.excerpt, `/diy-home-improvement/${project.slug}`, project.image, { type: "article", publishedTime: "2026-12-26" });
}

export default async function DiyProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = diyBySlug(slug);
  if (!project) notFound();
  const related = diyProjects.filter((d) => d.slug !== slug).slice(0, 3);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "DIY Home Improvement", href: "/diy-home-improvement" }, { label: project.title, href: `/diy-home-improvement/${project.slug}` }])} />
      <JsonLd data={faqLd(project.faqs)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: project.title,
        description: project.excerpt,
        image: project.image,
        supply: project.materials.map((m) => ({ "@type": "HowToSupply", name: m })),
        tool: project.tools.map((t) => ({ "@type": "HowToTool", name: t })),
        step: project.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
      }} />
      <DetailHero
        eyebrow={`DIY · ${project.difficulty} · ${project.time}`}
        title={project.title}
        tagline={project.excerpt}
        image={project.image}
        alt={project.alt}
        trail={[{ label: "DIY Home Improvement", href: "/diy-home-improvement" }, { label: project.title, href: `/diy-home-improvement/${project.slug}` }]}
        saveItem={{ href: `/diy-home-improvement/${project.slug}`, title: project.title, image: project.image, alt: project.alt, kind: "DIY project" }}
      />
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[340px_1fr]">
          <aside className="space-y-6 lg:sticky lg:top-36 lg:self-start">
            <details className="toc-dropdown no-print rounded-2xl border border-line bg-linen px-5 py-3">
              <summary className="flex items-center justify-between font-display text-lg text-ink">
                Table of Contents <span className="toc-arrow text-xl text-brass" aria-hidden="true">&#9662;</span>
              </summary>
              <nav aria-label="Table of contents">
                <ul className="space-y-2.5 py-4">
                  <li><a href="#materials" className="text-cocoa hover:text-clay">Materials and tools</a></li>
                  <li><a href="#safety" className="text-cocoa hover:text-clay">Safety first</a></li>
                  <li><a href="#step-by-step" className="text-cocoa hover:text-clay">Step by step</a></li>
                  <li><a href="#troubleshooting" className="text-cocoa hover:text-clay">Troubleshooting</a></li>
                  <li><a href="#faqs" className="text-cocoa hover:text-clay">FAQs</a></li>
                </ul>
              </nav>
            </details>
            <div className="rounded-3xl border border-line bg-linen p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">At a glance</p>
              <dl className="mt-4 space-y-3 text-cocoa">
                <div className="flex justify-between gap-4"><dt>Difficulty</dt><dd className="font-bold text-ink">{project.difficulty}</dd></div>
                <div className="flex justify-between gap-4"><dt>Time</dt><dd className="text-right font-bold text-ink">{project.time}</dd></div>
              </dl>
            </div>
            <div className="rounded-3xl border border-line bg-linen p-6">
              <h2 id="materials" className="scroll-mt-36 font-display text-xl text-ink">Materials</h2>
              <ul className="mt-3 space-y-2 text-cocoa">
                {project.materials.map((m) => <li key={m} className="flex gap-2.5"><span className="text-brass" aria-hidden="true">✦</span>{m}</li>)}
              </ul>
              <h2 className="mt-6 font-display text-xl text-ink">Tools</h2>
              <ul className="mt-3 space-y-2 text-cocoa">
                {project.tools.map((t) => <li key={t} className="flex gap-2.5"><span className="text-brass" aria-hidden="true">✦</span>{t}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl bg-ink p-6 text-cream">
              <h2 id="safety" className="scroll-mt-36 font-display text-xl">Safety first</h2>
              <p className="mt-3 leading-relaxed text-cream/85">{project.safety}</p>
              <Link href="/diy-safety-disclaimer" className="mt-4 inline-block font-bold text-brass hover:underline">
                Read the DIY safety disclaimer →
              </Link>
            </div>
          </aside>
          <div className="min-w-0 max-w-3xl">
            <h2 id="step-by-step" className="scroll-mt-36 font-display text-3xl text-ink sm:text-4xl">Step by step</h2>
            <ol className="mt-8 space-y-5">
              {project.steps.map((step, i) => (
                <li key={i} className="flex gap-5 rounded-3xl border border-line bg-linen p-6">
                  <span className="font-display text-4xl leading-none text-sage">{i + 1}</span>
                  <p className="leading-[1.8] text-cocoa">{step}</p>
                </li>
              ))}
            </ol>
            <h2 id="troubleshooting" className="mt-14 scroll-mt-36 font-display text-3xl text-ink sm:text-4xl">Troubleshooting</h2>
            <div className="mt-6 space-y-4">
              {project.troubleshooting.map((t) => (
                <article key={t.problem} className="rounded-3xl border border-line bg-linen p-6">
                  <h3 className="font-display text-xl text-ink">{t.problem}</h3>
                  <p className="mt-2 leading-relaxed text-cocoa">{t.fix}</p>
                </article>
              ))}
            </div>
            <h2 id="faqs" className="mt-14 scroll-mt-36 font-display text-3xl text-ink sm:text-4xl">Frequently asked questions</h2>
            <div className="mt-6"><FaqList faqs={project.faqs} /></div>
          </div>
        </div>
        <section className="mt-20">
          <SectionHead eyebrow="More DIY" title="Next project" href="/diy-home-improvement" linkLabel="All DIY projects" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((d) => (
              <GenericCard key={d.slug} href={`/diy-home-improvement/${d.slug}`} image={d.image} alt={d.alt}
                kicker={`${d.difficulty} · ${d.time}`} title={d.title} excerpt={d.excerpt} />
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
