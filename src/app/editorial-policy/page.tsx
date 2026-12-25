import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Editorial Policy", "How Home Decor writes, checks and labels content. These rules exist so you can trust what you read and see exactly where the limits are.", "/editorial-policy");

export default function Page() {
  return (
    <LegalPage
      title="Editorial Policy"
      intro="How Home Decor writes, checks and labels content. These rules exist so you can trust what you read and see exactly where the limits are."
      sections={[
    { h: "No invented facts", body: "We never fabricate prices, ratings, reviews, testimonials, statistics, retailer relationships or product specifications. Where a number is a rule of thumb, it is presented as guidance. Where a budget figure appears, it is a total or rate the reader entered, split by a stated formula." },
    { h: "Buying guide methodology", body: "Buying guides are criteria-based: sizing, materials, durability, maintenance and fit. They are not laboratory tests and we do not claim to have tested products we have not. Every guide states its methodology and an honest price note with country and date context." },
    { h: "Transformations and trends", body: "Conceptual transformation plans are labelled conceptual on the page. Documented real projects, when added, will be labelled real with dates and sources. Trend content distinguishes observed patterns from predictions and carries its publication date." },
    { h: "Regional accuracy", body: "Country guides keep climate, materials, currency and living patterns separate per region and never present one country's standards as universal. Cultural content is general and respectful, framed as common patterns rather than stereotypes." },
    { h: "Corrections", body: "Errors are corrected visibly with the page updated date changed. Readers can report corrections through the contact page." },
    { h: "Authors", body: "Content is published under the Home Decor Editorial Team byline until named authors with verifiable credentials join. We do not invent author biographies or credentials." }
      ]}
    />
  );
}
