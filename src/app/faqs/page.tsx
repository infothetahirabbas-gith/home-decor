import { hubFaqs, counts } from "@/lib/content";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs, FaqList, JsonLd } from "@/components/ui";
import { faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Home Decor FAQs",
  `${counts.faqs} straight answers on colour, lighting, layout, budget, renting and small spaces.`,
  "/faqs"
);

export default function FaqsPage() {
  const topics = Array.from(new Set(hubFaqs.map((f) => f.topic)));
  return (
    <Container className="py-14">
      <JsonLd data={faqLd(hubFaqs)} />
      <Breadcrumbs trail={[{ label: "FAQs" }]} />
      <div className="mt-10">
        <SectionHead as="h1"
          eyebrow="Questions, answered"
          title="Decor FAQs"
          copy="The questions we hear most, answered plainly. For depth, every answer has a full guide behind it in the blog."
        />
      </div>
      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        {topics.map((topic) => (
          <section key={topic}>
            <h2 className="font-display text-3xl text-ink">{topic}</h2>
            <div className="mt-5">
              <FaqList faqs={hubFaqs.filter((f) => f.topic === topic)} />
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
