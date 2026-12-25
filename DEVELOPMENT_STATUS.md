# Home Decor: Development Status

Updated 26 December 2026. Governed by the Home Decor Master PRD v1.0 and
Master Implementation Prompt (received 26 Dec 2026, folded into the first
build without restart).

## Live counts vs PRD launch targets

| Area | Live | PRD launch target | Status |
| --- | --- | --- | --- |
| Main hubs | 27 | 20 to 25 | Above target |
| Room guides | 27 (all 25 PRD rooms + outdoor patio + small apartment) | 15 to 20 | Above target |
| Style guides | 36 (all 35 PRD styles + vintage) | 20 to 25 | Above target |
| Articles | 24 | 50 to 70 | Roadmap: expand in clusters |
| DIY tutorials | 10 | 10 to 15 | In range |
| Buying guides | 10 | 10 to 15 | In range |
| Glossary terms | 60 with detail pages | 50 to 100 | In range |
| Tools | 17 working | 10 to 15 initial of 50 listed | Above initial; 33 roadmap tools remain |
| Transformations | 6 conceptual, labelled | 5 to 10 genuine or labelled conceptual | In range, conceptual only |
| Country guides | 15 | 15 regions | Complete |
| Subcategory pages | Hub topic indexes link to search; dedicated pages only where content is distinct | 40 to 60 | Roadmap, counted below |

Roadmap subcategory counts from the PRD (pages added only with real distinct
content, never placeholder): home-decor 18, furniture 22, lighting 21,
wall-decor 19, colors 22, flooring-and-surfaces 21, textiles 18,
home-accessories 17, kitchen-and-dining 17, bathroom-design 18,
outdoor-living 17, small-spaces 17, home-organization 15,
diy-home-improvement 18, home-renovation 16, sustainable-homes 14,
luxury-home-decor 15, seasonal-decor 16. Total roadmap subcategories: 311.
Article expansion roadmap: 24 live toward the 50 to 70 launch band, then
cluster growth. Tool roadmap: 17 live of 50 PRD-listed.

## Implementation phases 1 to 12

1. Audit and architecture: DONE. Centralized typed content (`src/data/`),
   design tokens in `globals.css` (Warm Ivory #F7F5F0, Soft White #FFFFFF,
   Charcoal #242421, Warm Taupe #B5A899, Muted Sage #87917F, Deep Olive
   #454B3B, Soft Sand #E8E0D5), Fraunces display + Manrope body.
2. Homepage and navigation: DONE. Exactly 22 homepage sections in PRD order
   with varied layouts; 9-item nav with mega menus, search, account, saved,
   mobile nav, keyboard focus and Escape support.
3. Hubs: DONE for launch scope. 27 hubs with real intro content, topic
   indexes, featured destinations, FAQs, related hubs. Subcategory pages
   roadmap as counted above.
4. Templates: DONE. 14 templates: hub, subcategory (hub topic index),
   article, style, room, buying guide, DIY, transformation, glossary
   detail, tool, search results, author profile, user dashboard,
   legal/company.
5. CMS: PARTIAL. Prisma schema + initial migration in `prisma/`, 9 roles
   (Super Admin, Administrator, Managing Editor, Editor, Author,
   Contributor, Reviewer, Product Researcher, SEO Manager), editorial
   workflow states modelled. CMS UI and persistence pending DATABASE_URL
   and auth credentials. No decorative admin controls shipped.
6. Search: DONE. Autocomplete, type filters, popular searches, no-results
   recommendations, real pages only (254 routes indexed).
7. Tools: DONE for priority set. 17 working tools including all 15 priority
   tools; formula tests in `scripts/qa.mjs` (35/35 passed at launch).
8. Mood board and planners: DONE local phase. Mood board full local CRUD
   (create, room, colours, images, materials/tags, notes, rearrange, edit,
   delete, export JSON, print). 2D room planner (shape, dimensions,
   doors/windows, furniture at scale, drag, rotate, clearances, save/edit,
   export/print; never claimed as 3D). Project checklists with progress.
9. Accounts: PARTIAL. Local-first profile, dashboard, saved inspiration,
   export/delete. Real auth and cloud sync pending provider credentials.
10. SEO and monetization: DONE for launch scope. Canonicals, OG, schema
    only where visible content supports it, sitemap (254 URLs), robots,
    breadcrumbs. Affiliate/sponsored disclosure pages live; no affiliate
    links or ads active, nothing fabricated.
11. Security, performance, accessibility testing: PARTIAL. No secrets in
    repo, `.env.example` only, input validation in tools/forms, data
    minimization, export/deletion. WCAG 2.2 AA target built in (semantic
    HTML, skip link, focus, alt text, reduced motion). Core Web Vitals and
    Lighthouse are UNMEASURED at launch; targets LCP 2.5s, INP 200ms,
    CLS 0.1 to be verified with field data.
12. Production deployment and documentation: Vercel production deploy from
    this repo; GitHub repository creation via connector returned 403
    (integration permission), so repo creation plus Muse GitHub App
    selection is the pending owner-side route, then code push and Vercel
    git linking for auto-deploy. README and this file document the rest.

## QA at launch (scripts/qa.mjs)

- Em dash 0, en dash 0 across repo text.
- Homepage sections 22/22 in PRD order.
- Alt missing 0; broken internal links 0; related slugs all resolve.
- Image placements 155, unique images 131, every URL HTTP-checked.
- Calculator formula tests 35/35 passed.
- Production build passes; 254 sitemap routes.

## Pending credentials and owner decisions

- Final brand name, domain, social profiles (working title Home Decor).
- DATABASE_URL (PostgreSQL) + auth provider for accounts/CMS/sync.
- Email provider for newsletter delivery and contact inbox.
- GA4 ID and Google Search Console verification.
- GitHub: create public repo `home-decor` in the signed-in browser and add
  it to the Muse GitHub App selected repositories; then push this code
  and link Vercel for auto-deploy from main.
