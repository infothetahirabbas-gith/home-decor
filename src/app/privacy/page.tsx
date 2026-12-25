import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy Policy", "Home Decor is local-first. In this phase your saved inspiration, mood boards, room plans, checklists and profile name are stored only in your own brow", "/privacy");

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Home Decor is local-first. In this phase your saved inspiration, mood boards, room plans, checklists and profile name are stored only in your own browser, and this policy explains exactly what that means."
      sections={[
    { h: "What we store, and where", body: "Saved pages, mood boards, 2D room plans, checklist progress, your optional display name, newsletter interest and contact drafts are stored in your browser localStorage on your device. They are not uploaded to a Home Decor server, because no account database is connected yet. Clearing your browser data deletes them, and the dashboard offers one-click export and deletion." },
    { h: "What we do not collect", body: "We do not ask for passwords anywhere on this site. We do not sell personal data. Private mood boards are never exposed publicly or sent to advertising analytics. There is no advertising network, affiliate tracking or third-party analytics script running on this site in this phase." },
    { h: "Photography and external services", body: "Images are served from Unsplash image URLs, which means your browser requests those images from Unsplash servers under their privacy terms. Fonts are served through the site build. Links to other websites are governed by those sites' own policies." },
    { h: "When accounts launch", body: "Real sign-in, cloud sync and newsletter delivery need an authentication provider, a database and an email provider. Before any of that goes live, this policy will be updated with the providers named, the data each holds, retention periods, and your export and deletion rights." },
    { h: "Your choices", body: "You can export all local data as JSON or delete it entirely from the dashboard at any time. Because the data lives in your browser, those controls take effect immediately and completely." }
      ]}
    />
  );
}
