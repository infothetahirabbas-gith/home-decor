import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Disclaimer", "General disclaimer for Home Decor content, tools and imagery.", "/disclaimer");

export default function Page() {
  return (
    <LegalPage
      title="Disclaimer"
      intro="General disclaimer for Home Decor content, tools and imagery."
      sections={[
    { h: "Information only", body: "Content on Home Decor is general information about decorating and home improvement. It is not professional design, engineering, electrical, plumbing or legal advice for your specific property." },
    { h: "Estimates", body: "Calculator results depend on your inputs and stated assumptions. Verify measurements and product specifications before ordering materials or starting work." },
    { h: "Imagery", body: "Photography via Unsplash is illustrative. Rooms shown are not Home Decor projects unless a page explicitly labels them documented and real. Conceptual transformation plans are labelled conceptual." },
    { h: "External links", body: "We are not responsible for the content, prices or availability on external websites we link to." }
      ]}
    />
  );
}
