import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Fact-Checking Policy", "How Home Decor checks facts before and after publication, especially where safety, regulations and money are involved.", "/fact-checking-policy");

export default function Page() {
  return (
    <LegalPage
      title="Fact-Checking Policy"
      intro="How Home Decor checks facts before and after publication, especially where safety, regulations and money are involved."
      sections={[
    { h: "What gets checked", body: "Measurements, formulas, safety statements, regulation and permit claims, material properties and any statement that could cost a reader money or cause harm if wrong. Calculator formulas are tested against known cases in our QA suite before release." },
    { h: "Regulations and codes", body: "Building codes, electrical and plumbing standards, permit rules and licensing requirements differ by country, state and municipality. We frame regulation content as check your local authority and licensed professionals, and we do not invent specific law. Where a claim needs an authoritative source, the page links the type of source to consult." },
    { h: "Prices and statistics", body: "We do not publish invented prices, savings statistics, ratings or test results. Budget tools split numbers the reader enters and are labelled indicative, never contractor quotes." },
    { h: "After publication", body: "Pages carry published and updated dates. Reader correction reports are reviewed against primary sources where possible, and confirmed errors are corrected visibly under our corrections policy." }
      ]}
    />
  );
}
