"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { tickerItems } from "@/lib/site";

interface NavItem { label: string; href: string }
export interface HeaderProps {
  rooms: NavItem[];
  styles: NavItem[];
  guides: NavItem[];
  tools: NavItem[];
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Home Decor, home">
      <svg width="40" height="40" viewBox="0 0 48 48" role="img" aria-label="Home Decor logo">
        <rect x="2" y="2" width="44" height="44" rx="12" fill="#242421" />
        <path d="M12 30 L24 15 L36 30" fill="none" stroke="#b5a899" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 30 V37 H31 V30" fill="none" stroke="#f7f5f0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="31" r="2.6" fill="#87917f" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[22px] font-semibold tracking-tight text-ink">Home Decor</span>
        <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.18em] text-clay">Inspire · Design · Make Home Beautiful</span>
      </span>
    </Link>
  );
}

function MegaMenu({ label, href, items, blurb }: { label: string; href: string; items: NavItem[]; blurb: string }) {
  return (
    <div className="group relative">
      <Link href={href} className="flex items-center gap-1 px-2.5 py-2 text-[13px] font-semibold text-ink hover:text-clay xl:px-3 xl:text-sm">
        {label}
        <span aria-hidden="true" className="text-[9px] text-brass transition-transform group-hover:rotate-180">▼</span>
      </Link>
      <div className="invisible absolute left-1/2 top-full z-50 w-[540px] max-w-[92vw] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="overflow-hidden rounded-3xl border border-line bg-linen shadow-2xl shadow-ink/15">
          <p className="border-b border-line bg-sand/60 px-7 py-4 font-display text-lg text-ink">{blurb}</p>
          <ul className="grid max-h-[55vh] grid-cols-2 gap-x-4 overflow-y-auto px-4 py-4">
            {items.map((item) => (
              <li key={item.href + item.label}>
                <Link href={item.href} className="block rounded-xl px-3 py-2.5 text-sm font-medium text-cocoa hover:bg-sand hover:text-clay focus:bg-sand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={href} className="block border-t border-line px-7 py-3.5 text-sm font-bold text-clay hover:bg-sand">
            View all {label.toLowerCase()} →
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Header({ rooms, styles, guides, tools }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); setSearchOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setOpen(false);
    }
  };

  const decorItems: NavItem[] = [
    { label: "Wall Decor", href: "/wall-decor" },
    { label: "Colors", href: "/colors" },
    { label: "Lighting", href: "/lighting" },
    { label: "Textiles", href: "/textiles" },
    { label: "Home Accessories", href: "/home-accessories" },
    { label: "Flooring and Surfaces", href: "/flooring-and-surfaces" },
    { label: "Kitchen and Dining", href: "/kitchen-and-dining" },
    { label: "Bathroom Design", href: "/bathroom-design" },
    { label: "Seasonal Decor", href: "/seasonal-decor" },
    { label: "Luxury Home Decor", href: "/luxury-home-decor" },
  ];
  const diyItems: NavItem[] = [
    { label: "Home Improvement Wing", href: "/home-improvement" },
    { label: "Renovation", href: "/home-improvement/renovation" },
    { label: "Home Maintenance", href: "/home-improvement/home-maintenance" },
    { label: "Home Repairs", href: "/home-improvement/home-repairs" },
    { label: "Energy Efficiency", href: "/home-improvement/energy-efficiency" },
    { label: "DIY Home Improvement", href: "/diy-home-improvement" },
    { label: "Home Renovation", href: "/home-renovation" },
    { label: "Home Transformations", href: "/home-transformations" },
    { label: "Sustainable Homes", href: "/sustainable-homes" },
    { label: "Home Organization", href: "/home-organization" },
    { label: "Small Spaces", href: "/small-spaces" },
  ];
  const outdoorItems: NavItem[] = [
    { label: "Outdoor Living", href: "/outdoor-living" },
    { label: "Outdoor and Patio Room Guide", href: "/rooms/outdoor-patio" },
    { label: "Seasonal Decor", href: "/seasonal-decor" },
    { label: "Balcony Garden Makeover (DIY)", href: "/diy-home-improvement/balcony-garden-makeover" },
    { label: "Choosing Outdoor Furniture", href: "/buying-guides/how-to-choose-outdoor-furniture" },
  ];
  const furnitureItems: NavItem[] = [
    { label: "Furniture Hub", href: "/furniture" },
    { label: "Choosing a Sofa", href: "/buying-guides/how-to-choose-a-sofa" },
    { label: "Choosing Dining Chairs", href: "/buying-guides/how-to-choose-dining-chairs" },
    { label: "Choosing a Desk", href: "/buying-guides/how-to-choose-a-desk" },
    { label: "Choosing Storage Furniture", href: "/buying-guides/how-to-choose-storage-furniture" },
    { label: "Furniture Arrangement Guide", href: "/blog/furniture-arrangement-guide" },
    { label: "Sofa Placement Guide", href: "/blog/sofa-placement-guide" },
    { label: "2D Room Planner", href: "/tools/room-planner-2d" },
  ];
  const ideasItems: NavItem[] = [
    { label: "Blog and Guides", href: "/blog" },
    { label: "Home Improvement Guides", href: "/home-improvement/articles" },
    { label: "Home Decor Ideas", href: "/home-decor" },
    { label: "Buying Guides", href: "/buying-guides" },
    { label: "Design Education", href: "/design-education" },
    { label: "Decor Trends", href: "/decor-trends" },
    { label: "Decor by Budget", href: "/home-decor-by-budget" },
    { label: "Decor by Country", href: "/home-decor-by-country" },
    { label: "Glossary", href: "/glossary" },
    { label: "FAQs", href: "/faqs" },
    ...guides.slice(0, 4),
  ];

  const mobileSections: { label: string; href: string; items: NavItem[] }[] = [
    { label: "Rooms", href: "/rooms", items: rooms },
    { label: "Styles", href: "/interior-design-styles", items: styles },
    { label: "Furniture", href: "/furniture", items: furnitureItems },
    { label: "Decor", href: "/home-decor", items: decorItems },
    { label: "DIY and Renovation", href: "/diy-home-improvement", items: diyItems },
    { label: "Outdoor", href: "/outdoor-living", items: outdoorItems },
    { label: "Ideas and Guides", href: "/blog", items: ideasItems },
    { label: "Tools", href: "/tools", items: tools },
  ];

  const iconBtn = "flex h-10 w-10 items-center justify-center rounded-full border border-line bg-linen text-ink hover:border-brass hover:text-clay";

  return (
    <header className="sticky top-0 z-40">
      <div className="marquee overflow-hidden bg-ink py-2 text-cream">
        <div className="marquee-track flex w-max items-center gap-10 pr-10 text-[11px] font-bold uppercase tracking-[0.22em]">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              {item} <span className="text-brass" aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="border-b border-line bg-cream/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <Logo />
          <nav className="hidden items-center lg:flex" aria-label="Primary">
            <Link href="/" className="px-2.5 py-2 text-[13px] font-semibold text-ink hover:text-clay xl:px-3 xl:text-sm">Home</Link>
            <MegaMenu label="Rooms" href="/rooms" items={rooms} blurb="Room by room, done properly" />
            <MegaMenu label="Styles" href="/interior-design-styles" items={styles} blurb="Find the style that feels like you" />
            <MegaMenu label="Furniture" href="/furniture" items={furnitureItems} blurb="Choose furniture with confidence" />
            <MegaMenu label="Decor" href="/home-decor" items={decorItems} blurb="The layers that finish a room" />
            <MegaMenu label="DIY and Renovation" href="/diy-home-improvement" items={diyItems} blurb="Transform it yourself, safely" />
            <MegaMenu label="Outdoor" href="/outdoor-living" items={outdoorItems} blurb="Rooms without roofs" />
            <MegaMenu label="Ideas and Guides" href="/blog" items={ideasItems} blurb="Ideas, guides and design education" />
            <MegaMenu label="Tools" href="/tools" items={tools} blurb="Free planning tools, no sign-up" />
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setSearchOpen((v) => !v)} aria-label="Search Home Decor" aria-expanded={searchOpen} className={iconBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" /><path d="M20 20 L16.5 16.5" />
              </svg>
            </button>
            <Link href="/dashboard" aria-label="Saved inspiration" title="Saved inspiration" className={iconBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 3 H18 V21 L12 16 L6 21 Z" />
              </svg>
            </Link>
            <Link href="/account" aria-label="Account" title="Account" className={iconBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" /><path d="M4 21 C5 16 8.5 14 12 14 C15.5 14 19 16 20 21" />
              </svg>
            </Link>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open} className={`${iconBtn} lg:hidden`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M5 5 L19 19 M19 5 L5 19" /> : <path d="M4 7 H20 M4 12 H20 M4 17 H20" />}
              </svg>
            </button>
          </div>
        </div>
        {searchOpen && (
          <form onSubmit={submitSearch} className="border-t border-line bg-linen px-4 py-4 sm:px-6">
            <div className="mx-auto flex max-w-3xl gap-3">
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search rooms, styles, guides, tools..."
                aria-label="Search query"
                className="w-full rounded-full border border-line bg-cream px-5 py-3 text-ink outline-none placeholder:text-cocoa/50 focus:border-brass"
              />
              <button type="submit" className="shrink-0 rounded-full bg-ink px-6 py-3 font-bold text-cream hover:bg-clay">Search</button>
            </div>
          </form>
        )}
        {open && (
          <nav className="max-h-[75vh] overflow-y-auto border-t border-line bg-linen px-4 py-4 lg:hidden" aria-label="Mobile">
            <Link href="/" onClick={() => setOpen(false)} className="block border-b border-line py-3.5 font-display text-lg text-ink">Home</Link>
            {mobileSections.map((section) => (
              <details key={section.label} className="faq border-b border-line last:border-0">
                <summary className="flex items-center justify-between py-3.5 font-display text-lg text-ink">
                  {section.label}
                  <span className="faq-plus text-xl text-brass" aria-hidden="true">+</span>
                </summary>
                <ul className="pb-4">
                  <li><Link href={section.href} onClick={() => setOpen(false)} className="block py-2 font-bold text-clay">All {section.label.toLowerCase()}</Link></li>
                  {section.items.map((item) => (
                    <li key={item.href + item.label}>
                      <Link href={item.href} onClick={() => setOpen(false)} className="block py-2 text-cocoa">{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <div className="flex flex-wrap gap-6 py-4 font-semibold text-ink">
              <Link href="/glossary" onClick={() => setOpen(false)}>Glossary</Link>
              <Link href="/faqs" onClick={() => setOpen(false)}>FAQs</Link>
              <Link href="/account" onClick={() => setOpen(false)}>Account</Link>
              <Link href="/dashboard" onClick={() => setOpen(false)}>Saved</Link>
              <Link href="/about" onClick={() => setOpen(false)}>About</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
