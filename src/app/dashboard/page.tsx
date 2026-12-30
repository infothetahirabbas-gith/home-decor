import { DashboardClient } from "@/components/personal";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "My Dashboard and Saved Inspiration",
  "Your saved inspiration, mood boards, room plans and checklist progress, stored privately in your browser.",
  "/dashboard",
  undefined,
  { robots: { index: false, follow: false } }
);

export default function DashboardPage() {
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "Dashboard" }]} />
      <div className="mt-10">
        <SectionHead
          eyebrow="Dashboard"
          title="Saved inspiration and projects"
          copy="Everything you have saved, planned and ticked off, in one place. Stored only in this browser in this phase."
        />
      </div>
      <div className="mt-10">
        <DashboardClient />
      </div>
    </Container>
  );
}
