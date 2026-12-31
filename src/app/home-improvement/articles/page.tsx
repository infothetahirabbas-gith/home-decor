import Link from "next/link";
import { wingArticles, diyProjects, buyingGuides, counts } from "@/lib/content";
import { GenericCard } from "@/components/cards";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs, Reveal } from "@/components/ui";
import { WingSubNav } from "@/components/wing";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Home Improvement Guides and Articles",
  `${counts.wingArticles} improvement guides plus DIY projects and buying guides: renovation, maintenance, repairs, energy, safety and planning.`,
  "/home-improvement/articles",
  wingArticles[0].image
);

export default function WingArticlesPage() {
  const categories = Array.from(new Set(wingArticles.map((a) => a.category)));
  const libraryTotal = wingArticles.length + diyProjects.length + buyingGuides.length;
  return (
    <>
      <WingSubNav />
      <Container className="py-14">
        <Breadcrumbs trail={[{ label: "Home Improvement", href: "/home-improvement" }, { label: "Guides" }]} />
        <div className="mt-10">
          <SectionHead as="h1"
            eyebrow="Improvement guides"
            title="Guides that respect your home and your wallet"
            copy={`${libraryTotal} articles in the wing library: ${wingArticles.length} improvement guides, ${diyProjects.length} DIY tutorials and ${buyingGuides.length} buying guides. Safety notes, materials, tools and region labels where codes and costs vary.`}
          />
        </div>
        <p className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <a key={c} href={`#cat-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
              className="rounded-full border border-line bg-linen px-4 py-2 text-sm font-semibold text-ink hover:border-brass hover:text-clay">
              {c}
            </a>
          ))}
          <Link href="/diy-home-improvement" className="rounded-full border border-line bg-linen px-4 py-2 text-sm font-semibold text-ink hover:border-brass hover:text-clay">DIY tutorials</Link>
          <Link href="/buying-guides" className="rounded-full border border-line bg-linen px-4 py-2 text-sm font-semibold text-ink hover:border-brass hover:text-clay">Buying guides</Link>
        </p>
        {categories.map((category) => (
          <section key={category} id={`cat-${category.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="mt-14 scroll-mt-44">
            <h2 className="font-display text-3xl text-ink">{category}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {wingArticles.filter((a) => a.category === category).map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 80}>
                  <GenericCard href={`/home-improvement/articles/${a.slug}`} image={a.image} alt={a.alt}
                    kicker={`${a.category} · ${a.readMinutes} min read`} title={a.title} excerpt={a.excerpt} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  );
}
