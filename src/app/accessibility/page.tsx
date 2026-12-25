import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Accessibility Statement", "Home Decor targets WCAG 2.2 AA. Accessibility comes before animation, and this statement records what we do and what we are still improving.", "/accessibility");

export default function Page() {
  return (
    <LegalPage
      title="Accessibility Statement"
      intro="Home Decor targets WCAG 2.2 AA. Accessibility comes before animation, and this statement records what we do and what we are still improving."
      sections={[
    { h: "What we build in", body: "Semantic HTML with one H1 per page, skip-to-content link, keyboard-accessible navigation with Escape to close menus and search, visible focus states, labelled form inputs, alt text on images, colour contrast checked against our palette, and reduced-motion support that disables marquee and reveal animations." },
    { h: "Known limits", body: "The 2D room planner is pointer-first; full keyboard dragging is on the roadmap, and every planner action also has button alternatives where practical. Some third-party image content may not have perfect descriptions. Performance and accessibility are measured targets, and we label them unmeasured until field data exists." },
    { h: "Feedback", body: "If any page is hard to use with your assistive technology, tell us through the contact page with the page address and what happened. Accessibility fixes are treated as defects, not enhancements." }
      ]}
    />
  );
}
