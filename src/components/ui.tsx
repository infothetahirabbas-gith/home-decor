"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import type { Faq, Swatch } from "@/data/types";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{shown}{suffix}</span>;
}

export function Breadcrumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs tracking-wide text-cocoa/70">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link href="/" className="hover:text-clay">Home</Link></li>
        {trail.map((t, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <span aria-hidden="true" className="text-brass">/</span>
            {t.href ? <Link href={t.href} className="hover:text-clay">{t.label}</Link> : <span className="text-ink font-medium">{t.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-clay">
      <span className="h-px w-10 bg-brass" aria-hidden="true" />
      {children}
    </p>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details key={f.q} className="faq group">
          <summary className="flex items-center justify-between gap-4 py-5 font-display text-lg text-ink hover:text-clay">
            {f.q}
            <span className="faq-plus shrink-0 text-2xl leading-none text-brass" aria-hidden="true">+</span>
          </summary>
          <p className="pb-6 pr-10 leading-relaxed text-cocoa">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PaletteRow({ palette, label = "Palette" }: { palette: Swatch[]; label?: string }) {
  const [copied, setCopied] = useState("");
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">{label}</p>
      <div className="mt-4 grid grid-cols-5 overflow-hidden rounded-2xl border border-line">
        {palette.map((s) => (
          <button
            key={s.hex + s.name}
            type="button"
            title={`Copy ${s.hex}`}
            onClick={() => { navigator.clipboard?.writeText(s.hex).catch(() => {}); setCopied(s.hex); }}
            className="group text-left"
          >
            <span className="block h-20 sm:h-24" style={{ background: s.hex }} />
            <span className="block bg-linen px-2.5 py-2">
              <span className="block truncate text-xs font-semibold text-ink">{s.name}</span>
              <span className="block text-[11px] uppercase tracking-wide text-cocoa/70">
                {copied === s.hex ? "Copied" : s.hex}
              </span>
            </span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-cocoa/60">Tap a swatch to copy its hex code.</p>
    </div>
  );
}

export function ChecklistBox({ title, items }: { title: string; items: string[] }) {
  return (
    <aside className="rounded-3xl border border-line bg-linen p-6 sm:p-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">Checklist</p>
      <h3 className="mt-2 font-display text-2xl text-ink">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed text-cocoa">
            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/25 text-[11px] font-bold text-olive" aria-hidden="true">✓</span>
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function BodyText({ body }: { body: string }) {
  const cells = (line: string) => line.slice(1, -1).split("|").map((c) => c.trim());
  const parts: ({ kind: "p"; text: string } | { kind: "table"; lines: string[] })[] = [];
  for (const block of body.split(/\n\n+/)) {
    let text: string[] = [];
    let table: string[] = [];
    const flushText = () => { if (text.length) parts.push({ kind: "p", text: text.join(" ") }); text = []; };
    const flushTable = () => {
      if (table.length >= 3 && /^\|[\s:|-]+\|$/.test(table[1])) parts.push({ kind: "table", lines: table });
      else if (table.length) parts.push({ kind: "p", text: table.join(" ") });
      table = [];
    };
    for (const raw of block.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith("|") && line.endsWith("|")) { flushText(); table.push(line); }
      else { flushTable(); text.push(line); }
    }
    flushText(); flushTable();
  }
  return (
    <>
      {parts.map((part, i) => {
        if (part.kind === "p") {
          return <p key={i} className="mt-4 leading-[1.85] text-cocoa first:mt-0">{part.text}</p>;
        }
        const head = cells(part.lines[0]);
        const rows = part.lines.slice(2).map(cells);
        return (
          <div key={i} className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[480px] border-collapse text-left text-base">
              <thead>
                <tr className="border-b border-line bg-linen">
                  {head.map((h, j) => (
                    <th key={j} scope="col" className="px-4 py-3 font-semibold text-ink">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, r) => (
                  <tr key={r} className="border-b border-line last:border-0">
                    {row.map((cell, c) =>
                      c === 0 ? (
                        <th key={c} scope="row" className="px-4 py-3 font-semibold text-ink">{cell}</th>
                      ) : (
                        <td key={c} className="px-4 py-3 leading-relaxed text-cocoa">{cell}</td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </>
  );
}
