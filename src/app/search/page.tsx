import { searchIndex } from "@/lib/content";
import { SearchClient } from "@/components/personal";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Search Home Decor",
  "Search rooms, styles, guides, DIY projects, buying guides, tools, countries and glossary terms across Home Decor.",
  "/search",
  undefined,
  { robots: { index: false, follow: true } }
);

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const index = searchIndex();
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "Search" }]} />
      <div className="mt-10">
        <SectionHead
          eyebrow="Search"
          title="Find your next idea"
          copy={`Autocomplete and filters across ${index.length} real pages: rooms, styles, guides, DIY, buying guides, tools, countries and glossary terms.`}
        />
      </div>
      <div className="mt-10">
        <SearchClient index={index} initialQuery={q ?? ""} />
      </div>
    </Container>
  );
}
