"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { SearchItem } from "@/lib/content";

export interface SavedItem { href: string; title: string; image?: string; alt?: string; kind: string }
const LS_SAVED = "hd-saved";

function readSaved(): SavedItem[] {
  try { return JSON.parse(localStorage.getItem(LS_SAVED) ?? "[]"); } catch { return []; }
}

export function SaveButton({ item }: { item: SavedItem }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => { setSaved(readSaved().some((s) => s.href === item.href)); }, [item.href]);
  const toggle = () => {
    const current = readSaved();
    const next = saved ? current.filter((s) => s.href !== item.href) : [item, ...current];
    try { localStorage.setItem(LS_SAVED, JSON.stringify(next)); } catch {}
    setSaved(!saved);
  };
  return (
    <button type="button" onClick={toggle} aria-pressed={saved}
      className={`rounded-full px-5 py-2.5 text-sm font-bold ${saved ? "bg-clay text-cream" : "border border-line bg-linen text-ink hover:border-brass"}`}>
      {saved ? "Saved ✓" : "Save inspiration"}
    </button>
  );
}

export function ShareButton({ title }: { title: string }) {
  const [msg, setMsg] = useState("");
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) { await navigator.share({ title, url }); return; }
      await navigator.clipboard.writeText(url);
      setMsg("Link copied");
    } catch { setMsg("Copy the address bar link to share"); }
  };
  return (
    <span className="inline-flex items-center gap-3">
      <button type="button" onClick={share} className="rounded-full border border-line bg-linen px-5 py-2.5 text-sm font-bold text-ink hover:border-brass">
        Share
      </button>
      {msg && <span className="text-sm text-cocoa" role="status">{msg}</span>}
    </span>
  );
}

export function DashboardClient() {
  const [saved, setSaved] = useState<SavedItem[]>([]);
  const [boards, setBoards] = useState<{ name: string; room: string }[]>([]);
  const [plans, setPlans] = useState<{ name: string }[]>([]);
  const [checkPct, setCheckPct] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setSaved(readSaved());
    try { setBoards(JSON.parse(localStorage.getItem("hd-mood-boards") ?? "[]")); } catch {}
    try { setPlans(JSON.parse(localStorage.getItem("hd-room-plans") ?? "[]")); } catch {}
    try {
      const raw = localStorage.getItem("hd-checklists");
      if (raw) {
        const parsed = JSON.parse(raw);
        const done = Object.values(parsed.checked ?? {}).filter(Boolean).length;
        setCheckPct(done);
      }
    } catch {}
    setLoaded(true);
  }, []);

  const removeSaved = (href: string) => {
    const next = saved.filter((s) => s.href !== href);
    setSaved(next);
    try { localStorage.setItem(LS_SAVED, JSON.stringify(next)); } catch {}
  };

  const exportAll = () => {
    const data: Record<string, unknown> = {};
    for (const key of ["hd-saved", "hd-mood-boards", "hd-room-plans", "hd-checklists", "hd-profile", "hd-newsletter-interest"]) {
      try { data[key] = JSON.parse(localStorage.getItem(key) ?? "null"); } catch { data[key] = localStorage.getItem(key); }
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "home-decor-my-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const deleteAll = () => {
    for (const key of ["hd-saved", "hd-mood-boards", "hd-room-plans", "hd-checklists", "hd-profile", "hd-newsletter-interest"]) {
      try { localStorage.removeItem(key); } catch {}
    }
    setSaved([]); setBoards([]); setPlans([]); setCheckPct(null);
  };

  if (!loaded) return <p className="text-cocoa">Loading your saved items...</p>;

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [`${saved.length}`, "saved pages"],
          [`${boards.length}`, "mood boards"],
          [`${plans.length}`, "room plans"],
          [checkPct === null ? "0" : `${checkPct}`, "checklist items done"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-3xl border border-line bg-linen p-6">
            <p className="font-display text-4xl text-ink">{value}</p>
            <p className="mt-1 text-sm uppercase tracking-wide text-cocoa">{label}</p>
          </div>
        ))}
      </div>

      <h2 id="saved" className="mt-12 font-display text-3xl text-ink">Saved inspiration</h2>
      {saved.length === 0 ? (
        <p className="mt-4 max-w-2xl leading-relaxed text-cocoa">
          Nothing saved yet. Use the Save inspiration button on any room, style or guide and it will appear here,
          stored only in this browser.
        </p>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((s) => (
            <li key={s.href} className="overflow-hidden rounded-3xl border border-line bg-linen">
              {s.image && <img src={s.image} alt={s.alt ?? s.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />}
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-clay">{s.kind}</p>
                <Link href={s.href} className="mt-1.5 block font-display text-xl text-ink hover:text-clay">{s.title}</Link>
                <button type="button" onClick={() => removeSaved(s.href)} className="mt-3 text-sm font-bold text-cocoa hover:text-clay">Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        <Link href="/tools/mood-board-creator" className="rounded-3xl border border-line bg-linen p-6 hover:border-brass">
          <p className="font-display text-2xl text-ink">Mood boards</p>
          <p className="mt-2 text-cocoa">{boards.length ? boards.map((b) => b.name).join(", ") : "Create your first board."}</p>
        </Link>
        <Link href="/tools/room-planner-2d" className="rounded-3xl border border-line bg-linen p-6 hover:border-brass">
          <p className="font-display text-2xl text-ink">Room plans</p>
          <p className="mt-2 text-cocoa">{plans.length ? plans.map((p) => p.name).join(", ") : "Plan a layout at real scale."}</p>
        </Link>
        <Link href="/tools/project-planner-checklists" className="rounded-3xl border border-line bg-linen p-6 hover:border-brass">
          <p className="font-display text-2xl text-ink">Project checklists</p>
          <p className="mt-2 text-cocoa">Plan in the right order, tick off finishing touches.</p>
        </Link>
      </div>

      <div className="mt-12 rounded-3xl border border-line bg-sand/50 p-6 sm:p-8">
        <h2 className="font-display text-2xl text-ink">Your data, your browser</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-cocoa">
          This dashboard phase stores everything locally in your browser. There is no server account yet,
          so nothing here is uploaded, tracked or shared. Export a copy any time, or delete everything in one click.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={exportAll} className="rounded-full bg-ink px-6 py-3 font-bold text-cream hover:bg-clay">Export my data (JSON)</button>
          <button type="button" onClick={deleteAll} className="rounded-full border border-line bg-linen px-6 py-3 font-bold text-ink hover:border-brass">Delete all local data</button>
        </div>
      </div>
    </div>
  );
}

export function AccountClient() {
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");
  useEffect(() => {
    try {
      const raw = localStorage.getItem("hd-profile");
      if (raw) { const p = JSON.parse(raw); setName(p.name ?? ""); setSavedName(p.name ?? ""); }
    } catch {}
  }, []);
  const save = () => {
    try { localStorage.setItem("hd-profile", JSON.stringify({ name: name.trim() })); } catch {}
    setSavedName(name.trim());
  };
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-3xl border border-line bg-linen p-6 sm:p-8">
        <h2 className="font-display text-2xl text-ink">Local profile</h2>
        <p className="mt-3 leading-relaxed text-cocoa">
          Real accounts with sign-in are on the roadmap and need an auth provider and database before they can
          exist honestly. Until then, your profile is a name stored only in this browser. No password is asked
          for or stored, here or anywhere on this site.
        </p>
        <label className="mt-6 block">
          <span className="text-sm font-semibold text-ink">Display name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ayesha"
            className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none placeholder:text-cocoa/50 focus:border-brass" />
        </label>
        <button type="button" onClick={save} className="mt-4 rounded-full bg-clay px-6 py-3 font-bold text-cream hover:bg-clay-deep">
          Save locally
        </button>
        {savedName && <p className="mt-4 text-cocoa" role="status">Hello, {savedName}. Your saved inspiration lives on your dashboard.</p>}
      </div>
      <div className="rounded-3xl bg-ink p-6 text-cream sm:p-8">
        <h2 className="font-display text-2xl">What works today</h2>
        <ul className="mt-5 space-y-3 leading-relaxed text-cream/85">
          <li>✓ Save inspiration from any guide</li>
          <li>✓ Mood boards with full create, edit and delete</li>
          <li>✓ 2D room plans, saved and exportable</li>
          <li>✓ Project checklists with progress</li>
          <li>✓ Export or delete all of your local data</li>
        </ul>
        <h2 className="mt-8 font-display text-2xl">What is pending</h2>
        <ul className="mt-5 space-y-3 leading-relaxed text-cream/85">
          <li>Sign-in across devices (needs auth provider)</li>
          <li>Cloud sync of boards and plans (needs database)</li>
          <li>Newsletter delivery (needs email provider)</li>
        </ul>
        <Link href="/dashboard" className="mt-8 inline-block rounded-full bg-cream px-6 py-3 font-bold text-ink hover:bg-sand">
          Go to my dashboard
        </Link>
      </div>
    </div>
  );
}

export function SearchClient({ index, initialQuery }: { index: SearchItem[]; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [kind, setKind] = useState("All");
  const kinds = useMemo(() => ["All", ...Array.from(new Set(index.map((i) => i.kind.split(" · ")[0])))], [index]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    return index
      .filter((i) => kind === "All" || i.kind.startsWith(kind))
      .map((i) => {
        if (!terms.length) return { item: i, score: 0 };
        const hay = `${i.title} ${i.kind} ${i.excerpt}`.toLowerCase();
        const score = terms.reduce((acc, t) => acc + (i.title.toLowerCase().includes(t) ? 3 : hay.includes(t) ? 1 : -10), 0);
        return { item: i, score };
      })
      .filter((r) => !terms.length || r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 60)
      .map((r) => r.item);
  }, [index, query, kind]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return index.filter((i) => i.title.toLowerCase().includes(q)).slice(0, 6);
  }, [index, query]);

  const popular = ["living room", "scandinavian", "rug size", "paint calculator", "small spaces", "gallery wall", "japandi", "budget"];

  return (
    <div>
      <div className="relative">
        <label className="sr-only" htmlFor="site-search">Search Home Decor</label>
        <input id="site-search" value={query} onChange={(e) => setQuery(e.target.value)} autoFocus
          placeholder="Search rooms, styles, guides, DIY, tools, glossary..."
          className="w-full rounded-full border border-line bg-linen px-6 py-4 text-lg text-ink outline-none placeholder:text-cocoa/50 focus:border-brass" />
        {suggestions.length > 0 && query.trim().length >= 2 && (
          <ul className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-3xl border border-line bg-linen shadow-2xl shadow-ink/10" aria-label="Suggestions">
            {suggestions.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="flex items-center justify-between gap-4 px-6 py-3.5 hover:bg-sand">
                  <span className="font-medium text-ink">{s.title}</span>
                  <span className="shrink-0 text-xs font-bold uppercase tracking-wide text-clay">{s.kind}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-cocoa">Popular:</span>
        {popular.map((p) => (
          <button key={p} type="button" onClick={() => setQuery(p)} className="rounded-full border border-line bg-linen px-4 py-1.5 text-sm font-semibold text-ink hover:border-brass">
            {p}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by type">
        {kinds.map((k) => (
          <button key={k} type="button" onClick={() => setKind(k)} aria-pressed={kind === k}
            className={`rounded-full px-4 py-2 text-sm font-bold ${kind === k ? "bg-clay text-cream" : "border border-line bg-linen text-ink hover:border-brass"}`}>
            {k}
          </button>
        ))}
      </div>
      <p className="mt-8 text-cocoa" aria-live="polite">
        {query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"} for "${query.trim()}"` : `Showing ${results.length} pages. Start typing to search ${index.length} real pages.`}
      </p>
      {results.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-line bg-linen p-10 text-center">
          <p className="font-display text-2xl text-ink">No matches for that search</p>
          <p className="mx-auto mt-2 max-w-md text-cocoa">Try a room name, a style, or a tool. Or start from the hubs below.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/rooms" className="rounded-full bg-clay px-6 py-3 font-bold text-cream">Browse rooms</Link>
            <Link href="/interior-design-styles" className="rounded-full border border-line px-6 py-3 font-bold text-ink">Browse styles</Link>
            <Link href="/tools" className="rounded-full border border-line px-6 py-3 font-bold text-ink">Free tools</Link>
          </div>
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((r) => (
            <li key={r.href + r.title}>
              <Link href={r.href} className="card-lift group block overflow-hidden rounded-3xl border border-line bg-linen">
                {r.image && (
                  <span className="img-zoom block aspect-[16/10] overflow-hidden">
                    <img src={r.image} alt={r.alt ?? r.title} loading="lazy" className="h-full w-full object-cover" />
                  </span>
                )}
                <span className="block p-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-clay">{r.kind}</span>
                  <span className="mt-1.5 block font-display text-xl leading-snug text-ink group-hover:text-clay">{r.title}</span>
                  <span className="mt-2 line-clamp-2 block text-sm leading-relaxed text-cocoa">{r.excerpt}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function GlossaryClient({ terms }: { terms: { term: string; slug: string; definition: string }[] }) {
  const [query, setQuery] = useState("");
  const filtered = terms.filter((t) =>
    `${t.term} ${t.definition}`.toLowerCase().includes(query.trim().toLowerCase()));
  const letters = Array.from(new Set(filtered.map((t) => t.term[0].toUpperCase())));
  return (
    <div>
      <label className="sr-only" htmlFor="glossary-search">Filter glossary terms</label>
      <input id="glossary-search" value={query} onChange={(e) => setQuery(e.target.value)}
        placeholder={`Filter ${terms.length} terms...`}
        className="w-full max-w-xl rounded-full border border-line bg-linen px-6 py-3.5 text-ink outline-none placeholder:text-cocoa/50 focus:border-brass" />
      <p className="mt-4 text-cocoa" aria-live="polite">{filtered.length} term{filtered.length === 1 ? "" : "s"}</p>
      {letters.map((letter) => (
        <section key={letter} className="mt-10">
          <h2 className="font-display text-3xl text-clay">{letter}</h2>
          <dl className="mt-4 grid gap-4 md:grid-cols-2">
            {filtered.filter((t) => t.term[0].toUpperCase() === letter).map((t) => (
              <div key={t.slug} id={t.slug} className="rounded-3xl border border-line bg-linen p-6">
                <dt>
                  <Link href={`/glossary/${t.slug}`} className="font-display text-xl text-ink hover:text-clay">{t.term}</Link>
                </dt>
                <dd className="mt-2 leading-relaxed text-cocoa">{t.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      {filtered.length === 0 && <p className="mt-8 text-cocoa">No terms match. Try a shorter word.</p>}
    </div>
  );
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "error" | "saved">("idle");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 10) {
      setState("error");
      return;
    }
    try {
      const existing = JSON.parse(localStorage.getItem("hd-contact-drafts") ?? "[]");
      localStorage.setItem("hd-contact-drafts", JSON.stringify([{ name, email, message, at: new Date().toISOString() }, ...existing]));
    } catch {}
    setState("saved");
  };
  const inputCls = "w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none placeholder:text-cocoa/50 focus:border-brass";
  if (state === "saved") {
    return (
      <div className="rounded-3xl border border-line bg-linen p-8">
        <p className="font-display text-2xl text-ink">Saved in this browser</p>
        <p className="mt-3 leading-relaxed text-cocoa">
          Thank you, {name}. Our contact inbox is not connected yet, so this message has been saved only in
          your browser and has not been sent. When the inbox goes live, this form will deliver for real and
          this notice will disappear.
        </p>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-linen p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold text-ink">Your name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className={`${inputCls} mt-1.5`} autoComplete="name" />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-ink">Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputCls} mt-1.5`} autoComplete="email" />
        </label>
      </div>
      <label className="mt-5 block">
        <span className="text-sm font-semibold text-ink">Message</span>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={6} className={`${inputCls} mt-1.5`}
          placeholder="A question, a correction, a room you are stuck on..." />
      </label>
      {state === "error" && <p className="mt-4 font-semibold text-clay" role="alert">Please add your name, a valid email, and a message of at least 10 characters.</p>}
      <button type="submit" className="mt-6 rounded-full bg-clay px-8 py-3.5 font-bold text-cream hover:bg-clay-deep">Send message</button>
      <p className="mt-4 text-sm leading-relaxed text-cocoa/70">
        Honest note: our contact inbox is not connected yet. Submitting saves your message in this browser only.
        We would rather tell you that than pretend it was delivered.
      </p>
    </form>
  );
}
