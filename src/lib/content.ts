import { rooms as coreRooms } from "@/data/rooms";
import { styles as coreStyles } from "@/data/styles";
import { roomsExtra } from "@/data/rooms-extra";
import { stylesExtra } from "@/data/styles-extra";
import { articlesA } from "@/data/articles-a";
import { articlesB } from "@/data/articles-b";
import { articlesDaily } from "@/data/articles-daily";
import { glossary as glossaryCore } from "@/data/glossary";
import { glossaryExtra } from "@/data/glossary-extra";
import { glossaryImprovement } from "@/data/glossary-improvement";
import { wingA } from "@/data/wing-a";
import { wingB } from "@/data/wing-b";
import { wingC } from "@/data/wing-c";
import { wingD } from "@/data/wing-d";
import { wingE } from "@/data/wing-e";
import { wingArticles } from "@/data/wing-articles";
import { hubFaqs } from "@/data/faqs";
import { hubs } from "@/data/hubs";
import { countries } from "@/data/countries";
import { diyProjects } from "@/data/diy";
import { buyingGuides } from "@/data/buying";
import { transformations } from "@/data/transformations";
import { tools } from "@/lib/site";
import type { Article, CompactGuide, Faq, Room, Section, StyleGuide, Swatch } from "@/data/types";

export { hubFaqs, hubs, countries, diyProjects, buyingGuides, transformations, tools, wingArticles };
export const wingCategories = [...wingA, ...wingB, ...wingC, ...wingD, ...wingE];
export const wingCategoryBySlug = (slug: string) => wingCategories.find((c) => c.slug === slug);
export const wingArticleBySlug = (slug: string) => wingArticles.find((a) => a.slug === slug);
export const articles: Article[] = [...articlesA, ...articlesB, ...articlesDaily];

export interface Guide {
  slug: string;
  name: string;
  tagline: string;
  excerpt: string;
  image: string;
  alt: string;
  palette: Swatch[];
  overview?: string;
  sections?: Section[];
  keyElements?: { title: string; body: string }[];
  signature?: string[];
  mistakes?: string[];
  checklist: string[];
  faqs: Faq[];
  relatedSlugs: string[];
  relatedArticleSlugs: string[];
}

const fromRoom = (r: Room): Guide => ({
  slug: r.slug, name: r.name, tagline: r.tagline, excerpt: r.excerpt, image: r.image, alt: r.alt,
  palette: r.palette, sections: r.sections, checklist: r.checklist, faqs: r.faqs,
  relatedSlugs: r.relatedStyles, relatedArticleSlugs: r.relatedArticles,
});
const fromStyle = (s: StyleGuide): Guide => ({
  slug: s.slug, name: s.name, tagline: s.tagline, excerpt: s.excerpt, image: s.image, alt: s.alt,
  palette: s.palette, sections: s.sections, signature: s.signature, checklist: s.checklist, faqs: s.faqs,
  relatedSlugs: s.relatedRooms, relatedArticleSlugs: s.relatedArticles,
});
const fromCompact = (c: CompactGuide): Guide => ({
  slug: c.slug, name: c.name, tagline: c.tagline, excerpt: c.excerpt, image: c.image, alt: c.alt,
  palette: c.palette, overview: c.overview, keyElements: c.keyElements, mistakes: c.mistakes,
  checklist: c.checklist, faqs: c.faqs, relatedSlugs: c.related, relatedArticleSlugs: [],
});

export const rooms: Guide[] = [...coreRooms.map(fromRoom), ...roomsExtra.map(fromCompact)];
export const styles: Guide[] = [...coreStyles.map(fromStyle), ...stylesExtra.map(fromCompact)];

export const roomBySlug = (slug: string) => rooms.find((r) => r.slug === slug);
export const styleBySlug = (slug: string) => styles.find((s) => s.slug === slug);
export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
export const hubBySlug = (slug: string) => hubs.find((h) => h.slug === slug);
export const countryBySlug = (slug: string) => countries.find((c) => c.slug === slug);
export const diyBySlug = (slug: string) => diyProjects.find((d) => d.slug === slug);
export const buyingBySlug = (slug: string) => buyingGuides.find((b) => b.slug === slug);
export const transformationBySlug = (slug: string) => transformations.find((t) => t.slug === slug);
export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);

export interface GlossaryEntry { term: string; slug: string; definition: string; example?: string }
export const glossary: GlossaryEntry[] = [
  ...glossaryCore.map((g) => ({ term: g.term, slug: g.term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), definition: g.definition })),
  ...glossaryExtra.map((g) => ({ term: g.term, slug: g.term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), definition: g.definition, example: g.example })),
  ...glossaryImprovement.map((g) => ({ term: g.term, slug: g.term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), definition: g.definition, example: g.example })),
].sort((a, b) => a.term.localeCompare(b.term));

export interface SearchItem {
  title: string;
  href: string;
  kind: string;
  excerpt: string;
  image?: string;
  alt?: string;
}

export function searchIndex(): SearchItem[] {
  const items: SearchItem[] = [];
  for (const r of rooms)
    items.push({ title: `${r.name} Decor Guide`, href: `/rooms/${r.slug}`, kind: "Room guide", excerpt: r.excerpt, image: r.image, alt: r.alt });
  for (const s of styles)
    items.push({ title: `${s.name} Style Guide`, href: `/interior-design-styles/${s.slug}`, kind: "Style guide", excerpt: s.excerpt, image: s.image, alt: s.alt });
  for (const a of articles)
    items.push({ title: a.title, href: `/blog/${a.slug}`, kind: `Guide · ${a.category}`, excerpt: a.excerpt, image: a.image, alt: a.alt });
  for (const t of tools)
    items.push({ title: t.name, href: `/tools/${t.slug}`, kind: "Free tool", excerpt: t.excerpt, image: t.image, alt: t.alt });
  for (const h of hubs)
    items.push({ title: h.name, href: `/${h.slug}`, kind: "Hub", excerpt: h.tagline, image: h.image, alt: h.alt });
  for (const c of countries)
    items.push({ title: `Home Decor in ${c.name}`, href: `/home-decor-by-country/${c.slug}`, kind: "Country guide", excerpt: c.tagline, image: c.image, alt: c.alt });
  for (const d of diyProjects)
    items.push({ title: d.title, href: `/diy-home-improvement/${d.slug}`, kind: "DIY project", excerpt: d.excerpt, image: d.image, alt: d.alt });
  for (const b of buyingGuides)
    items.push({ title: b.title, href: `/buying-guides/${b.slug}`, kind: "Buying guide", excerpt: b.excerpt, image: b.image, alt: b.alt });
  for (const t of transformations)
    items.push({ title: t.title, href: `/home-transformations/${t.slug}`, kind: "Transformation plan", excerpt: t.excerpt, image: t.image, alt: t.alt });
  for (const c of wingCategories) {
    items.push({ title: c.name, href: `/home-improvement/${c.slug}`, kind: "Home improvement", excerpt: c.tagline, image: c.image, alt: c.alt });
    for (const sub of c.subcategories)
      items.push({ title: sub.name, href: `/home-improvement/${c.slug}/${sub.slug}`, kind: `Home improvement · ${c.name}`, excerpt: sub.intro, image: c.image, alt: c.alt });
  }
  for (const a of wingArticles)
    items.push({ title: a.title, href: `/home-improvement/articles/${a.slug}`, kind: `Improvement guide · ${a.category}`, excerpt: a.excerpt, image: a.image, alt: a.alt });
  items.push({ title: "Home Improvement", href: "/home-improvement", kind: "Wing hub", excerpt: "Make Your Home Better, One Project at a Time. Renovation, DIY, maintenance, repairs, energy and safety." });
  for (const g of glossary)
    items.push({ title: g.term, href: `/glossary/${g.slug}`, kind: "Glossary", excerpt: g.definition });
  items.push(
    { title: "Rooms Hub", href: "/rooms", kind: "Hub", excerpt: "Room-by-room decorating guides for every space in the home." },
    { title: "Interior Design Styles Hub", href: "/interior-design-styles", kind: "Hub", excerpt: "Interior style guides from Scandinavian to Japandi to modern luxury." },
    { title: "Blog: Guides and Articles", href: "/blog", kind: "Hub", excerpt: "Practical how-to guides on colour, lighting, layout and more." },
    { title: "Free Decor Tools", href: "/tools", kind: "Hub", excerpt: "Paint, flooring, sizing, lighting, budget and planning tools." },
    { title: "Decor Glossary", href: "/glossary", kind: "Hub", excerpt: "Plain-English definitions of decorating terms." },
    { title: "Decor FAQs", href: "/faqs", kind: "Hub", excerpt: "Straight answers to the most common decorating questions." },
    { title: "About Home Decor", href: "/about", kind: "Page", excerpt: "What Home Decor is, how we write, and what is still to come." },
  );
  return items;
}

export const counts = {
  rooms: rooms.length,
  styles: styles.length,
  articles: articles.length,
  tools: tools.length,
  glossary: glossary.length,
  hubs: hubs.length,
  countries: countries.length,
  diy: diyProjects.length,
  buying: buyingGuides.length,
  transformations: transformations.length,
  faqs: hubFaqs.length,
  wingCategories: wingCategories.length,
  wingSubcategories: wingCategories.reduce((a, c) => a + c.subcategories.length, 0),
  wingArticles: wingArticles.length,
};
