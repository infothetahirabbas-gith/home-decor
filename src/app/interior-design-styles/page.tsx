import { styles, counts } from "@/lib/content";
import { StyleCard } from "@/components/cards";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs, Reveal } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Interior Design Styles Guide",
  `${counts.styles} interior design styles explained: Scandinavian, Japandi, modern, bohemian, industrial, coastal, luxury and more, with palettes, materials, furniture and mistakes to avoid.`,
  "/interior-design-styles",
  styles[0].image
);

export default function StylesPage() {
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "Interior Design Styles" }]} />
      <div className="mt-10">
        <SectionHead as="h1"
          eyebrow="Explore by style"
          title="Find the style that feels like you"
          copy={`${counts.styles} style guides with origins, colour palettes, materials, furniture, lighting, room applications and honest budget adaptations.`}
          href="/tools/style-finder-quiz"
          linkLabel="Take the style quiz"
        />
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {styles.map((style, i) => (
          <Reveal key={style.slug} delay={(i % 3) * 80}>
            <StyleCard style={style} tall={i % 5 === 0} />
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
