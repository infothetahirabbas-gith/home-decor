import Link from "next/link";
import {
  rooms, styles, articles, tools, countries, diyProjects, buyingGuides,
  transformations, glossary, counts, roomBySlug, styleBySlug, articleBySlug,
} from "@/lib/content";
import { ArticleCard, GenericCard, RoomCard, StyleCard, ToolCard } from "@/components/cards";
import { Container, SectionHead } from "@/components/templates";
import { Counter, Eyebrow, Reveal } from "@/components/ui";
import { NewsletterForm } from "@/components/newsletter";
import { heroImage } from "@/lib/site";

const pickRooms = ["living-room", "bedroom", "kitchen", "bathroom", "home-office", "small-apartment"]
  .map((s) => roomBySlug(s)).filter((r): r is NonNullable<typeof r> => Boolean(r));
const pickStyles = ["scandinavian", "japandi", "modern", "bohemian", "coastal", "luxury", "minimalist", "farmhouse"]
  .map((s) => styleBySlug(s)).filter((s): s is NonNullable<typeof s> => Boolean(s));
const trending = ["colour-palettes-by-room", "rug-sizing-guide", "small-space-decor-tricks", "gallery-wall-layouts", "budget-room-makeover"]
  .map((s) => articleBySlug(s)).filter((a): a is NonNullable<typeof a> => Boolean(a));
const editorsPick = articleBySlug("layered-lighting-guide") ?? articles[0];
const editorsSide = ["sofa-placement-guide", "mirrors-in-home-decor", "indoor-plants-guide"]
  .map((s) => articleBySlug(s)).filter((a): a is NonNullable<typeof a> => Boolean(a));
const luxuryStyle = styleBySlug("luxury") ?? styles[0];
const transformation = transformations[0];

export default function HomePage() {
  return (
    <>
      {/* 1 Hero */}
      <section data-home-section="1" className="relative overflow-hidden bg-ink text-cream">
        <img src={heroImage.src} alt={heroImage.alt} className="kenburns absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-transparent" aria-hidden="true" />
        <Container className="relative py-24 sm:py-32 lg:py-40">
          <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-brass">
            Inspire Your Space. Design Your Style. Make Home Beautiful.
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-6xl leading-[1.02] sm:text-7xl lg:text-8xl">
            Make Every Space Feel Like Home
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-relaxed text-cream/88">
            Discover inspiring interiors, explore timeless design styles and find practical ideas to create a
            home that reflects your lifestyle.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/home-decor" className="rounded-full bg-cream px-8 py-4 font-bold text-ink shadow-2xl hover:bg-sand">
              Explore Home Decor
            </Link>
            <Link href="/tools/style-finder-quiz" className="rounded-full border border-cream/50 px-8 py-4 font-bold text-cream hover:border-brass hover:text-brass">
              Find Your Style
            </Link>
          </div>
          <dl className="mt-16 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              [counts.rooms, "room guides"],
              [counts.styles, "style guides"],
              [counts.articles, "practical guides"],
              [counts.tools, "free tools"],
            ].map(([value, label]) => (
              <div key={label as string}>
                <dt className="order-2 mt-1 block text-xs font-bold uppercase tracking-[0.2em] text-cream/65">{label}</dt>
                <dd className="font-display text-4xl"><Counter value={value as number} /></dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm text-cream/60">Discover · Design · Transform. Photography via Unsplash.</p>
        </Container>
      </section>

      {/* 2 Explore by Room */}
      <section data-home-section="2" className="py-20">
        <Container>
          <SectionHead eyebrow="Explore by room" title="Start with the room you live in most"
            copy={`${counts.rooms} room guides with layout, lighting, colour, storage and checklists.`}
            href="/rooms" linkLabel="All rooms" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pickRooms.map((room, i) => (
              <Reveal key={room.slug} delay={(i % 3) * 90}><RoomCard room={room} tall={i === 0 || i === 3} /></Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3 Explore by Style */}
      <section data-home-section="3" className="bg-sand/50 py-20">
        <Container>
          <SectionHead eyebrow="Explore by style" title="Timeless styles, explained plainly"
            copy={`${counts.styles} interior styles with palettes, materials, furniture and mistakes to avoid.`}
            href="/interior-design-styles" linkLabel="All styles" />
        </Container>
        <div className="mt-10 overflow-x-auto pb-4">
          <div className="flex w-max gap-6 px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-1400px)/2+2rem))]">
            {pickStyles.map((style) => (
              <div key={style.slug} className="w-[300px] shrink-0 sm:w-[340px]">
                <StyleCard style={style} tall />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Trending */}
      <section data-home-section="4" className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_420px]">
            <div>
              <SectionHead eyebrow="Trending home decor" title="What readers reach for first"
                copy="Our most useful starting points, chosen by editors. No invented popularity statistics, just the guides that solve the most common problems." />
              <ol className="mt-10 divide-y divide-line border-y border-line">
                {trending.map((a, i) => (
                  <li key={a.slug}>
                    <Link href={`/blog/${a.slug}`} className="group flex items-center gap-6 py-5">
                      <span className="font-display text-4xl text-sage">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="block font-display text-2xl leading-snug text-ink group-hover:text-clay">{a.title}</span>
                        <span className="mt-1 block text-sm text-cocoa">{a.category} · {a.readMinutes} min read</span>
                      </span>
                      <span className="ml-auto text-clay" aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
            <Reveal>
              <GenericCard href="/decor-trends" image={pickStyles[1].image} alt={pickStyles[1].alt}
                kicker="Decor trends" title="Trends, observed vs predicted"
                excerpt="We separate what is actually showing up in homes from what is merely forecast, and date every claim." tall />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 5 Editor's Picks */}
      <section data-home-section="5" className="bg-ink py-20 text-cream">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Editor's picks</Eyebrow>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">If you read one guide, read this</h2>
            </div>
            <Link href="/blog" className="rounded-full border border-cream/30 px-6 py-3 font-bold hover:border-brass hover:text-brass">All guides →</Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Link href={`/blog/${editorsPick.slug}`} className="img-zoom group relative block overflow-hidden rounded-3xl">
              <img src={editorsPick.image} alt={editorsPick.alt} loading="lazy" className="h-full min-h-[420px] w-full object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 p-8">
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-brass">{editorsPick.category} · Editor's pick</span>
                <span className="mt-3 block font-display text-4xl leading-tight group-hover:text-sand">{editorsPick.title}</span>
                <span className="mt-3 block max-w-xl leading-relaxed text-cream/85">{editorsPick.excerpt}</span>
              </span>
            </Link>
            <div className="grid gap-6">
              {editorsSide.map((a) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex gap-5 rounded-3xl border border-cream/15 bg-cream/5 p-5 hover:border-brass">
                  <img src={a.image} alt={a.alt} loading="lazy" className="h-28 w-36 shrink-0 rounded-2xl object-cover" />
                  <span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brass">{a.category}</span>
                    <span className="mt-1.5 block font-display text-2xl leading-snug group-hover:text-sand">{a.title}</span>
                    <span className="mt-1.5 line-clamp-2 block text-sm leading-relaxed text-cream/75">{a.excerpt}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 6 Beautiful Spaces */}
      <section data-home-section="6" className="py-20">
        <Container>
          <SectionHead eyebrow="Beautiful spaces" title="Rooms worth lingering in"
            copy="A gallery of spaces from our room and style guides. Every image opens the full guide behind it."
            href="/home-decor" linkLabel="More inspiration" />
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[...rooms.slice(0, 4), ...styles.slice(0, 4)].map((g, i) => {
              const isRoom = i < 4;
              return (
                <Link key={g.slug + i} href={isRoom ? `/rooms/${g.slug}` : `/interior-design-styles/${g.slug}`}
                  className={`img-zoom group relative block overflow-hidden rounded-3xl ${i % 5 === 0 ? "row-span-2 aspect-[3/4] lg:aspect-auto" : "aspect-[4/3]"}`}>
                  <img src={g.image} alt={g.alt} loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-0 left-0 p-5 font-display text-xl text-cream group-hover:text-sand">{g.name}</span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 7 Color Inspiration */}
      <section data-home-section="7" className="bg-sand/50 py-20">
        <Container>
          <SectionHead eyebrow="Color inspiration" title="Palettes that do the heavy lifting"
            copy="Start from a palette, not a paint tin. Tap through to the generator and build your own."
            href="/colors" linkLabel="Colors hub" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pickStyles.slice(0, 3).map((style) => (
              <Reveal key={style.slug}>
                <Link href={`/interior-design-styles/${style.slug}`} className="card-lift block overflow-hidden rounded-3xl border border-line bg-linen">
                  <span className="flex h-36">
                    {style.palette.map((s) => <span key={s.hex} className="flex-1" style={{ background: s.hex }} aria-hidden="true" />)}
                  </span>
                  <span className="block p-6">
                    <span className="block font-display text-2xl text-ink">{style.name} palette</span>
                    <span className="mt-2 block text-sm leading-relaxed text-cocoa">
                      {style.palette.map((s) => s.name).join(", ")}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tools/paint-palette-generator" className="rounded-full bg-clay px-7 py-3.5 font-bold text-cream hover:bg-clay-deep">Open the palette generator</Link>
            <Link href="/blog/colour-theory-for-beginners" className="rounded-full border border-line bg-linen px-7 py-3.5 font-bold text-ink hover:border-brass">Colour theory guide</Link>
          </div>
        </Container>
      </section>

      {/* 8 Furniture and Lighting */}
      <section data-home-section="8" className="py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="img-zoom overflow-hidden rounded-[2rem]">
                <img src={rooms[0].image} alt={rooms[0].alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </div>
            </Reveal>
            <div>
              <Eyebrow>Furniture and lighting</Eyebrow>
              <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">The two decisions every room feels</h2>
              <p className="mt-5 text-lg leading-relaxed text-cocoa">
                Furniture sets the layout, lighting sets the mood. Choose both with measurements and layers,
                not showroom lighting and hope.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  ["Furniture hub", "/furniture"],
                  ["Lighting hub", "/lighting"],
                  ["Choosing a sofa", "/buying-guides/how-to-choose-a-sofa"],
                  ["Layered lighting guide", "/blog/layered-lighting-guide"],
                  ["Lighting lumens calculator", "/tools/lighting-lumens-calculator"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="flex items-center justify-between rounded-2xl border border-line bg-linen px-6 py-4 font-semibold text-ink hover:border-brass hover:text-clay">
                      {label}<span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 9 Small Space Solutions */}
      <section data-home-section="9" className="bg-olive py-20 text-cream">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_440px]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sand">Small space solutions</p>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Small rooms, solved properly</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/88">
                Scale, storage and light do more than square metres. Guides for studios, small apartments and
                the corners every home wastes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/small-spaces" className="rounded-full bg-cream px-7 py-3.5 font-bold text-ink hover:bg-sand">Small spaces hub</Link>
                <Link href="/blog/small-space-decor-tricks" className="rounded-full border border-cream/40 px-7 py-3.5 font-bold hover:border-brass">Tricks that actually work</Link>
              </div>
            </div>
            <div className="grid gap-5">
              {[roomBySlug("small-apartment"), roomBySlug("studio-apartment")]
                .filter((r): r is NonNullable<typeof r> => Boolean(r))
                .map((room) => <RoomCard key={room.slug} room={room} />)}
            </div>
          </div>
        </Container>
      </section>

      {/* 10 Luxury Inspiration */}
      <section data-home-section="10" className="relative overflow-hidden bg-ink text-cream">
        <img src={luxuryStyle.image} alt={luxuryStyle.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden="true" />
        <Container className="relative py-28">
          <Eyebrow>Luxury home inspiration</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-display text-5xl leading-tight sm:text-6xl">Quiet luxury, honest materials</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/88">{luxuryStyle.excerpt}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/luxury-home-decor" className="rounded-full bg-cream px-8 py-4 font-bold text-ink hover:bg-sand">Luxury hub</Link>
            <Link href={`/interior-design-styles/${luxuryStyle.slug}`} className="rounded-full border border-cream/50 px-8 py-4 font-bold hover:border-brass hover:text-brass">Modern luxury style guide</Link>
          </div>
        </Container>
      </section>

      {/* 11 DIY and Makeovers */}
      <section data-home-section="11" className="py-20">
        <Container>
          <SectionHead eyebrow="DIY and makeovers" title="Weekend projects, honest safety notes"
            copy={`${counts.diy} step-by-step projects with difficulty, time, materials and troubleshooting.`}
            href="/diy-home-improvement" linkLabel="All DIY projects" />
          <div className="mt-8 flex flex-wrap items-center gap-4 rounded-3xl bg-forest px-7 py-6 text-cream">
            <p className="font-display text-2xl">New: the Home Improvement wing</p>
            <p className="text-cream/85">20 categories, 160 topic guides, renovation, maintenance, repairs, energy and safety.</p>
            <Link href="/home-improvement" className="ml-auto rounded-full bg-cream px-6 py-3 font-bold text-forest hover:bg-sand">Explore Home Improvement</Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {diyProjects.slice(0, 3).map((d, i) => (
              <Reveal key={d.slug} delay={i * 90}>
                <GenericCard href={`/diy-home-improvement/${d.slug}`} image={d.image} alt={d.alt}
                  kicker={`${d.difficulty} · ${d.time}`} title={d.title} excerpt={d.excerpt} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 12 Before and After */}
      <section data-home-section="12" className="bg-sand/50 py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow>Before and after</Eyebrow>
              <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">{transformation.title}</h2>
              <p className="mt-4 inline-block rounded-full bg-ink px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cream">
                {transformation.kind}, clearly labelled
              </p>
              <p className="mt-5 text-lg leading-relaxed text-cocoa">{transformation.before}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/home-transformations/${transformation.slug}`} className="rounded-full bg-clay px-7 py-3.5 font-bold text-cream hover:bg-clay-deep">See the full plan</Link>
                <Link href="/home-transformations" className="rounded-full border border-line bg-linen px-7 py-3.5 font-bold text-ink hover:border-brass">All transformations</Link>
              </div>
            </div>
            <Reveal>
              <div className="img-zoom overflow-hidden rounded-[2rem]">
                <img src={transformation.image} alt={transformation.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </div>
              <p className="mt-3 text-sm text-cocoa/70">Inspiration photography via Unsplash. Conceptual plans are never presented as real projects.</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 13 Outdoor Living */}
      <section data-home-section="13" className="py-20">
        <Container>
          <SectionHead eyebrow="Outdoor living" title="Rooms without roofs"
            copy="Patios, balconies and gardens treated as real rooms: layout, shade, lighting and furniture that survives weather."
            href="/outdoor-living" linkLabel="Outdoor hub" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              roomBySlug("outdoor-patio") && (
                <RoomCard key="patio" room={roomBySlug("outdoor-patio")!} />
              ),
              <GenericCard key="balcony" href="/diy-home-improvement/balcony-garden-makeover"
                image={diyProjects.find((d) => d.slug === "balcony-garden-makeover")?.image ?? rooms[0].image}
                alt={diyProjects.find((d) => d.slug === "balcony-garden-makeover")?.alt ?? rooms[0].alt}
                kicker="DIY project" title="Balcony Garden Makeover"
                excerpt="Turn a forgotten balcony into the room you use most, with containers, shade and evening light." />,
              <GenericCard key="outdoor-buying" href="/buying-guides/how-to-choose-outdoor-furniture"
                image={buyingGuides.find((b) => b.slug === "how-to-choose-outdoor-furniture")?.image ?? rooms[0].image}
                alt={buyingGuides.find((b) => b.slug === "how-to-choose-outdoor-furniture")?.alt ?? rooms[0].alt}
                kicker="Buying guide" title="How to Choose Outdoor Furniture"
                excerpt="Materials, weather resistance, storage and care, without invented prices or ratings." />,
            ]}
          </div>
        </Container>
      </section>

      {/* 14 Smart Storage */}
      <section data-home-section="14" className="bg-ink py-20 text-cream">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow>Smart storage</Eyebrow>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Calm rooms start with a place for everything</h2>
              <p className="mt-5 text-lg leading-relaxed text-cream/85">
                Organisation is a design material. Plan storage where things actually land, then choose
                furniture that earns its footprint.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/home-organization" className="rounded-full bg-cream px-7 py-3.5 font-bold text-ink hover:bg-sand">Organization hub</Link>
                <Link href="/blog/storage-and-organisation" className="rounded-full border border-cream/40 px-7 py-3.5 font-bold hover:border-brass">Storage guide</Link>
              </div>
            </div>
            <ul className="space-y-3">
              {[
                ["Walk-in closet guide", "/rooms/walk-in-closet"],
                ["Laundry room guide", "/rooms/laundry-room"],
                ["Choosing storage furniture", "/buying-guides/how-to-choose-storage-furniture"],
                ["Project planner and checklists", "/tools/project-planner-checklists"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="flex items-center justify-between rounded-2xl border border-cream/15 bg-cream/5 px-6 py-5 font-semibold hover:border-brass">
                    {label}<span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 15 Shopping and Buying Guides */}
      <section data-home-section="15" className="py-20">
        <Container>
          <SectionHead eyebrow="Shopping and buying guides" title="Choose once, choose well"
            copy="Criteria-based guides with methodology, sizing and care. No invented prices, ratings or reviews, ever."
            href="/buying-guides" linkLabel="All buying guides" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {buyingGuides.slice(0, 4).map((b, i) => (
              <Reveal key={b.slug} delay={i * 80}>
                <GenericCard href={`/buying-guides/${b.slug}`} image={b.image} alt={b.alt}
                  kicker="Buying guide" title={b.title} excerpt={b.excerpt} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 16 Design Education */}
      <section data-home-section="16" className="bg-sand/50 py-20">
        <Container>
          <SectionHead eyebrow="Design education" title="Learn the language of interiors"
            copy={`${counts.glossary} glossary terms, colour theory, lighting layers and layout principles in plain English.`}
            href="/design-education" linkLabel="Design education hub" />
          <div className="mt-10 flex flex-wrap gap-2.5">
            {glossary.slice(0, 24).map((g) => (
              <Link key={g.slug} href={`/glossary/${g.slug}`}
                className="rounded-full border border-line bg-linen px-5 py-2.5 font-semibold text-ink hover:border-brass hover:text-clay">
                {g.term}
              </Link>
            ))}
            <Link href="/glossary" className="rounded-full bg-ink px-5 py-2.5 font-bold text-cream hover:bg-clay">
              All {counts.glossary} terms →
            </Link>
          </div>
        </Container>
      </section>

      {/* 17 Interactive Tools */}
      <section data-home-section="17" className="py-20">
        <Container>
          <SectionHead eyebrow="Interactive design tools" title="Plan it before you buy it"
            copy={`${counts.tools} free tools: calculators with formulas shown, a style quiz, mood board creator and 2D room planner. No sign-up.`}
            href="/tools" linkLabel="All tools" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tools.slice(0, 4).map((tool, i) => (
              <Reveal key={tool.slug} delay={i * 80}><ToolCard tool={tool} /></Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {tools.slice(4).map((tool) => (
              <Link key={tool.slug} href={`/tools/${tool.slug}`}
                className="rounded-full border border-line bg-linen px-5 py-2.5 text-sm font-semibold text-ink hover:border-brass hover:text-clay">
                {tool.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 18 Regional Inspiration */}
      <section data-home-section="18" className="bg-sand/50 py-20">
        <Container>
          <SectionHead eyebrow="Regional inspiration" title="Decor that fits where you live"
            copy={`${counts.countries} country and region guides: climate, materials, palettes and living patterns, kept honestly separate.`}
            href="/home-decor-by-country" linkLabel="All countries" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {countries.slice(0, 4).map((c, i) => (
              <Reveal key={c.slug} delay={i * 80}>
                <GenericCard href={`/home-decor-by-country/${c.slug}`} image={c.image} alt={c.alt}
                  kicker="Country guide" title={c.name} excerpt={c.tagline} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {countries.slice(4).map((c) => (
              <Link key={c.slug} href={`/home-decor-by-country/${c.slug}`}
                className="rounded-full border border-line bg-linen px-5 py-2.5 text-sm font-semibold text-ink hover:border-brass hover:text-clay">
                {c.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 19 Latest Articles */}
      <section data-home-section="19" className="py-20">
        <Container>
          <SectionHead eyebrow="Latest articles" title="Fresh from the blog"
            copy="New guides from the editorial team, each with a checklist and FAQs."
            href="/blog" linkLabel="All articles" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.slice(-6).reverse().map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 80}><ArticleCard article={a} /></Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 20 Newsletter */}
      <section data-home-section="20" className="bg-sand/50 py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>The Sunday Room Letter</Eyebrow>
            <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">One useful room idea, every Sunday</h2>
            <p className="mt-5 text-lg leading-relaxed text-cocoa">
              A short letter with one room, one palette and one practical fix. Register your interest now;
              delivery starts when our email provider is connected, and we will say so plainly.
            </p>
            <div className="mt-8 text-left"><NewsletterForm /></div>
          </div>
        </Container>
      </section>

      {/* 21 Final CTA */}
      <section data-home-section="21" className="relative overflow-hidden bg-ink text-cream">
        <img src={pickRooms[0].image} alt={pickRooms[0].alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" aria-hidden="true" />
        <Container className="relative py-28 text-center">
          <h2 className="mx-auto max-w-3xl font-display text-5xl leading-tight sm:text-6xl">
            Inspiration for every room. Ideas for every home. Design for every lifestyle.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/home-decor" className="rounded-full bg-cream px-8 py-4 font-bold text-ink hover:bg-sand">Explore Home Decor</Link>
            <Link href="/tools/style-finder-quiz" className="rounded-full border border-cream/50 px-8 py-4 font-bold hover:border-brass hover:text-brass">Find Your Style</Link>
          </div>
        </Container>
      </section>
      {/* 22 Footer renders from the root layout */}
    </>
  );
}
