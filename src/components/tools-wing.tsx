"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const LS_MAINT = "hd-maintenance-checklist";

const maintenanceGroups: { season: string; tasks: string[] }[] = [
  {
    season: "Monthly",
    tasks: [
      "Test smoke and carbon monoxide alarms",
      "Check under sinks for leaks and damp",
      "Clean extractor fan filters",
      "Run rarely used taps and flush guest toilets",
      "Check grout and sealant in wet areas",
      "Inspect washing machine hoses and connections",
    ],
  },
  {
    season: "Spring",
    tasks: [
      "Clear gutters and check downpipes flow freely",
      "Inspect roof from the ground for slipped tiles",
      "Service garden tools and check outdoor taps",
      "Wash windows and check seals and hinges",
      "Check exterior paint and render for cracks",
      "Test outdoor lighting and replace failed bulbs",
    ],
  },
  {
    season: "Summer",
    tasks: [
      "Re-seal decking, fences and outdoor timber",
      "Check attic and basement for pests and moisture",
      "Clean and check air conditioning filters if fitted",
      "Inspect driveway and paths for trip hazards",
      "Prune growth away from walls, roofs and gutters",
      "Check window and door locks operate smoothly",
    ],
  },
  {
    season: "Autumn",
    tasks: [
      "Book boiler or heating service before winter",
      "Bleed radiators and check heating controls",
      "Clear gutters again after leaf fall",
      "Draught-proof doors, windows and letterboxes",
      "Check loft insulation is even and dry",
      "Store or cover outdoor furniture and hoses",
    ],
  },
  {
    season: "Winter",
    tasks: [
      "Know where your stopcock and fuse box are",
      "Insulate exposed pipes and check for frost risk",
      "Watch for condensation and ventilate bathrooms",
      "Check chimney and flue arrangements if you use them",
      "Keep paths clear and lit for dark evenings",
      "Review emergency contacts and torch batteries",
    ],
  },
];

export function MaintenanceChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { setChecked(JSON.parse(localStorage.getItem(LS_MAINT) ?? "{}")); } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) try { localStorage.setItem(LS_MAINT, JSON.stringify(checked)); } catch {}
  }, [checked, loaded]);

  const all = maintenanceGroups.flatMap((g) => g.tasks);
  const done = all.filter((t) => checked[t]).length;
  const pct = Math.round((done / all.length) * 100);

  return (
    <div>
      <div className="rounded-3xl bg-forest p-6 text-cream sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage-light">Maintenance progress</p>
            <p className="mt-2 font-display text-5xl">{pct}%</p>
            <p className="mt-1 text-cream/75">{done} of {all.length} tasks done. Saved in this browser.</p>
          </div>
          <button type="button" onClick={() => setChecked({})} className="rounded-full border border-cream/30 px-5 py-2.5 text-sm font-bold hover:border-sage-light">
            Reset for a new cycle
          </button>
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-cream/15" role="progressbar" aria-valuenow={pct} aria-valuemax={100}>
          <div className="h-full bg-sage-light transition-all" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-cream/75">
          Gas, electrical and roofing tasks belong to licensed professionals. This checklist tells you when
          to look and when to book, not how to do regulated work yourself.
        </p>
      </div>
      {maintenanceGroups.map((group) => (
        <section key={group.season} className="mt-10">
          <h2 className="font-display text-3xl text-ink">{group.season}</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {group.tasks.map((task) => (
              <li key={task}>
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-linen px-5 py-4 hover:border-brass">
                  <input type="checkbox" checked={Boolean(checked[task])}
                    onChange={(e) => setChecked({ ...checked, [task]: e.target.checked })}
                    className="mt-1 h-5 w-5 shrink-0" />
                  <span className={checked[task] ? "text-cocoa/60 line-through" : "text-ink"}>{task}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const renovationSteps: { title: string; body: string; link: { label: string; href: string } }[] = [
  { title: "Define the outcome", body: "Write what the finished space must do, who uses it, and what stays. Vague briefs produce vague quotes.", link: { label: "Planning a renovation", href: "/home-improvement/renovation/planning-a-renovation" } },
  { title: "Measure and photograph", body: "Room dimensions, ceiling height, door and window positions, services locations. Photograph everything before work starts.", link: { label: "Room area calculator", href: "/tools/room-area-calculator" } },
  { title: "Set the budget with contingency", body: "Split your total by category and hold 10 to 20 percent contingency depending on the age of the home. Never plan to the last coin.", link: { label: "Renovation budget calculator", href: "/tools/renovation-budget-calculator" } },
  { title: "Check permits and regulations", body: "Structural, electrical, plumbing, gas and roofing work is regulated differently by country and municipality. Check before designing around assumptions.", link: { label: "Permits and regulations", href: "/home-improvement/renovation/permits-and-regulations" } },
  { title: "Get comparable quotes", body: "Same scope document to at least three contractors, itemised labour and materials, payment schedule tied to milestones, never large cash upfront.", link: { label: "Getting quotes", href: "/home-improvement/costs-and-planning/getting-quotes" } },
  { title: "Sequence the work", body: "Strip out, structural, first-fix services, plaster, second-fix, flooring, decorating, snagging. Decorating last, always.", link: { label: "Renovation timelines", href: "/home-improvement/renovation/renovation-timelines" } },
  { title: "Plan living arrangements", body: "Dust, noise, water and power interruptions. Decide what you can live through and what needs a temporary move.", link: { label: "Whole-home renovation", href: "/home-improvement/renovation/whole-home-renovation" } },
  { title: "Snag, document, maintain", body: "Walk the finished work with a checklist, collect warranties and manuals, photograph hidden services, and add the space to your maintenance cycle.", link: { label: "Maintenance checklist tool", href: "/tools/home-maintenance-checklist" } },
];

const LS_RENO = "hd-renovation-plan";

export function RenovationPlanningGuide() {
  const [done, setDone] = useState<Record<number, boolean>>({});
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { setDone(JSON.parse(localStorage.getItem(LS_RENO) ?? "{}")); } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) try { localStorage.setItem(LS_RENO, JSON.stringify(done)); } catch {}
  }, [done, loaded]);

  const doneCount = renovationSteps.filter((_, i) => done[i]).length;
  return (
    <div>
      <div className="rounded-3xl bg-forest p-6 text-cream sm:p-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage-light">Renovation planning</p>
        <p className="mt-2 font-display text-4xl">{doneCount} of {renovationSteps.length} steps planned</p>
        <p className="mt-2 max-w-2xl leading-relaxed text-cream/80">
          Work through the steps in order and tick each off. Progress saves in this browser.
          Budget figures from our calculators are indicative planning aids, never contractor quotes.
        </p>
      </div>
      <ol className="mt-8 space-y-4">
        {renovationSteps.map((step, i) => (
          <li key={step.title} className="flex gap-5 rounded-3xl border border-line bg-linen p-6">
            <span className="font-display text-4xl leading-none text-sage">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-2xl text-ink">{step.title}</h2>
              <p className="mt-2 leading-relaxed text-cocoa">{step.body}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link href={step.link.href} className="font-bold text-clay hover:underline">{step.link.label} →</Link>
                <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink">
                  <input type="checkbox" checked={Boolean(done[i])}
                    onChange={(e) => setDone({ ...done, [i]: e.target.checked })} className="h-5 w-5" />
                  Done
                </label>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

interface ToolType {
  name: string; job: string; power: string; bestFor: string; limits: string; safety: string;
}

const toolTypes: ToolType[] = [
  { name: "Cordless drill driver", job: "Drilling pilot holes, driving screws", power: "Battery, typically 12V or 18V platforms", bestFor: "Flat-pack, hanging, general DIY", limits: "Not for masonry without hammer action", safety: "Clamp workpieces, eye protection, correct bit for material" },
  { name: "Combi hammer drill", job: "Drilling masonry plus screwdriving", power: "Battery or corded, hammer mechanism", bestFor: "Wall plugs in brick and block", limits: "Heavy for overhead work; check for hidden cables first", safety: "Cable and pipe detector before drilling walls" },
  { name: "Random orbit sander", job: "Smoothing wood, paint prep", power: "Corded or battery, variable speed", bestFor: "Furniture, doors, large flat areas", limits: "Slow on heavy paint build-up", safety: "Dust mask and extraction; test old paint for lead" },
  { name: "Jigsaw", job: "Curved and cut-out cuts in sheet material", power: "Battery or corded, pendulum action", bestFor: "Worktop cut-outs, curves, laminate", limits: "Blade wander on thick stock", safety: "Support both sides of the cut, keep hands clear" },
  { name: "Circular saw", job: "Straight cuts in timber and sheet goods", power: "Battery or corded, guided or freehand", bestFor: "Decking, shelving, flooring cuts", limits: "Kickback risk if blade binds", safety: "Guard check, stable support, never reach over blade" },
  { name: "Multi-tool (oscillating)", job: "Flush cuts, grout removal, detail sanding", power: "Battery or corded, interchangeable heads", bestFor: "Trimming architrave, undercutting door frames", limits: "Slow for long cuts, blades wear fast", safety: "Secure workpiece; blades get hot in use" },
  { name: "Spirit level and laser level", job: "True horizontal and vertical references", power: "Manual bubble or battery laser", bestFor: "Shelves, tiles, cabinets, pictures", limits: "Laser visibility drops in bright sun", safety: "Never stare into laser; tripod stability" },
  { name: "Stud, cable and pipe detector", job: "Locating hidden services and studs", power: "Battery, multi-mode sensing", bestFor: "Before any wall drilling", limits: "False readings on foil-backed boards; verify", safety: "Detector plus caution: shallow pilot holes first" },
];

export function ToolComparisonExplorer() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const filtered = useMemo(() => toolTypes.filter((t) =>
    `${t.name} ${t.job} ${t.bestFor}`.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  const compare = toolTypes.filter((t) => selected.includes(t.name));

  const toggle = (name: string) =>
    setSelected(selected.includes(name) ? selected.filter((s) => s !== name) : [...selected.slice(-2), name]);

  return (
    <div>
      <p className="max-w-3xl leading-relaxed text-cocoa">
        Compare tool types by verified generic features: what the tool does, power options, best uses,
        limits and safety. No brands, no ratings, no prices, no invented testing. Pick up to three to compare.
      </p>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter by job, e.g. masonry, sanding, cutting..."
        aria-label="Filter tool types"
        className="mt-6 w-full max-w-xl rounded-full border border-line bg-linen px-6 py-3.5 text-ink outline-none placeholder:text-cocoa/50 focus:border-brass" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((tool) => {
          const active = selected.includes(tool.name);
          return (
            <article key={tool.name} className={`rounded-3xl border p-6 ${active ? "border-forest bg-sand/60" : "border-line bg-linen"}`}>
              <h2 className="font-display text-xl text-ink">{tool.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-cocoa">{tool.job}</p>
              <button type="button" onClick={() => toggle(tool.name)} aria-pressed={active}
                className={`mt-4 rounded-full px-5 py-2.5 text-sm font-bold ${active ? "bg-forest text-cream" : "border border-line bg-cream text-ink hover:border-brass"}`}>
                {active ? "In comparison ✓" : "Compare"}
              </button>
            </article>
          );
        })}
      </div>
      {filtered.length === 0 && <p className="mt-8 text-cocoa">No tool types match. Try a job word like drilling or sanding.</p>}
      {compare.length > 0 && (
        <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-linen">
          <table className="w-full min-w-[640px] text-left">
            <caption className="px-6 py-4 text-left font-display text-2xl text-ink">Comparison</caption>
            <thead>
              <tr className="border-y border-line bg-sand/60">
                <th scope="col" className="px-6 py-3 text-sm uppercase tracking-wide text-cocoa">Feature</th>
                {compare.map((t) => <th key={t.name} scope="col" className="px-6 py-3 font-display text-lg text-ink">{t.name}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {([
                ["Main job", "job"], ["Power options", "power"], ["Best for", "bestFor"],
                ["Limits", "limits"], ["Safety", "safety"],
              ] as [string, keyof ToolType][]).map(([label, key]) => (
                <tr key={key}>
                  <th scope="row" className="px-6 py-4 align-top text-sm font-bold uppercase tracking-wide text-cocoa">{label}</th>
                  {compare.map((t) => <td key={t.name} className="px-6 py-4 align-top leading-relaxed text-cocoa">{t[key]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
