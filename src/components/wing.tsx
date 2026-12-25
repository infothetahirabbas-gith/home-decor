"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const wingNav: { label: string; href: string }[] = [
  { label: "Home", href: "/home-improvement" },
  { label: "Renovation", href: "/home-improvement/renovation" },
  { label: "DIY Projects", href: "/home-improvement/diy-projects" },
  { label: "Interior Improvement", href: "/home-improvement/interior-improvement" },
  { label: "Exterior Improvement", href: "/home-improvement/exterior-improvement" },
  { label: "Home Maintenance", href: "/home-improvement/home-maintenance" },
  { label: "Repairs", href: "/home-improvement/home-repairs" },
  { label: "Kitchen and Bathroom", href: "/home-improvement/kitchen-improvement" },
  { label: "Flooring", href: "/home-improvement/flooring" },
  { label: "Painting", href: "/home-improvement/painting-and-wall-treatments" },
  { label: "Landscaping", href: "/home-improvement/landscaping-and-outdoor-living" },
  { label: "Tools and Materials", href: "/home-improvement/tools-and-equipment" },
  { label: "Home Safety", href: "/home-improvement/home-safety-and-accessibility" },
  { label: "Energy Efficiency", href: "/home-improvement/energy-efficiency" },
  { label: "Guides", href: "/home-improvement/articles" },
];

export function WingSubNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Home Improvement wing" className="no-print sticky top-[104px] z-30 border-b border-line bg-forest text-cream lg:top-[112px]">
      <div className="mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
        <span className="mr-2 hidden shrink-0 items-center text-[11px] font-bold uppercase tracking-[0.24em] text-sage-light md:flex">
          Home Improvement
        </span>
        {wingNav.map((item) => {
          const active = pathname === item.href || (item.href !== "/home-improvement" && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${active ? "bg-cream text-forest" : "text-cream/85 hover:bg-cream/10 hover:text-cream"}`}>
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function AdContainer({ slot }: { slot: "header" | "in-content" | "sidebar" | "article-end" }) {
  return (
    <aside aria-label="Advertisement placeholder" data-ad-slot={slot}
      className="no-print flex min-h-[90px] items-center justify-center rounded-3xl border border-dashed border-line bg-softgrey/60 px-6 py-5 text-center">
      <p className="text-xs leading-relaxed text-cocoa/70">
        <span className="block text-[10px] font-bold uppercase tracking-[0.28em]">Advertisement</span>
        Ad space reserved ({slot}). Inactive until a real publisher ID is connected. No ads are served here today.
      </p>
    </aside>
  );
}

export function ReadingProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setPct(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="no-print fixed inset-x-0 top-0 z-50 h-1 bg-transparent" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemax={100} aria-label="Reading progress">
      <div className="h-full bg-forest transition-[width] duration-150" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="no-print fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-forest font-bold text-cream shadow-2xl hover:bg-clay">
      ↑
    </button>
  );
}

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()}
      className="no-print rounded-full border border-line bg-linen px-5 py-2.5 text-sm font-bold text-ink hover:border-brass">
      Print article
    </button>
  );
}
