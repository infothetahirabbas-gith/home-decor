import { AccountClient } from "@/components/personal";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Your Account",
  "Your Home Decor profile and saved inspiration. Local-first today, real sign-in on the roadmap, never faked.",
  "/account",
  undefined,
  { robots: { index: false, follow: false } }
);

export default function AccountPage() {
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "Account" }]} />
      <div className="mt-10">
        <SectionHead
          eyebrow="Account"
          title="Your home, your data"
          copy="Home Decor is local-first in this phase: your profile, boards, plans and saved inspiration live in your browser until real accounts are connected properly."
        />
      </div>
      <div className="mt-10">
        <AccountClient />
      </div>
    </Container>
  );
}
