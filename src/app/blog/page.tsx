import { articles, counts } from "@/lib/content";
import { ArticleCard } from "@/components/cards";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs, Reveal } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Home Decor Guides and Articles",
  `${counts.articles} practical decorating guides: colour theory, layered lighting, rug sizing, layout, storage, budget makeovers, rental-friendly decor and more.`,
  "/blog",
  articles[0].image
);

export default function BlogPage() {
  const categories = Array.from(new Set(articles.map((a) => a.category)));
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "Blog" }]} />
      <div className="mt-10">
        <SectionHead as="h1"
          eyebrow="Ideas and guides"
          title="Practical guides, no fluff"
          copy="Colour, lighting, layout, textiles, storage and budget strategy. Every guide ends with a checklist and straight answers to common questions."
        />
      </div>
      <p className="mt-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <a key={c} href={`#cat-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
            className="rounded-full border border-line bg-linen px-4 py-2 text-sm font-semibold text-ink hover:border-brass hover:text-clay">
            {c}
          </a>
        ))}
      </p>
      {categories.map((category) => (
        <section key={category} id={`cat-${category.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="mt-14 scroll-mt-36">
          <h2 className="font-display text-3xl text-ink">{category}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.filter((a) => a.category === category).map((article, i) => (
              <Reveal key={article.slug} delay={(i % 3) * 80}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </Container>
  );
}
