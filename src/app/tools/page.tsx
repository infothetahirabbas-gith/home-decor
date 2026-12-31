import { tools, counts } from "@/lib/content";
import { ToolCard } from "@/components/cards";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs, Reveal } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Free Home Decor Tools and Calculators",
  `${counts.tools} free tools: paint, flooring, tile and wallpaper calculators, rug and curtain sizing, lighting lumens, budget planners, style quiz, mood board creator and 2D room planner.`,
  "/tools",
  tools[0].image
);

export default function ToolsPage() {
  const groups = Array.from(new Set(tools.map((t) => t.group)));
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "Tools" }]} />
      <div className="mt-10">
        <SectionHead as="h1"
          eyebrow="Interactive tools"
          title="Plan it before you buy it"
          copy={`${counts.tools} working tools with formulas and assumptions shown. No sign-up, no invented prices: budget tools only split numbers you enter.`}
        />
      </div>
      {groups.map((group) => (
        <section key={group} className="mt-14">
          <h2 className="font-display text-3xl text-ink">{group}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tools.filter((t) => t.group === group).map((tool, i) => (
              <Reveal key={tool.slug} delay={(i % 3) * 80}>
                <ToolCard tool={tool} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </Container>
  );
}
