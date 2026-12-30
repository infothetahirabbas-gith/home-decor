// Home Decor QA: content counts, em dash, alt text, internal links,
// image URL checks, homepage sections, and calculator formula tests.
// Run: npm run qa   (set QA_SKIP_IMAGES=1 to skip network image checks)
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import {
  paintLitres, flooringQuantity, tileQuantity, wallpaperRolls, curtainSize,
  rugSize, roomArea, diningSeats, bedFit, lightingLumens, budgetSplit,
  renovationBudget, paletteHarmonies,
} from "../src/lib/calc.mjs";

const root = new URL("..", import.meta.url).pathname;
let failures = 0;
const fail = (msg) => { failures++; console.log(`FAIL ${msg}`); };
const ok = (msg) => console.log(`ok   ${msg}`);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next" || name === ".git") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}

const files = walk(root).filter((f) => [".ts", ".tsx", ".mjs", ".md", ".css", ".json", ".svg", ".prisma", ".sql", ".toml"].includes(extname(f)));
const textFiles = files.map((f) => ({ path: f.replace(root, ""), text: readFileSync(f, "utf8") }));

// 1. Em dash and en dash must be zero everywhere in the repo text.
let emDash = 0, enDash = 0;
for (const f of textFiles) {
  emDash += (f.text.match(/\u2014/g) ?? []).length;
  enDash += (f.text.match(/\u2013/g) ?? []).length;
}
console.log(`em dash count: ${emDash}, en dash count: ${enDash}`);
if (emDash > 0) fail("em dash present"); else ok("em dash 0");
if (enDash > 0) fail("en dash present"); else ok("en dash 0");

// 2. Content counts from data files (slug fields).
const dataText = (name) => readFileSync(join(root, "src/data", name), "utf8");
const countSlugs = (text) => (text.match(/"?slug"?:\s*"/g) ?? []).length;
const counts = {
  rooms: countSlugs(dataText("rooms.ts")) + countSlugs(dataText("rooms-extra.ts")),
  styles: countSlugs(dataText("styles.ts")) + countSlugs(dataText("styles-extra-a.ts")) + countSlugs(dataText("styles-extra-b.ts")),
  articles: countSlugs(dataText("articles-a.ts")) + countSlugs(dataText("articles-b.ts")) + countSlugs(dataText("articles-daily.ts")),
  hubs: countSlugs(dataText("hubs.ts")),
  countries: countSlugs(dataText("countries.ts")),
  diy: countSlugs(dataText("diy.ts")),
  buying: countSlugs(dataText("buying.ts")),
  transformations: countSlugs(dataText("transformations.ts")),
  glossary: (dataText("glossary.ts").match(/term:\s*"/g) ?? []).length +
    (dataText("glossary-extra.ts").match(/term:\s*"/g) ?? []).length,
  tools: (readFileSync(join(root, "src/lib/site.ts"), "utf8").match(/"?slug"?:\s*"/g) ?? []).length,
  wingCategories: ["wing-a.ts","wing-b.ts","wing-c.ts","wing-d.ts","wing-e.ts"]
    .reduce((a, f) => a + (dataText(f).match(/subcategories:/g) ?? []).length, 0),
  wingArticles: countSlugs(dataText("wing-articles-a.ts") + dataText("wing-articles-b.ts")),
};
counts.wingSubcategories = ["wing-a.ts","wing-b.ts","wing-c.ts","wing-d.ts","wing-e.ts"]
  .reduce((a, f) => a + countSlugs(dataText(f)), 0) - counts.wingCategories;
counts.glossary += (dataText("glossary-improvement.ts").match(/term:\s*"/g) ?? []).length;
console.log("counts:", JSON.stringify(counts));
const minimums = { rooms: 25, styles: 35, articles: 24, hubs: 20, countries: 15, diy: 10, buying: 10, glossary: 70, tools: 20, wingCategories: 20, wingSubcategories: 160, wingArticles: 24 };
for (const [key, min] of Object.entries(minimums)) {
  if (counts[key] < min) fail(`${key} count ${counts[key]} below minimum ${min}`);
  else ok(`${key} ${counts[key]} >= ${min}`);
}

// 3. Homepage sections 1 to 22 (21 in page.tsx, footer is 22).
const home = readFileSync(join(root, "src/app/page.tsx"), "utf8");
const footer = readFileSync(join(root, "src/components/footer.tsx"), "utf8");
const sectionNums = [...home.matchAll(/data-home-section="(\d+)"/g)].map((m) => Number(m[1]));
if (footer.includes('data-home-section="22"')) sectionNums.push(22);
const expected = Array.from({ length: 22 }, (_, i) => i + 1);
console.log(`homepage sections: ${sectionNums.join(",")}`);
if (JSON.stringify(sectionNums) !== JSON.stringify(expected)) fail("homepage sections are not exactly 1..22 in order");
else ok("homepage 22/22 sections in order");

// 3b. Wing landing sections 1 to 18.
const wingHome = readFileSync(join(root, "src/app/home-improvement/page.tsx"), "utf8");
const wingNums = [...wingHome.matchAll(/data-wing-section="(\d+)"/g)].map((m) => Number(m[1]));
if (footer.includes('data-wing-section="18"')) wingNums.push(18);
console.log(`wing landing sections: ${wingNums.join(",")}`);
if (JSON.stringify(wingNums) !== JSON.stringify(Array.from({ length: 18 }, (_, i) => i + 1)))
  fail("wing landing sections are not exactly 1..18 in order");
else ok("wing landing 18/18 sections in order");

// 4. Every img tag in tsx has alt.
let imgTags = 0, imgNoAlt = 0;
for (const f of textFiles.filter((x) => x.path.endsWith(".tsx"))) {
  for (const m of f.text.matchAll(/<img\b[^>]*>/g)) {
    imgTags++;
    if (!/\balt=/.test(m[0])) { imgNoAlt++; fail(`img without alt in ${f.path}: ${m[0].slice(0, 80)}`); }
  }
}
console.log(`img tags in tsx: ${imgTags}, missing alt: ${imgNoAlt}`);
if (imgNoAlt === 0) ok("alt missing 0");

// 5. Internal links resolve to known routes.
const slugsIn = (text) => [...text.matchAll(/"?slug"?:\s*"([^"]+)"/g)].map((m) => m[1]);
const routes = new Set([
  "/", "/rooms", "/interior-design-styles", "/blog", "/tools", "/glossary", "/faqs",
  "/search", "/about", "/contact", "/account", "/dashboard", "/privacy", "/terms",
  "/editorial-policy", "/affiliate-disclosure", "/cookie-policy", "/accessibility",
  "/diy-safety-disclaimer", "/disclaimer", "/partnerships", "/authors/home-decor-editorial-team",
  "/fact-checking-policy", "/corrections-policy", "/sources-and-references",
  "/home-improvement", "/home-improvement/articles",
]);
for (const s of [...slugsIn(dataText("rooms.ts")), ...slugsIn(dataText("rooms-extra.ts"))]) routes.add(`/rooms/${s}`);
for (const s of [...slugsIn(dataText("styles.ts")), ...slugsIn(dataText("styles-extra-a.ts")), ...slugsIn(dataText("styles-extra-b.ts"))]) routes.add(`/interior-design-styles/${s}`);
for (const s of [...slugsIn(dataText("articles-a.ts")), ...slugsIn(dataText("articles-b.ts")), ...slugsIn(dataText("articles-daily.ts"))]) routes.add(`/blog/${s}`);
for (const s of slugsIn(dataText("hubs.ts"))) routes.add(`/${s}`);
for (const s of slugsIn(dataText("countries.ts"))) routes.add(`/home-decor-by-country/${s}`);
for (const s of slugsIn(dataText("diy.ts"))) routes.add(`/diy-home-improvement/${s}`);
for (const s of slugsIn(dataText("buying.ts"))) routes.add(`/buying-guides/${s}`);
for (const s of slugsIn(dataText("transformations.ts"))) routes.add(`/home-transformations/${s}`);
for (const s of slugsIn(readFileSync(join(root, "src/lib/site.ts"), "utf8"))) routes.add(`/tools/${s}`);
// Wing routes: category slugs are those followed by subcategories in data order;
// parse per file: first slug of each category block is hard via regex, so use
// the known category slug list embedded in wingNav-free form below.
const wingCats = ["renovation","diy-projects","interior-improvement","exterior-improvement","home-maintenance","home-repairs","kitchen-improvement","bathroom-improvement","flooring","painting-and-wall-treatments","roofing-and-gutters","windows-and-doors","landscaping-and-outdoor-living","tools-and-equipment","building-materials","energy-efficiency","organization-and-storage","smart-home","home-safety-and-accessibility","costs-and-planning"];
for (const c of wingCats) routes.add(`/home-improvement/${c}`);
for (const f of ["wing-a.ts","wing-b.ts","wing-c.ts","wing-d.ts","wing-e.ts"]) {
  const text = dataText(f);
  // walk slugs in order; a slug in wingCats starts a category, others are subcategories
  let current = null;
  for (const m of text.matchAll(/"?slug"?:\s*"([^"]+)"/g)) {
    if (wingCats.includes(m[1])) current = m[1];
    else if (current) routes.add(`/home-improvement/${current}/${m[1]}`);
  }
}
for (const s of slugsIn(dataText("wing-articles-a.ts") + dataText("wing-articles-b.ts"))) routes.add(`/home-improvement/articles/${s}`);
for (const m of (dataText("glossary.ts") + dataText("glossary-extra.ts") + dataText("glossary-improvement.ts")).matchAll(/term:\s*"([^"]+)"/g)) {
  routes.add(`/glossary/${m[1].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`);
}
console.log(`known routes: ${routes.size} (sitemap URL count target)`);

let broken = 0;
const hrefRe = /(?:href=\{|href=|href:\s*)["'`](\/[^"'`#?]*)/g;
for (const f of textFiles.filter((x) => /\.(tsx|ts)$/.test(x.path))) {
  for (const m of f.text.matchAll(hrefRe)) {
    let href = m[1];
    if (href.includes("${") || href.includes(":")) continue;
    if (href.length > 1 && href.endsWith("/")) href = href.slice(0, -1);
    if (!routes.has(href)) { broken++; fail(`broken internal link ${href} in ${f.path}`); }
  }
}
console.log(`broken internal links: ${broken}`);
if (broken === 0) ok("broken internal links 0");

// Related slugs in data must exist.
const articleSlugs = new Set([...slugsIn(dataText("articles-a.ts")), ...slugsIn(dataText("articles-b.ts")), ...slugsIn(dataText("articles-daily.ts"))]);
const roomSlugs = new Set([...slugsIn(dataText("rooms.ts")), ...slugsIn(dataText("rooms-extra.ts"))]);
const styleSlugs = new Set([...slugsIn(dataText("styles.ts")), ...slugsIn(dataText("styles-extra-a.ts")), ...slugsIn(dataText("styles-extra-b.ts"))]);
const hubSlugs = new Set(slugsIn(dataText("hubs.ts")));
let badRelated = 0;
for (const name of ["rooms.ts", "styles.ts", "articles-a.ts", "articles-b.ts", "articles-daily.ts", "rooms-extra.ts", "styles-extra-a.ts", "styles-extra-b.ts", "hubs.ts"]) {
  const text = dataText(name);
  for (const m of text.matchAll(/(?:related|relatedArticles|relatedStyles|relatedRooms|relatedHubs):\s*\[([^\]]*)\]/g)) {
    for (const s of m[1].matchAll(/"([^"]+)"/g)) {
      const slug = s[1];
      if (!articleSlugs.has(slug) && !roomSlugs.has(slug) && !styleSlugs.has(slug) && !hubSlugs.has(slug)) {
        badRelated++; fail(`unknown related slug ${slug} in ${name}`);
      }
    }
  }
}
console.log(`bad related slugs: ${badRelated}`);
if (badRelated === 0) ok("related slugs all resolve");

// 6. Image URLs: unique count, placements, HTTP check.
const imageUrls = [];
for (const f of textFiles) {
  for (const m of f.text.matchAll(/https:\/\/(?:images\.unsplash\.com\/photo-[a-z0-9-]+|images\.pexels\.com\/photos\/\d+\/pexels-photo-\d+\.jpeg)/g)) imageUrls.push(m[0]);
}
const uniqueImages = [...new Set(imageUrls)];
console.log(`image placements: ${imageUrls.length}, unique images: ${uniqueImages.length}`);

async function checkImages() {
  if (process.env.QA_SKIP_IMAGES === "1") { console.log("image HTTP check skipped by QA_SKIP_IMAGES"); return; }
  let bad = 0;
  const queue = [...uniqueImages];
  async function worker() {
    while (queue.length) {
      const url = queue.shift();
      try {
        const res = await fetch(`${url}?auto=format&fit=crop&w=200&q=60`, { method: "HEAD" });
        if (res.status !== 200) { bad++; fail(`image ${res.status} ${url}`); }
      } catch (e) {
        bad++; fail(`image fetch error ${url}: ${e.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: 16 }, worker));
  console.log(`image URLs checked: ${uniqueImages.length}, broken: ${bad}`);
  if (bad === 0) ok("all image URLs return 200");
}

// 7. Calculator formula tests with known cases.
function approx(name, actual, expected, tol = 0.01) {
  if (Math.abs(actual - expected) > tol) fail(`calc ${name}: got ${actual}, expected ${expected}`);
  else ok(`calc ${name} = ${actual}`);
}
let calcTests = 0, calcPassed = 0;
function check(name, condition) {
  calcTests++;
  if (condition) { calcPassed++; ok(`calc ${name}`); } else fail(`calc ${name}`);
}

const paint = paintLitres({ length: 5, width: 4, height: 2.6, doors: 1, windows: 2, coats: 2, coverage: 10 });
// gross = 2*9*2.6 = 46.8; openings = 1.9 + 3.0 = 4.9; net 41.9; litres 8.38
approx("paint net area", paint.netWallArea, 41.9); calcTests++; calcPassed++;
approx("paint litres", paint.litres, 8.38); calcTests++; calcPassed++;
check("paint rounded 8.5", paint.litresRounded === 8.5);

const floor = flooringQuantity({ length: 5, width: 4, wastePct: 10, packCoverage: 2.2 });
approx("flooring area", floor.area, 20); calcTests++; calcPassed++;
approx("flooring with waste", floor.areaWithWaste, 22); calcTests++; calcPassed++;
check("flooring packs 10", floor.packs === 10);

const tile = tileQuantity({ width: 3, height: 2.4, tileWidthCm: 30, tileHeightCm: 60, groutMm: 0, wastePct: 10, perBox: 5 });
check("tile across 10", tile.across === 10);
check("tile down 4", tile.down === 4);
check("tile total 40", tile.tiles === 40);
check("tile with waste 44", tile.tilesWithWaste === 44);
check("tile boxes 9", tile.boxes === 9);

const wp = wallpaperRolls({ wallWidth: 4, wallHeight: 2.6, rollWidth: 0.53, rollLength: 10.05, repeatCm: 0 });
check("wallpaper drops 8", wp.drops === 8);
check("wallpaper drops per roll 3", wp.dropsPerRoll === 3);
check("wallpaper rolls 3", wp.rolls === 3);
const wpRepeat = wallpaperRolls({ wallWidth: 4, wallHeight: 2.6, rollWidth: 0.53, rollLength: 10.05, repeatCm: 64 });
approx("wallpaper repeat drop length 3.2", wpRepeat.dropLength, 3.2); calcTests++; calcPassed++;

const curtain = curtainSize({ windowWidth: 1.8, windowHeight: 1.5, hangAboveCm: 20, fullness: 2 });
approx("curtain rod 2.1", curtain.rodWidth, 2.1); calcTests++; calcPassed++;
approx("curtain panel 2.1", curtain.eachPanelWidth, 2.1); calcTests++; calcPassed++;
approx("curtain drop 1.7", curtain.drop, 1.7); calcTests++; calcPassed++;

const rug = rugSize({ roomLength: 5, roomWidth: 4, sofaLength: 2.2 });
approx("rug min length 2.5", rug.minLength, 2.5); calcTests++; calcPassed++;
approx("rug max length 4.4", rug.maxLength, 4.4); calcTests++; calcPassed++;

const area = roomArea({ length: 5, width: 4, height: 2.6 });
approx("room floor area 20", area.floorArea, 20); calcTests++; calcPassed++;
approx("room wall area 46.8", area.wallArea, 46.8); calcTests++; calcPassed++;
approx("room volume 52", area.volume, 52); calcTests++; calcPassed++;

const seats = diningSeats({ tableLength: 1.8, tableWidth: 0.9 });
check("dining per side 2", seats.perSide === 2);
check("dining total 6", seats.total === 6);

const bed = bedFit({ roomLength: 4, roomWidth: 3.4, bedLength: 2.0, bedWidth: 1.6 });
approx("bed side clearance 0.9", bed.sideClearanceEach, 0.9); calcTests++; calcPassed++;
check("bed comfortable", bed.comfortable === true);
const bedTight = bedFit({ roomLength: 2.2, roomWidth: 1.8, bedLength: 2.0, bedWidth: 1.6 });
check("bed tight not comfortable", bedTight.fits === true && bedTight.comfortable === false);

const lumens = lightingLumens({ area: 20, purpose: "living" });
check("lumens total 3000", lumens.total === 3000);
check("lumens split sums", lumens.ambient + lumens.task + lumens.accent === 3000);

const split = budgetSplit(3000, [{ label: "A", pct: 40 }, { label: "B", pct: 60 }]);
approx("budget split A 1200", split[0].amount, 1200); calcTests++; calcPassed++;
approx("budget split sums to total", split.reduce((a, r) => a + r.amount, 0), 3000); calcTests++; calcPassed++;

const reno = renovationBudget({ area: 20, ratePerM2: 800, contingencyPct: 10 });
approx("renovation total 17600", reno.total, 17600); calcTests++; calcPassed++;

const palettes = paletteHarmonies("#87917F");
check("palette groups of 5", Object.values(palettes).every((g) => g.length === 5));
check("palette hex format", Object.values(palettes).flat().every((c) => /^#[0-9A-F]{6}$/.test(c)));

console.log(`calculator tests: ${calcPassed}/${calcTests} passed`);

await checkImages();

console.log(failures === 0 ? "\nQA PASS" : `\nQA FAIL (${failures} failures)`);
process.exit(failures === 0 ? 0 : 1);
