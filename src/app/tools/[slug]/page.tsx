import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { tools, toolBySlug } from "@/lib/content";
import { Container, DetailHero, SectionHead } from "@/components/templates";
import { ToolCard } from "@/components/cards";
import { JsonLd } from "@/components/ui";
import {
  PaintCalculator, FlooringCalculator, TileCalculator, WallpaperCalculator,
  CurtainCalculator, RugCalculator, RoomAreaCalculator, DiningSeatingCalculator,
  BedFitChecker, LightingCalculator, BudgetPlanner, RenovationBudgetCalculator,
  PaletteGenerator,
} from "@/components/tools-calc";
import {
  StyleFinderQuiz, MoodBoardCreator, RoomPlanner2D, ProjectChecklists,
} from "@/components/tools-creative";
import {
  MaintenanceChecklist, RenovationPlanningGuide, ToolComparisonExplorer,
} from "@/components/tools-wing";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

const components: Record<string, React.ComponentType> = {
  "paint-calculator": PaintCalculator,
  "paint-palette-generator": PaletteGenerator,
  "flooring-calculator": FlooringCalculator,
  "tile-calculator": TileCalculator,
  "wallpaper-calculator": WallpaperCalculator,
  "curtain-size-calculator": CurtainCalculator,
  "rug-size-calculator": RugCalculator,
  "room-area-calculator": RoomAreaCalculator,
  "dining-seating-calculator": DiningSeatingCalculator,
  "bed-fit-checker": BedFitChecker,
  "lighting-lumens-calculator": LightingCalculator,
  "room-budget-planner": BudgetPlanner,
  "renovation-budget-calculator": RenovationBudgetCalculator,
  "style-finder-quiz": StyleFinderQuiz,
  "mood-board-creator": MoodBoardCreator,
  "room-planner-2d": RoomPlanner2D,
  "project-planner-checklists": ProjectChecklists,
  "home-maintenance-checklist": MaintenanceChecklist,
  "renovation-planning-guide": RenovationPlanningGuide,
  "tool-comparison-explorer": ToolComparisonExplorer,
};

const guideLinks: Record<string, { label: string; href: string }[]> = {
  "paint-calculator": [{ label: "Paint finishes explained", href: "/blog/paint-finishes-explained" }, { label: "Colour theory for beginners", href: "/blog/colour-theory-for-beginners" }],
  "paint-palette-generator": [{ label: "Colour palettes by room", href: "/blog/colour-palettes-by-room" }, { label: "Colors hub", href: "/colors" }],
  "flooring-calculator": [{ label: "Flooring guide", href: "/blog/flooring-guide" }],
  "tile-calculator": [{ label: "Bathroom design hub", href: "/bathroom-design" }],
  "wallpaper-calculator": [{ label: "Wall decor hub", href: "/wall-decor" }],
  "curtain-size-calculator": [{ label: "Curtains and window treatments", href: "/blog/curtains-and-window-treatments" }],
  "rug-size-calculator": [{ label: "Rug sizing guide", href: "/blog/rug-sizing-guide" }],
  "room-area-calculator": [{ label: "Small-space decor tricks", href: "/blog/small-space-decor-tricks" }],
  "dining-seating-calculator": [{ label: "Dining room guide", href: "/rooms/dining-room" }],
  "bed-fit-checker": [{ label: "Bedroom guide", href: "/rooms/bedroom" }, { label: "Choosing a mattress", href: "/buying-guides/how-to-choose-a-mattress" }],
  "lighting-lumens-calculator": [{ label: "Layered lighting guide", href: "/blog/layered-lighting-guide" }],
  "room-budget-planner": [{ label: "Budget room makeover", href: "/blog/budget-room-makeover" }, { label: "Decor by budget", href: "/home-decor-by-budget" }],
  "renovation-budget-calculator": [{ label: "Home renovation hub", href: "/home-renovation" }, { label: "DIY safety disclaimer", href: "/diy-safety-disclaimer" }],
  "style-finder-quiz": [{ label: "All interior styles", href: "/interior-design-styles" }],
  "mood-board-creator": [{ label: "Home decor ideas", href: "/home-decor" }],
  "room-planner-2d": [{ label: "Furniture arrangement guide", href: "/blog/furniture-arrangement-guide" }],
  "project-planner-checklists": [{ label: "Storage and organisation", href: "/blog/storage-and-organisation" }],
  "home-maintenance-checklist": [{ label: "Home maintenance hub", href: "/home-improvement/home-maintenance" }, { label: "Seasonal maintenance checklist guide", href: "/home-improvement/articles/seasonal-home-maintenance-checklist" }],
  "renovation-planning-guide": [{ label: "Renovation hub", href: "/home-improvement/renovation" }, { label: "How to plan a renovation", href: "/home-improvement/articles/how-to-plan-a-home-renovation" }],
  "tool-comparison-explorer": [{ label: "Tools and equipment hub", href: "/home-improvement/tools-and-equipment" }, { label: "Essential DIY tools guide", href: "/home-improvement/articles/essential-diy-tools-guide" }],
};

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) return {};
  return pageMeta(tool.name, tool.excerpt, `/tools/${tool.slug}`, tool.image);
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  const Component = components[slug];
  if (!tool || !Component) notFound();
  const related = tools.filter((t) => t.group === tool.group && t.slug !== tool.slug).slice(0, 3);
  const guides = guideLinks[slug] ?? [];

  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Tools", href: "/tools" }, { label: tool.name, href: `/tools/${tool.slug}` }])} />
      <DetailHero
        eyebrow={`Free tool · ${tool.group}`}
        title={tool.name}
        tagline={tool.tagline + ". " + tool.excerpt}
        image={tool.image}
        alt={tool.alt}
        trail={[{ label: "Tools", href: "/tools" }, { label: tool.name, href: `/tools/${tool.slug}` }]}
        saveItem={{ href: `/tools/${tool.slug}`, title: tool.name, image: tool.image, alt: tool.alt, kind: "Free tool" }}
      />
      <Container className="py-14">
        <Component />
        {guides.length > 0 && (
          <section className="mt-14 rounded-3xl border border-line bg-linen p-6 sm:p-8">
            <h2 className="font-display text-2xl text-ink">Read the guide behind the tool</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="block rounded-full border border-line bg-cream px-5 py-2.5 font-semibold text-ink hover:border-brass hover:text-clay">
                    {g.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        {related.length > 0 && (
          <section className="mt-16">
            <SectionHead eyebrow="More tools" title={`More ${tool.group.toLowerCase()} tools`} href="/tools" linkLabel="All tools" />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((t) => <ToolCard key={t.slug} tool={t} />)}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}
