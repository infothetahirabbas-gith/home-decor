import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Cookie Policy", "Home Decor currently uses browser localStorage for your saved items, not advertising cookies. This page explains the difference.", "/cookie-policy");

export default function Page() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="Home Decor currently uses browser localStorage for your saved items, not advertising cookies. This page explains the difference."
      sections={[
    { h: "Local storage we use", body: "Your saved inspiration, mood boards, room plans, checklist progress, profile name and newsletter interest are stored in localStorage so the tools remember your work between visits. This data stays on your device and can be exported or deleted from the dashboard." },
    { h: "Cookies", body: "The site platform may set essential cookies for security and delivery. There are no advertising or cross-site tracking cookies in this phase, and no third-party analytics cookies." },
    { h: "If this changes", body: "If analytics, advertising or affiliate tracking is added later, this policy will list each cookie, its purpose and duration, and consent controls will be provided where required." }
      ]}
    />
  );
}
