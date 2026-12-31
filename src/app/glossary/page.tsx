import { glossary, counts } from "@/lib/content";
import { GlossaryClient } from "@/components/personal";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { heroImage } from "@/lib/site";

export const metadata = pageMeta(
  "Home Decor Glossary",
  `${counts.glossary} decorating terms in plain English: from ambient lighting and boucle to wainscoting and zoning.`,
  "/glossary"
);

export default function GlossaryPage() {
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "Glossary" }]} />
      <div className="mt-10">
        <SectionHead as="h1"
          eyebrow="Design education"
          title="The decor glossary"
          copy={`${counts.glossary} terms explained in plain English, each with its own page. Filter by word or browse by letter.`}
        />
      </div>
      <figure className="mt-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={heroImage.src} alt={heroImage.alt} width={1600} height={1000} loading="lazy" className="w-full rounded-3xl object-cover" />
      </figure>
      <div className="mt-10">
        <GlossaryClient terms={glossary} />
      </div>
    </Container>
  );
}
