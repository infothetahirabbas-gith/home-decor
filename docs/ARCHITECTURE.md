# Home Decor Architecture

## Content architecture

Typed data files in `src/data/` are the single source of content truth:
rooms, styles (core detailed guides plus compact guides), articles,
hubs, countries, DIY projects, buying guides, transformations, glossary,
FAQs. `src/lib/content.ts` normalizes room/style guides into one `Guide`
shape, merges glossary sets, builds the search index and exposes counts.
Pages never hardcode content that belongs in data.

URL architecture follows the PRD exactly: `/home-decor/`, `/rooms/`,
`/interior-design-styles/`, `/furniture/`, `/lighting/`, `/wall-decor/`,
`/colors/`, `/flooring-and-surfaces/`, `/textiles/`, `/home-accessories/`,
`/kitchen-and-dining/`, `/bathroom-design/`, `/outdoor-living/`,
`/small-spaces/`, `/home-organization/`, `/diy-home-improvement/`,
`/home-renovation/`, `/sustainable-homes/`, `/luxury-home-decor/`,
`/seasonal-decor/`, `/home-decor-by-budget/`, `/homes/`, `/lifestyle/`,
`/home-transformations/`, `/architecture-and-interiors/`, `/decor-trends/`,
`/design-education/`, `/buying-guides/`, `/home-decor-by-country/`,
`/tools/`, `/glossary/`, `/blog/`, `/account/`, `/dashboard/`.
Legacy `/styles` and `/guides` redirect to the canonical hubs.

## Design tokens

Centralized in `src/app/globals.css` via Tailwind theme variables:
Warm Ivory #F7F5F0 background, Soft White #FFFFFF cards, Charcoal #242421
text, Warm Taupe #B5A899, Muted Sage #87917F, Deep Olive #454B3B,
Soft Sand #E8E0D5. Fraunces editorial display, Manrope body. Reveal,
marquee, ken-burns and card-lift animations all respect
`prefers-reduced-motion`.

## Tools

Pure formulas in `src/lib/calc.mjs` (paint, flooring, tile, wallpaper,
curtain, rug, room area, dining seats, bed fit, lumens, budget split,
renovation budget, palette harmonies) are shared by the React tools and
tested with known cases in `scripts/qa.mjs`. Metric and imperial inputs
where applicable, validation, reset, breakdown, assumptions on every tool.

## Data and accounts roadmap

`prisma/schema.prisma` models users with 9 roles, content with editorial
workflow states, categories, media with licensing records, saved items,
mood boards, room plans, newsletter subscribers and audit logs, with an
initial PostgreSQL migration. Until DATABASE_URL and an auth provider are
connected, user data lives in browser localStorage only and pages say so.
Private boards are never exposed or sent to analytics. Export and deletion
are built into the dashboard.

## Security notes

No secrets in the repository; `.env.example` lists required variables.
Forms validate input client-side and store drafts locally until a real
inbox exists. When server features land: authenticated admin routes,
role checks per the 9-role model, rate limiting on write endpoints,
secure upload validation, session hardening and audit logging per schema.

## Home Improvement wing

Route tree: /home-improvement (18-section landing), /home-improvement/[category]
(20), /home-improvement/[category]/[subcategory] (160),
/home-improvement/articles and /home-improvement/articles/[slug] (24).
Data: src/data/wing-a.ts to wing-e.ts (categories), src/data/wing-articles.ts,
src/data/glossary-improvement.ts. Wing accent token: forest #243B32. Wing tools:
src/components/tools-wing.tsx (maintenance checklist, renovation planning guide,
tool comparison explorer). Article upgrades: reading progress, back to top,
print styles, labelled inactive ad containers.
