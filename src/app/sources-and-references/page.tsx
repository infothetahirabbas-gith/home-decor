import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Sources and References", "The kinds of sources Home Decor relies on, and how to verify claims yourself.", "/sources-and-references");

export default function Page() {
  return (
    <LegalPage
      title="Sources and References"
      intro="The kinds of sources Home Decor relies on, and how to verify claims yourself."
      sections={[
    { h: "Authoritative sources first", body: "For safety and regulation topics we direct readers to local building authorities, licensed trade bodies, manufacturer instructions and national standards organisations in their own country. Codes differ by location, so the authoritative source is always the local one." },
    { h: "Photography", body: "Imagery is via Unsplash under its licence and credited on pages. Photographs are illustrative unless a page explicitly labels a documented real project." },
    { h: "Formulas", body: "Calculator formulas are shown on each tool page with assumptions, and tested in our open QA script in the repository." },
    { h: "No invented citations", body: "We never fabricate studies, expert quotes, credentials or statistics. If a claim cannot be sourced or framed as general guidance, it does not publish." }
      ]}
    />
  );
}
