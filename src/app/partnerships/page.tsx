import Link from "next/link";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Partnerships",
  "Work with Home Decor: editorial collaboration, product research and sponsorship rules, stated plainly.",
  "/partnerships"
);

export default function PartnershipsPage() {
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "Partnerships" }]} />
      <div className="mt-10">
        <SectionHead as="h1"
          eyebrow="Partnerships"
          title="Work with Home Decor"
          copy="We are building a premium decor platform with strict honesty rules. Partnerships that respect those rules are welcome; anything that needs invented prices, ratings or reviews is not."
        />
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          ["Editorial collaboration", "Designers, makers and regional experts who can contribute verifiable knowledge, documented projects or photography with clear licensing."],
          ["Product research", "Brands willing to provide real specifications, dimensions, materials and care information for criteria-based buying guides. No paid rankings, ever."],
          ["Sponsorship", "Clearly labelled sponsored content that meets the same accuracy bar as editorial. Disclosure sits at the top of the page, not in fine print."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-3xl border border-line bg-linen p-8">
            <h2 className="font-display text-2xl text-ink">{title}</h2>
            <p className="mt-3 leading-relaxed text-cocoa">{copy}</p>
          </article>
        ))}
      </div>
      <div className="mt-12 max-w-3xl space-y-5 text-lg leading-relaxed text-cocoa">
        <p>
          No partnership programme, media kit or rate card is published yet, and we will not invent audience
          statistics to sell one. When partnerships open formally, this page will carry the real details.
        </p>
        <p>
          In the meantime, introduce yourself through the{" "}
          <Link href="/contact" className="font-bold text-clay hover:underline">contact page</Link>{" "}
          and read our{" "}
          <Link href="/editorial-policy" className="font-bold text-clay hover:underline">editorial policy</Link>{" "}
          and{" "}
          <Link href="/affiliate-disclosure" className="font-bold text-clay hover:underline">affiliate disclosure</Link>{" "}
          first. They are the terms any partnership runs under.
        </p>
      </div>
    </Container>
  );
}
