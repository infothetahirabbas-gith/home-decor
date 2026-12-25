import Link from "next/link";
import {
  wingCategories, wingArticles, diyProjects, transformations, tools, counts,
} from "@/lib/content";
import { GenericCard } from "@/components/cards";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs, Counter, Reveal } from "@/components/ui";
import { AdContainer, WingSubNav } from "@/components/wing";
import { NewsletterForm } from "@/components/newsletter";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Home Improvement: Renovation, DIY, Maintenance and Repairs",
  "Make Your Home Better, One Project at a Time. Practical home improvement advice, DIY projects, renovation guides and expert insights for a safer, smarter, more beautiful home.",
  "/home-improvement",
  wingCategories[0].image
);

const cat = (slug: string) => wingCategories.find((c) => c.slug === slug)!;
const art = (slug: string) => wingArticles.find((a) => a.slug === slug)!;

function CategoryBand({ slugs, eyebrow, title, copy }: { slugs: string[]; eyebrow: string; title: string; copy: string }) {
  return (
    <>
      <SectionHead eyebrow={eyebrow} title={title} copy={copy} />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {slugs.map((slug, i) => {
          const c = cat(slug);
          return (
            <Reveal key={slug} delay={i * 80}>
              <GenericCard href={`/home-improvement/${c.slug}`} image={c.image} alt={c.alt}
                kicker="Category" title={c.name} excerpt={c.tagline} />
            </Reveal>
          );
        })}
      </div>
    </>
  );
}

export default function HomeImprovementPage() {
  const featured = art("how-to-plan-a-home-renovation");
  const supporting = [art("seasonal-home-maintenance-checklist"), art("energy-efficient-home-upgrades")];
  const latest = wingArticles.slice(0, 6);
  const editors = [art("hiring-a-contractor-checklist"), art("home-safety-checklist"), art("essential-diy-tools-guide")];
  const transformation = transformations[0];

  return (
    <>
      {/* 1 Header: wing sub-navigation */}
      <div data-wing-section="1"><WingSubNav /></div>

      {/* 2 Hero */}
      <section data-wing-section="2" className="relative overflow-hidden bg-forest text-cream">
        <img src={wingCategories[0].image} alt={wingCategories[0].alt} className="kenburns absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/60 to-transparent" aria-hidden="true" />
        <Container className="relative py-20 sm:py-28">
          <Breadcrumbs trail={[{ label: "Home Improvement" }]} />
          <p className="mt-12 text-[11px] font-bold uppercase tracking-[0.32em] text-sage-light">Home Improvement wing</p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] sm:text-7xl">
            Make Your Home Better, One Project at a Time.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-cream/90">
            Practical home improvement advice, DIY projects, renovation guides, and expert insights to help
            you create a safer, smarter, and more beautiful home.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="#categories" className="rounded-full bg-cream px-8 py-4 font-bold text-forest hover:bg-sand">Explore Home Improvement</Link>
            <Link href="/diy-home-improvement" className="rounded-full border border-cream/50 px-8 py-4 font-bold text-cream hover:border-sage-light">Discover DIY Projects</Link>
          </div>
          <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              [counts.wingCategories, "categories"],
              [counts.wingSubcategories, "topic guides"],
              [counts.wingArticles + counts.diy + counts.buying, "improvement articles"],
              [counts.tools, "free tools"],
            ].map(([value, label]) => (
              <div key={label as string}>
                <dd className="font-display text-4xl"><Counter value={value as number} /></dd>
                <dt className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-cream/65">{label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 3 Featured stories */}
      <section data-wing-section="3" className="py-20">
        <Container>
          <SectionHead eyebrow="Featured stories" title="Start with the projects that matter most" />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Link href={`/home-improvement/articles/${featured.slug}`} className="img-zoom group relative block overflow-hidden rounded-3xl">
              <img src={featured.image} alt={featured.alt} loading="lazy" className="h-full min-h-[400px] w-full object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 p-8 text-cream">
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-sage-light">{featured.category} · Featured</span>
                <span className="mt-3 block font-display text-4xl leading-tight">{featured.title}</span>
                <span className="mt-3 block max-w-xl leading-relaxed text-cream/85">{featured.excerpt}</span>
              </span>
            </Link>
            <div className="grid gap-6">
              {supporting.map((a) => (
                <GenericCard key={a.slug} href={`/home-improvement/articles/${a.slug}`} image={a.image} alt={a.alt}
                  kicker={a.category} title={a.title} excerpt={a.excerpt} />
              ))}
            </div>
          </div>
          <div className="mt-8"><AdContainer slot="header" /></div>
        </Container>
      </section>

      {/* 4 Explore categories */}
      <section data-wing-section="4" id="categories" className="scroll-mt-40 bg-sand/50 py-20">
        <Container>
          <SectionHead eyebrow="Explore categories" title="20 categories, 160 topic guides"
            copy="Every category opens into eight focused topic guides with checklists, safety notes and FAQs." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {wingCategories.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 4) * 70}>
                <Link href={`/home-improvement/${c.slug}`} className="card-lift group block overflow-hidden rounded-3xl border border-line bg-linen">
                  <span className="img-zoom block aspect-[16/9] overflow-hidden">
                    <img src={c.image} alt={c.alt} loading="lazy" className="h-full w-full object-cover" />
                  </span>
                  <span className="block p-5">
                    <span className="block font-display text-xl leading-snug text-ink group-hover:text-clay">{c.name}</span>
                    <span className="mt-1.5 line-clamp-2 block text-sm leading-relaxed text-cocoa">{c.tagline}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 5 Renovation */}
      <section data-wing-section="5" className="py-20">
        <Container>
          <CategoryBand slugs={["renovation", "costs-and-planning", "interior-improvement", "exterior-improvement"]}
            eyebrow="Renovation" title="Renovate with a plan, not a panic"
            copy="Planning, budgets, contractors, permits and sequencing, with indicative calculators that never pretend to be quotes." />
        </Container>
      </section>

      {/* 6 DIY */}
      <section data-wing-section="6" className="bg-sand/50 py-20">
        <Container>
          <SectionHead eyebrow="DIY projects" title="Weekend wins and honest difficulty ratings"
            copy="Step-by-step projects with materials, tools, safety and troubleshooting."
            href="/diy-home-improvement" linkLabel="All DIY projects" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {diyProjects.slice(0, 3).map((d, i) => (
              <Reveal key={d.slug} delay={i * 80}>
                <GenericCard href={`/diy-home-improvement/${d.slug}`} image={d.image} alt={d.alt}
                  kicker={`${d.difficulty} · ${d.time}`} title={d.title} excerpt={d.excerpt} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 7 Interior */}
      <section data-wing-section="7" className="py-20">
        <Container>
          <CategoryBand slugs={["interior-improvement", "flooring", "painting-and-wall-treatments", "organization-and-storage"]}
            eyebrow="Interior improvement" title="Inside, improved properly"
            copy="Walls, floors, paint and storage upgrades that change how rooms work every day." />
        </Container>
      </section>

      {/* 8 Exterior and outdoor */}
      <section data-wing-section="8" className="bg-sand/50 py-20">
        <Container>
          <CategoryBand slugs={["exterior-improvement", "landscaping-and-outdoor-living", "roofing-and-gutters", "windows-and-doors"]}
            eyebrow="Exterior and outdoor" title="The shell, the roof, the garden"
            copy="Weatherproofing, roofing, windows, doors and outdoor living, with height and structural safety stated plainly." />
        </Container>
      </section>

      {/* 9 Maintenance */}
      <section data-wing-section="9" className="bg-forest py-20 text-cream">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage-light">Home maintenance</p>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Small checks prevent big repairs</h2>
              <p className="mt-5 text-lg leading-relaxed text-cream/88">
                Monthly and seasonal maintenance, repairs triage, and knowing exactly when a job belongs to a
                licensed professional.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/tools/home-maintenance-checklist" className="rounded-full bg-cream px-7 py-3.5 font-bold text-forest hover:bg-sand">Open the maintenance checklist</Link>
                <Link href="/home-improvement/home-repairs" className="rounded-full border border-cream/40 px-7 py-3.5 font-bold hover:border-sage-light">Repairs hub</Link>
              </div>
            </div>
            <ul className="space-y-3">
              {[
                ["Seasonal maintenance checklist", "/home-improvement/articles/seasonal-home-maintenance-checklist"],
                ["Monthly maintenance tasks", "/home-improvement/articles/monthly-home-maintenance-tasks"],
                ["Damp and mould guide", "/home-improvement/articles/damp-and-mould-guide"],
                ["Home maintenance category", "/home-improvement/home-maintenance"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="flex items-center justify-between rounded-2xl border border-cream/15 bg-cream/5 px-6 py-5 font-semibold hover:border-sage-light">
                    {label}<span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 10 Kitchen and bathroom */}
      <section data-wing-section="10" className="py-20">
        <Container>
          <CategoryBand slugs={["kitchen-improvement", "bathroom-improvement", "smart-home", "home-safety-and-accessibility"]}
            eyebrow="Kitchen and bathroom" title="The two rooms that sell the home"
            copy="Remodeling, storage, ventilation, accessibility and smart upgrades for wet rooms." />
        </Container>
      </section>

      {/* 11 Tools and materials */}
      <section data-wing-section="11" className="bg-sand/50 py-20">
        <Container>
          <SectionHead eyebrow="Tools and materials" title="Right tool, right material, right order"
            copy="Compare tool types by job, limits and safety. No brands, ratings or invented testing."
            href="/tools/tool-comparison-explorer" linkLabel="Tool comparison explorer" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tools.filter((t) => ["tool-comparison-explorer", "paint-calculator", "flooring-calculator", "renovation-planning-guide"].includes(t.slug)).map((tool, i) => (
              <Reveal key={tool.slug} delay={i * 80}>
                <GenericCard href={`/tools/${tool.slug}`} image={tool.image} alt={tool.alt}
                  kicker={tool.group} title={tool.name} excerpt={tool.excerpt} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 12 Energy-efficient homes */}
      <section data-wing-section="12" className="py-20">
        <Container>
          <CategoryBand slugs={["energy-efficiency", "windows-and-doors", "roofing-and-gutters", "smart-home"]}
            eyebrow="Energy-efficient homes" title="Comfort first, bills second, claims honest"
            copy="Insulation, draught-proofing, heating and renewables in the right order, without invented savings statistics." />
        </Container>
      </section>

      {/* 13 Cost and planning */}
      <section data-wing-section="13" className="bg-sand/50 py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHead eyebrow="Cost and planning" title="Budgets you can defend"
                copy="Indicative calculators, quote comparison and contingency planning. Prices vary by country, retailer, material, labour and date, and our tools say so." />
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/tools/renovation-budget-calculator" className="rounded-full bg-clay px-7 py-3.5 font-bold text-cream hover:bg-clay-deep">Renovation budget calculator</Link>
                <Link href="/home-improvement/costs-and-planning" className="rounded-full border border-line bg-linen px-7 py-3.5 font-bold text-ink hover:border-brass">Costs and planning hub</Link>
              </div>
            </div>
            <GenericCard href={`/home-improvement/articles/${art("renovation-budget-guide").slug}`}
              image={art("renovation-budget-guide").image} alt={art("renovation-budget-guide").alt}
              kicker="Renovation" title={art("renovation-budget-guide").title} excerpt={art("renovation-budget-guide").excerpt} />
          </div>
        </Container>
      </section>

      {/* 14 Before and after */}
      <section data-wing-section="14" className="py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="img-zoom overflow-hidden rounded-[2rem]">
                <img src={transformation.image} alt={transformation.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </div>
              <p className="mt-3 text-sm text-cocoa/70">Illustrative plan, labelled as such. Photography via Unsplash.</p>
            </Reveal>
            <div>
              <SectionHead eyebrow="Before and after" title={transformation.title} copy={transformation.before} />
              <Link href={`/home-transformations/${transformation.slug}`} className="mt-8 inline-block rounded-full bg-forest px-7 py-3.5 font-bold text-cream hover:bg-clay">
                See the illustrative plan
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 15 Latest articles with filters */}
      <section data-wing-section="15" className="bg-sand/50 py-20">
        <Container>
          <SectionHead eyebrow="Latest articles" title="Fresh improvement guides"
            copy="Filter by category on the guides index, or start with the newest below."
            href="/home-improvement/articles" linkLabel="All improvement guides" />
          <div className="mt-8 flex flex-wrap gap-2.5">
            {Array.from(new Set(wingArticles.map((a) => a.category))).map((c) => (
              <Link key={c} href={`/home-improvement/articles#cat-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className="rounded-full border border-line bg-linen px-5 py-2.5 text-sm font-semibold text-ink hover:border-brass hover:text-clay">
                {c}
              </Link>
            ))}
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 80}>
                <GenericCard href={`/home-improvement/articles/${a.slug}`} image={a.image} alt={a.alt}
                  kicker={`${a.category} · ${a.readMinutes} min read`} title={a.title} excerpt={a.excerpt} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 16 Editor picks */}
      <section data-wing-section="16" className="py-20">
        <Container>
          <SectionHead eyebrow="Editor picks" title="The guides we send friends first" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {editors.map((a, i) => (
              <Reveal key={a.slug} delay={i * 80}>
                <GenericCard href={`/home-improvement/articles/${a.slug}`} image={a.image} alt={a.alt}
                  kicker={`${a.category} · Editor's pick`} title={a.title} excerpt={a.excerpt} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8"><AdContainer slot="in-content" /></div>
        </Container>
      </section>

      {/* 17 Newsletter */}
      <section data-wing-section="17" className="bg-forest py-20 text-cream">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage-light">Newsletter</p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Make Every Home Project a Better One.</h2>
            <p className="mt-5 text-lg leading-relaxed text-cream/88">
              One practical project, one maintenance reminder and one planning tip. Register interest now;
              delivery starts when our email provider is connected.
            </p>
            <div className="mt-8 text-left"><NewsletterForm /></div>
          </div>
        </Container>
      </section>
      {/* 18 Footer renders from the root layout */}
    </>
  );
}
