import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { transformations, transformationBySlug } from "@/lib/content";
import { Container, DetailHero, SectionHead } from "@/components/templates";
import { GenericCard } from "@/components/cards";
import { BodyText, JsonLd, PaletteRow } from "@/components/ui";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return transformations.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = transformationBySlug(slug);
  if (!item) return {};
  return pageMeta(item.title, item.excerpt, `/home-transformations/${item.slug}`, item.image);
}

export default async function TransformationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = transformationBySlug(slug);
  if (!item) notFound();
  const related = transformations.filter((t) => t.slug !== slug).slice(0, 3);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Home Transformations", href: "/home-transformations" }, { label: item.title, href: `/home-transformations/${item.slug}` }])} />
      <DetailHero
        eyebrow={`${item.kind} · ${item.room}`}
        title={item.title}
        tagline={item.excerpt}
        image={item.image}
        alt={item.alt}
        trail={[{ label: "Home Transformations", href: "/home-transformations" }, { label: item.title, href: `/home-transformations/${item.slug}` }]}
        saveItem={{ href: `/home-transformations/${item.slug}`, title: item.title, image: item.image, alt: item.alt, kind: "Transformation plan" }}
      />
      <Container className="py-14">
        <div className="max-w-3xl">
          <aside className="rounded-3xl border border-line bg-sand/50 p-6 text-cocoa">
            <strong className="text-ink">Honest label:</strong> this is a conceptual design plan created by
            Home Decor to show a transformation approach. It is not a documented real project, and the
            photograph is inspiration imagery via Unsplash, not a before or after photo of a real home.
          </aside>
          <h2 className="mt-12 font-display text-3xl text-ink sm:text-4xl">The before: the problem</h2>
          <div className="mt-4 text-lg"><BodyText body={item.before} /></div>
          <h2 className="mt-12 font-display text-3xl text-ink sm:text-4xl">The plan</h2>
          <ol className="mt-7 space-y-4">
            {item.plan.map((step, i) => (
              <li key={i} className="flex gap-5 rounded-3xl border border-line bg-linen p-6">
                <span className="font-display text-4xl leading-none text-sage">{i + 1}</span>
                <p className="leading-[1.8] text-cocoa">{step}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-12 font-display text-3xl text-ink sm:text-4xl">Palette</h2>
          <div className="mt-6"><PaletteRow palette={item.palette} label="Transformation palette" /></div>
          <h2 className="mt-12 font-display text-3xl text-ink sm:text-4xl">Lessons to steal</h2>
          <ul className="mt-6 space-y-3">
            {item.lessons.map((lesson) => (
              <li key={lesson} className="flex gap-3 rounded-2xl border border-line bg-linen px-5 py-4 leading-relaxed text-cocoa">
                <span className="text-brass" aria-hidden="true">✦</span>{lesson}
              </li>
            ))}
          </ul>
        </div>
        <section className="mt-20">
          <SectionHead eyebrow="More plans" title="More transformations" href="/home-transformations" linkLabel="All transformations" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((t) => (
              <GenericCard key={t.slug} href={`/home-transformations/${t.slug}`} image={t.image} alt={t.alt}
                kicker={`${t.kind} · ${t.room}`} title={t.title} excerpt={t.excerpt} />
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
