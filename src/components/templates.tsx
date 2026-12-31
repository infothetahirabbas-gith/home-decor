import Link from "next/link";
import type { ReactNode } from "react";
import type { Article, Hub } from "@/data/types";
import type { Guide } from "@/lib/content";
import { ArticleCard, GenericCard, RoomCard, StyleCard } from "@/components/cards";
import { Breadcrumbs, BodyText, ChecklistBox, Eyebrow, FaqList, JsonLd, PaletteRow, Reveal } from "@/components/ui";
import { SaveButton, ShareButton } from "@/components/personal";
import { breadcrumbLd, faqLd } from "@/lib/seo";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHead({ eyebrow, title, copy, href, linkLabel, as = "h2" }: {
  eyebrow: string; title: string; copy?: string; href?: string; linkLabel?: string; as?: "h1" | "h2";
}) {
  const Heading = as;
  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">{title}</Heading>
          {copy && <p className="mt-4 text-lg leading-relaxed text-cocoa">{copy}</p>}
        </div>
        {href && (
          <Link href={href} className="rounded-full border border-line bg-linen px-6 py-3 font-bold text-ink hover:border-brass hover:text-clay">
            {linkLabel ?? "View all"} →
          </Link>
        )}
      </div>
    </Reveal>
  );
}

export function DetailHero({ eyebrow, title, tagline, image, alt, trail, saveItem }: {
  eyebrow: string; title: string; tagline: string; image: string; alt: string;
  trail: { label: string; href: string }[];
  saveItem: { href: string; title: string; image: string; alt: string; kind: string };
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <img src={image} alt={alt} fetchPriority="high" width={1600} height={900} className="kenburns absolute inset-0 h-full w-full object-cover opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" aria-hidden="true" />
      <Container className="relative pb-16 pt-10 sm:pb-24">
        <div className="[&_a]:text-cream/80 [&_span]:text-cream">
          <Breadcrumbs trail={trail.map((t) => ({ label: t.label, href: t.href }))} />
        </div>
        <p className="mt-14 text-[11px] font-bold uppercase tracking-[0.3em] text-brass">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-cream/85">{tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <SaveButton item={saveItem} />
          <ShareButton title={title} />
        </div>
        <p className="mt-6 text-xs text-cream/60">Photography via Unsplash. {alt}.</p>
      </Container>
    </section>
  );
}

export function GuideDetail({ guide, kind, related, relatedArticles }: {
  guide: Guide; kind: "room" | "style"; related: Guide[]; relatedArticles: Article[];
}) {
  const base = kind === "room" ? "/rooms" : "/interior-design-styles";
  const hubLabel = kind === "room" ? "Rooms" : "Interior Design Styles";
  const title = kind === "room" ? `${guide.name} Decor Guide` : `${guide.name} Interior Style`;
  const toc = [
    ...(guide.overview ? [{ id: "overview", label: "Overview" }] : []),
    ...(guide.sections ?? []).map((s, i) => ({ id: `section-${i}`, label: s.h })),
    ...(guide.keyElements ? [{ id: "key-elements", label: kind === "style" ? "Colours, materials and furniture" : "Layout, light and storage" }] : []),
    ...(guide.signature ? [{ id: "signature", label: "Signature elements" }] : []),
    ...(guide.mistakes ? [{ id: "mistakes", label: "Mistakes to avoid" }] : []),
    { id: "palette", label: "Colour palette" },
    { id: "checklist", label: "Checklist" },
    { id: "faqs", label: "FAQs" },
  ];
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: hubLabel, href: base }, { label: guide.name, href: `${base}/${guide.slug}` }])} />
      <JsonLd data={faqLd(guide.faqs)} />
      <DetailHero
        eyebrow={kind === "room" ? "Room guide" : "Style guide"}
        title={title}
        tagline={guide.tagline + ". " + guide.excerpt}
        image={guide.image}
        alt={guide.alt}
        trail={[{ label: hubLabel, href: base }, { label: guide.name, href: `${base}/${guide.slug}` }]}
        saveItem={{ href: `${base}/${guide.slug}`, title, image: guide.image, alt: guide.alt, kind: kind === "room" ? "Room guide" : "Style guide" }}
      />
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
          <aside className="lg:sticky lg:top-36 lg:self-start">
            <details className="toc-dropdown no-print rounded-2xl border border-line bg-linen px-5 py-3">
              <summary className="flex items-center justify-between font-display text-lg text-ink">
                Table of Contents <span className="toc-arrow text-xl text-brass" aria-hidden="true">&#9662;</span>
              </summary>
              <nav aria-label="Table of contents">
                <ul className="space-y-2.5 py-4">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="text-cocoa hover:text-clay">{t.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
            <div className="mt-8 rounded-3xl bg-sand/60 p-6">
              <p className="font-display text-xl text-ink">Plan it with free tools</p>
              <ul className="mt-3 space-y-2 text-sm font-semibold">
                <li><Link className="text-clay hover:underline" href="/tools/room-planner-2d">2D Room Planner</Link></li>
                <li><Link className="text-clay hover:underline" href="/tools/paint-palette-generator">Palette Generator</Link></li>
                <li><Link className="text-clay hover:underline" href="/tools/room-budget-planner">Budget Planner</Link></li>
                <li><Link className="text-clay hover:underline" href="/tools/mood-board-creator">Mood Board Creator</Link></li>
              </ul>
            </div>
          </aside>
          <div className="min-w-0">
            {guide.overview && (
              <section id="overview" className="scroll-mt-36">
                <Eyebrow>Overview</Eyebrow>
                <div className="mt-4 text-lg"><BodyText body={guide.overview} /></div>
              </section>
            )}
            {(guide.sections ?? []).map((section, i) => (
              <section key={section.h} id={`section-${i}`} className="mt-12 scroll-mt-36 first:mt-0">
                <h2 className="font-display text-3xl text-ink sm:text-4xl">{section.h}</h2>
                <div className="mt-4 text-lg"><BodyText body={section.body} /></div>
              </section>
            ))}
            {guide.keyElements && (
              <section id="key-elements" className="mt-14 scroll-mt-36">
                <h2 className="font-display text-3xl text-ink sm:text-4xl">
                  {kind === "style" ? "Colours, materials, furniture and light" : "Layout, light, flooring and storage"}
                </h2>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  {guide.keyElements.map((el, i) => (
                    <Reveal key={el.title} delay={i * 70}>
                      <article className="h-full rounded-3xl border border-line bg-linen p-6">
                        <p className="font-display text-4xl text-sage">{String(i + 1).padStart(2, "0")}</p>
                        <h3 className="mt-3 font-display text-2xl text-ink">{el.title}</h3>
                        <p className="mt-2 leading-relaxed text-cocoa">{el.body}</p>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </section>
            )}
            {guide.signature && (
              <section id="signature" className="mt-14 scroll-mt-36">
                <h2 className="font-display text-3xl text-ink sm:text-4xl">Signature elements</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {guide.signature.map((s) => (
                    <li key={s} className="flex gap-3 rounded-2xl border border-line bg-linen px-5 py-4 text-cocoa">
                      <span className="text-brass" aria-hidden="true">✦</span>{s}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {guide.mistakes && (
              <section id="mistakes" className="mt-14 scroll-mt-36">
                <h2 className="font-display text-3xl text-ink sm:text-4xl">Mistakes to avoid</h2>
                <ul className="mt-6 space-y-3">
                  {guide.mistakes.map((m) => (
                    <li key={m} className="flex gap-3 rounded-2xl border border-line bg-linen px-5 py-4 leading-relaxed text-cocoa">
                      <span className="font-bold text-clay" aria-hidden="true">✕</span>{m}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <section id="palette" className="mt-14 scroll-mt-36">
              <h2 className="font-display text-3xl text-ink sm:text-4xl">Colour palette</h2>
              <div className="mt-6"><PaletteRow palette={guide.palette} label={`${guide.name} palette`} /></div>
            </section>
            <section id="checklist" className="mt-14 scroll-mt-36">
              <ChecklistBox title={`${guide.name} checklist`} items={guide.checklist} />
            </section>
            <section id="faqs" className="mt-14 scroll-mt-36">
              <h2 className="font-display text-3xl text-ink sm:text-4xl">Frequently asked questions</h2>
              <div className="mt-6"><FaqList faqs={guide.faqs} /></div>
            </section>
          </div>
        </div>

        {relatedArticles.length > 0 && (
          <section className="mt-20">
            <SectionHead eyebrow="Keep reading" title="Related guides" href="/blog" linkLabel="All guides" />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedArticles.map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          </section>
        )}
        {related.length > 0 && (
          <section className="mt-20">
            <SectionHead
              eyebrow={kind === "room" ? "Styles to try here" : "Rooms that suit it"}
              title={kind === "room" ? "Pair this room with a style" : "See it room by room"}
              href={kind === "room" ? "/interior-design-styles" : "/rooms"}
              linkLabel={kind === "room" ? "All styles" : "All rooms"}
            />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((g) => kind === "room"
                ? <StyleCard key={g.slug} style={g} />
                : <RoomCard key={g.slug} room={g} />)}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}

export function HubView({ hub, featured, relatedHubs, children }: {
  hub: Hub;
  featured: { href: string; title: string; kind: string; excerpt: string; image?: string; alt?: string }[];
  relatedHubs: Hub[];
  children?: ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: hub.name, href: `/${hub.slug}` }])} />
      <JsonLd data={faqLd(hub.faqs)} />
      <DetailHero
        eyebrow="Hub"
        title={hub.name}
        tagline={hub.tagline}
        image={hub.image}
        alt={hub.alt}
        trail={[{ label: hub.name, href: `/${hub.slug}` }]}
        saveItem={{ href: `/${hub.slug}`, title: hub.name, image: hub.image, alt: hub.alt, kind: "Hub" }}
      />
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
          <div className="max-w-3xl text-lg"><BodyText body={hub.intro} /></div>
          <aside className="rounded-3xl border border-line bg-linen p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">In this hub</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {hub.topics.map((topic) => (
                <li key={topic}>
                  <Link href={`/search?q=${encodeURIComponent(topic)}`}
                    className="block rounded-full border border-line bg-cream px-4 py-2 text-sm font-semibold text-ink hover:border-brass hover:text-clay">
                    {topic}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-cocoa/70">
              Topic chips search the whole site, so they always land on real pages. Dedicated subcategory
              pages are added only where the content is genuinely distinct.
            </p>
          </aside>
        </div>

        {children}

        {featured.length > 0 && (
          <section className="mt-16">
            <SectionHead eyebrow="Start here" title={`Featured in ${hub.name}`} />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((f, i) => (
                <Reveal key={f.href} delay={(i % 3) * 80}>
                  <GenericCard href={f.href} image={f.image ?? hub.image} alt={f.alt ?? f.title}
                    kicker={f.kind} title={f.title} excerpt={f.excerpt} />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-ink sm:text-4xl">Questions, answered</h2>
            <div className="mt-6"><FaqList faqs={hub.faqs} /></div>
          </div>
          <div>
            <h2 className="font-display text-3xl text-ink sm:text-4xl">Related hubs</h2>
            <ul className="mt-6 space-y-3">
              {relatedHubs.map((h) => (
                <li key={h.slug}>
                  <Link href={`/${h.slug}`} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-linen px-6 py-5 hover:border-brass">
                    <span>
                      <span className="block font-display text-xl text-ink">{h.name}</span>
                      <span className="mt-0.5 block text-sm text-cocoa">{h.tagline}</span>
                    </span>
                    <span className="text-clay" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Container>
    </>
  );
}

export function LegalPage({ title, intro, sections }: {
  title: string; intro: string; sections: { h: string; body: string }[];
}) {
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: title }]} />
      <h1 className="mt-8 max-w-3xl font-display text-5xl leading-tight text-ink">{title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-cocoa">{intro}</p>
      <p className="mt-3 text-sm text-cocoa/70">Last updated 26 December 2026.</p>
      <div className="mt-12 max-w-3xl">
        {sections.map((s) => (
          <section key={s.h} className="mt-10 first:mt-0">
            <h2 className="font-display text-3xl text-ink">{s.h}</h2>
            <div className="mt-3 text-lg"><BodyText body={s.body} /></div>
          </section>
        ))}
      </div>
    </Container>
  );
}
