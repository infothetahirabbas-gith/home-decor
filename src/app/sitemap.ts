import type { MetadataRoute } from "next";
import {
  rooms, styles, articles, tools, glossary, hubs, countries,
  diyProjects, buyingGuides, transformations, wingCategories, wingArticles,
} from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const paths = [
    "",
    "/rooms",
    ...rooms.map((r) => `/rooms/${r.slug}`),
    "/interior-design-styles",
    ...styles.map((s) => `/interior-design-styles/${s.slug}`),
    "/blog",
    ...articles.map((a) => `/blog/${a.slug}`),
    "/tools",
    ...tools.map((t) => `/tools/${t.slug}`),
    ...hubs.map((h) => `/${h.slug}`),
    ...countries.map((c) => `/home-decor-by-country/${c.slug}`),
    ...diyProjects.map((d) => `/diy-home-improvement/${d.slug}`),
    ...buyingGuides.map((b) => `/buying-guides/${b.slug}`),
    ...transformations.map((t) => `/home-transformations/${t.slug}`),
    "/glossary",
    ...glossary.map((g) => `/glossary/${g.slug}`),
    "/home-improvement",
    "/home-improvement/articles",
    ...wingCategories.map((c) => `/home-improvement/${c.slug}`),
    ...wingCategories.flatMap((c) => c.subcategories.map((sub) => `/home-improvement/${c.slug}/${sub.slug}`)),
    ...wingArticles.map((a) => `/home-improvement/articles/${a.slug}`),
    "/fact-checking-policy",
    "/corrections-policy",
    "/sources-and-references",
    "/faqs",
    "/search",
    "/about",
    "/contact",
    "/authors/home-decor-editorial-team",
    "/partnerships",
    "/account",
    "/dashboard",
    "/privacy",
    "/terms",
    "/editorial-policy",
    "/affiliate-disclosure",
    "/cookie-policy",
    "/accessibility",
    "/diy-safety-disclaimer",
    "/disclaimer",
  ];
  const unique = Array.from(new Set(paths));
  return unique.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.split("/").length <= 2 ? 0.8 : 0.6,
  }));
}
