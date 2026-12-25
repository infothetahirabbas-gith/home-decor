import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter";

const columns: { head: string; links: { label: string; href: string }[] }[] = [
  {
    head: "Explore",
    links: [
      { label: "Rooms", href: "/rooms" },
      { label: "Interior Design Styles", href: "/interior-design-styles" },
      { label: "Home Decor Ideas", href: "/home-decor" },
      { label: "Colors", href: "/colors" },
      { label: "Decor by Country", href: "/home-decor-by-country" },
      { label: "Decor Trends", href: "/decor-trends" },
    ],
  },
  {
    head: "Improve Your Home",
    links: [
      { label: "Home Improvement Wing", href: "/home-improvement" },
      { label: "DIY Home Improvement", href: "/diy-home-improvement" },
      { label: "Home Renovation", href: "/home-renovation" },
      { label: "Home Transformations", href: "/home-transformations" },
      { label: "Home Organization", href: "/home-organization" },
      { label: "Small Spaces", href: "/small-spaces" },
      { label: "Sustainable Homes", href: "/sustainable-homes" },
    ],
  },
  {
    head: "Discover",
    links: [
      { label: "Blog and Guides", href: "/blog" },
      { label: "Buying Guides", href: "/buying-guides" },
      { label: "Design Education", href: "/design-education" },
      { label: "Furniture", href: "/furniture" },
      { label: "Lighting", href: "/lighting" },
      { label: "Glossary", href: "/glossary" },
    ],
  },
  {
    head: "Tools",
    links: [
      { label: "All Free Tools", href: "/tools" },
      { label: "Paint Calculator", href: "/tools/paint-calculator" },
      { label: "Style Finder Quiz", href: "/tools/style-finder-quiz" },
      { label: "Mood Board Creator", href: "/tools/mood-board-creator" },
      { label: "2D Room Planner", href: "/tools/room-planner-2d" },
      { label: "Room Budget Planner", href: "/tools/room-budget-planner" },
    ],
  },
  {
    head: "Company",
    links: [
      { label: "About Home Decor", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Editorial Policy", href: "/editorial-policy" },
      { label: "Account", href: "/account" },
      { label: "Saved Inspiration", href: "/dashboard" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    head: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Fact-Checking Policy", href: "/fact-checking-policy" },
      { label: "Corrections Policy", href: "/corrections-policy" },
      { label: "Sources and References", href: "/sources-and-references" },
      { label: "DIY Safety Disclaimer", href: "/diy-safety-disclaimer" },
    ],
  },
];

export function Footer() {
  return (
    <footer data-home-section="22" data-wing-section="18" className="bg-ink text-cream">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <p className="font-display text-3xl">Home Decor</p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
              Inspire Your Space. Design Your Style. Make Home Beautiful.
            </p>
            <p className="mt-5 max-w-sm leading-relaxed text-cream/75">
              Inspiration for every room. Ideas for every home. Design for every lifestyle.
              Room guides, style guides, DIY projects, buying guides and free tools, written to be useful first.
            </p>
            <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.28em] text-brass">The Sunday Room Letter</p>
            <div className="mt-4 max-w-md">
              <NewsletterForm compact />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-2">
            {columns.map((col) => (
              <nav key={col.head} aria-label={col.head}>
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brass">{col.head}</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link className="text-cream/75 hover:text-brass" href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-cream/15 pt-8 text-sm text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Home Decor. Photography via Unsplash.</p>
          <p>Discover · Design · Transform</p>
        </div>
      </div>
    </footer>
  );
}
