import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("DIY Safety Disclaimer", "DIY projects on Home Decor are general guidance for typical homes. Your building, materials and local rules may differ, and safety always outranks fin", "/diy-safety-disclaimer");

export default function Page() {
  return (
    <LegalPage
      title="DIY Safety Disclaimer"
      intro="DIY projects on Home Decor are general guidance for typical homes. Your building, materials and local rules may differ, and safety always outranks finishing a project."
      sections={[
    { h: "Never beginner-safe by default", body: "Electrical, structural, gas, plumbing and chemical work is never presented as universally beginner-safe on this site. Where a project touches those areas, the page says so and directs you to a qualified professional and your local building codes." },
    { h: "Before you start", body: "Check for hidden pipes and cables before drilling. Older homes may contain lead paint or asbestos materials; test before sanding or demolition. Ventilate when painting or using adhesives, wear eye and dust protection, and keep ladders on level ground with three points of contact." },
    { h: "Tools and materials", body: "Follow manufacturer instructions for every product and tool. If a step feels beyond your skill, stop and get help. No project on this site is worth an injury or a damaged home." },
    { h: "Liability", body: "You undertake DIY work at your own risk. Home Decor is not liable for damage or injury arising from projects attempted from general guidance." }
      ]}
    />
  );
}
