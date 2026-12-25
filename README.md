# Home Decor

**Inspire Your Space. Design Your Style. Make Home Beautiful.**

Home Decor is a premium home decor, interior inspiration, design education and
home improvement platform. Discover rooms and styles, design with colour,
furniture, layout and free planning tools, and transform your home with DIY
projects, renovation guidance and honest buying guides.

Inspiration for every room. Ideas for every home. Design for every lifestyle.

## What is live

- 22-section homepage in PRD order, 9-item mega-menu navigation, search with
  autocomplete and filters across every content type.
- 27 room guides (`/rooms/`), 36 interior style guides
  (`/interior-design-styles/`), 27 topic hubs, 15 country guides
  (`/home-decor-by-country/`).
- 24 practical articles (`/blog/`), 10 DIY tutorials
  (`/diy-home-improvement/`), 10 buying guides (`/buying-guides/`),
  6 clearly labelled conceptual transformation plans
  (`/home-transformations/`), 60 glossary terms with detail pages.
- 17 working tools (`/tools/`): paint, flooring, tile, wallpaper, curtain,
  rug, room area, dining seating, bed fit and lighting calculators, palette
  generator, budget planners, style finder quiz, mood board creator with
  local CRUD, 2D room planner, project checklists. Formulas and assumptions
  are shown on every tool.
- Local-first account and dashboard: saved inspiration, mood boards, room
  plans and checklists in browser localStorage, with export and delete.
- Full SEO: canonicals, Open Graph, JSON-LD (WebSite, Organization,
  BreadcrumbList, Article, FAQPage, HowTo, DefinedTerm), sitemap, robots.
- Legal and company pages: about, contact, authors, partnerships, privacy,
  terms, editorial policy, affiliate disclosure, cookie policy,
  accessibility, DIY safety disclaimer, disclaimer.

## Editorial rules

No invented prices, ratings, reviews, testimonials or statistics. Budget
tools only split numbers the reader enters. Conceptual plans are labelled
conceptual. Photography via Unsplash, every image URL verified, alt text on
every image. Em dash count is zero across the site.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run qa      # counts, em dash, alt, links, image checks, calculator tests
```

## Stack

Next.js 15 (App Router), TypeScript, Tailwind CSS 4, Fraunces + Manrope.
Content is typed data in `src/data/`, aggregated in `src/lib/content.ts`.
Calculator formulas are pure functions in `src/lib/calc.mjs`, shared by the
tools and the QA test suite. Prisma schema and migration for the future
PostgreSQL CMS live in `prisma/` (pending real credentials, see
`DEVELOPMENT_STATUS.md` and `.env.example`).

## Pending, honestly labelled

Final brand name and domain, real accounts and cloud sync (auth provider +
database), newsletter and contact delivery (email provider), GA4 and Search
Console IDs, social profiles. Pages that depend on these say so instead of
pretending.
