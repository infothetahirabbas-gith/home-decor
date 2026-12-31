import { ContactForm } from "@/components/personal";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact Home Decor", "Questions, corrections and room dilemmas. Our contact inbox status is stated honestly on this page.", "/contact");

export default function ContactPage() {
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "Contact" }]} />
      <div className="mt-10">
        <SectionHead as="h1" eyebrow="Contact" title="Talk to us"
          copy="A correction, a question, a room you are stuck on, or a partnership idea. We read everything once the inbox is live, and the form below is honest about its current status." />
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
        <ContactForm />
        <aside className="space-y-5">
          <div className="rounded-3xl border border-line bg-linen p-6">
            <h2 className="font-display text-xl text-ink">Corrections</h2>
            <p className="mt-2 leading-relaxed text-cocoa">Spotted a wrong measurement, a broken link or a claim that needs a source? Tell us the page and the line. Accuracy corrections go to the front of the queue.</p>
          </div>
          <div className="rounded-3xl border border-line bg-linen p-6">
            <h2 className="font-display text-xl text-ink">What we cannot do yet</h2>
            <p className="mt-2 leading-relaxed text-cocoa">We do not publish a public email address, phone number or postal address until they are real and monitored. Invented contact details help nobody.</p>
          </div>
        </aside>
      </div>
    </Container>
  );
}
