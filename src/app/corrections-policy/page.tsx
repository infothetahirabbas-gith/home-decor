import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Corrections Policy", "When we get something wrong, we fix it visibly and quickly. This page explains how.", "/corrections-policy");

export default function Page() {
  return (
    <LegalPage
      title="Corrections Policy"
      intro="When we get something wrong, we fix it visibly and quickly. This page explains how."
      sections={[
    { h: "Reporting an error", body: "Use the contact page with the page address and the exact claim. Safety-related errors go to the front of the queue." },
    { h: "How corrections appear", body: "Confirmed errors are corrected in the text and the page updated date changes. Material corrections that change advice include a short note on the page explaining what changed." },
    { h: "What we do not do", body: "We do not silently rewrite history, delete criticism, or present conceptual plans as real projects after the fact. Illustrative content stays labelled illustrative." }
      ]}
    />
  );
}
