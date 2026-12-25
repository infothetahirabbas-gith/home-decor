import Link from "next/link";
import { counts } from "@/lib/content";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs, Counter } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About Home Decor", "Home Decor is a premium home decor and interior inspiration platform. Discover, Design, Transform.", "/about");

export default function AboutPage() {
  const stats: [number, string][] = [
    [counts.rooms, "room guides"],
    [counts.styles, "style guides"],
    [counts.articles, "practical guides"],
    [counts.tools, "free tools"],
    [counts.glossary, "glossary terms"],
    [counts.hubs, "topic hubs"],
  ];
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "About" }]} />
      <p className="mt-12 text-[11px] font-bold uppercase tracking-[0.3em] text-clay">About</p>
      <h1 className="mt-4 max-w-4xl font-display text-5xl leading-tight text-ink sm:text-6xl">
        Inspire Your Space. Design Your Style. Make Home Beautiful.
      </h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="space-y-5 text-lg leading-relaxed text-cocoa">
          <p>Home Decor is a home decor, interior inspiration, design education and home improvement platform. We help you discover rooms and styles, design with colour, furniture, layout and free planning tools, and transform your home with DIY projects, renovation guidance and honest buying guides.</p>
          <p>Our editorial rules are simple. No invented prices, ratings, reviews or statistics. Budget tools only split numbers you enter. Conceptual transformation plans are labelled conceptual. Photography is credited to Unsplash. When a feature needs an account, a database or an email provider we do not have yet, the page says so instead of pretending.</p>
          <p>Home Decor is a working title. The final brand name, domain, social profiles and contact inbox will be announced here when they are real, and not before.</p>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-3xl border border-line bg-linen p-6 text-center">
              <p className="font-display text-4xl text-ink"><Counter value={value} /></p>
              <p className="mt-1 text-sm uppercase tracking-wide text-cocoa">{label}</p>
            </div>
          ))}
        </div>
      </div>
      <section className="mt-16">
        <SectionHead eyebrow="Three pillars" title="Discover. Design. Transform." />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["Discover", "Rooms, styles, inspiration, trends and regional ideas from 15 countries.", "/rooms"],
            ["Design", "Colours, furniture, layouts and 17 free planning tools with formulas shown.", "/tools"],
            ["Transform", "DIY projects, renovation guidance and buying guides without invented prices.", "/diy-home-improvement"],
          ].map(([title, copy, href]) => (
            <Link key={title} href={href} className="card-lift rounded-3xl border border-line bg-linen p-8">
              <p className="font-display text-3xl text-ink">{title}</p>
              <p className="mt-3 leading-relaxed text-cocoa">{copy}</p>
              <p className="mt-4 font-bold text-clay">Explore →</p>
            </Link>
          ))}
        </div>
      </section>
      <p className="mt-14 text-center font-display text-2xl text-ink">
        Inspiration for every room. Ideas for every home. Design for every lifestyle.
      </p>
    </Container>
  );
}
