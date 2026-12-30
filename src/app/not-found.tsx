import type { Metadata } from "next";
export const metadata: Metadata = { title: "Page not found | Home Decor", description: "The requested page could not be found on Home Decor. Search rooms, styles and guides, or return home.", robots: { index: false, follow: true } };
import Link from "next/link";
import { Container } from "@/components/templates";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-clay">404</p>
      <h1 className="mx-auto mt-4 max-w-2xl font-display text-5xl leading-tight text-ink sm:text-6xl">
        This room does not exist yet
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cocoa">
        The page you are looking for may have moved, or it is still on our roadmap.
        Search the site or start from a hub below.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/search" className="rounded-full bg-clay px-7 py-3.5 font-bold text-cream hover:bg-clay-deep">Search Home Decor</Link>
        <Link href="/rooms" className="rounded-full border border-line bg-linen px-7 py-3.5 font-bold text-ink hover:border-brass">Browse rooms</Link>
        <Link href="/interior-design-styles" className="rounded-full border border-line bg-linen px-7 py-3.5 font-bold text-ink hover:border-brass">Browse styles</Link>
        <Link href="/" className="rounded-full border border-line bg-linen px-7 py-3.5 font-bold text-ink hover:border-brass">Home</Link>
      </div>
    </Container>
  );
}
