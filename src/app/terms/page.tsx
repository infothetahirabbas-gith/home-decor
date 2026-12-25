import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Terms of Use", "These terms govern your use of Home Decor. The short version: use the guides and tools for your own home, respect the safety notes, and understand tha", "/terms");

export default function Page() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="These terms govern your use of Home Decor. The short version: use the guides and tools for your own home, respect the safety notes, and understand that decorating guidance is general information, not professional advice for your specific building."
      sections={[
    { h: "General information, not professional advice", body: "Guides, calculators and plans on Home Decor are general information. Measurements, formulas and rules of thumb are starting points that you should verify against your own room, products and local building codes. Structural, electrical, gas and plumbing work should be done or checked by qualified professionals." },
    { h: "Calculators and estimates", body: "Tools show their formulas and assumptions. Results are estimates based on the numbers you enter. Budget tools split totals and rates you provide; they are not price quotes. Real costs vary by country, retailer, material, labour and date." },
    { h: "Content and images", body: "Text and design on Home Decor belong to Home Decor unless stated otherwise. Photography is via Unsplash under its licence. You may link to our pages and quote short extracts with attribution. Do not republish whole guides as your own." },
    { h: "Acceptable use", body: "Do not misuse the site, attempt to break its security, scrape it in a way that degrades service, or present our conceptual transformation plans as documented real projects." },
    { h: "Changes", body: "We may update content and these terms as the platform grows. Material changes will be dated on this page." }
      ]}
    />
  );
}
