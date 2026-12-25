import Link from "next/link";
import type { Article } from "@/data/types";
import type { Guide } from "@/lib/content";
import type { ToolInfo } from "@/lib/site";

export function GenericCard({ href, image, alt, kicker, title, excerpt, tall = false }: {
  href: string; image: string; alt: string; kicker: string; title: string; excerpt: string; tall?: boolean;
}) {
  return (
    <Link href={href} className="card-lift group block overflow-hidden rounded-3xl border border-line bg-linen">
      <span className={`img-zoom relative block overflow-hidden ${tall ? "aspect-[4/5]" : "aspect-[16/10]"}`}>
        <img src={image} alt={alt} loading="lazy" className="h-full w-full object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-80" aria-hidden="true" />
        <span className="absolute left-4 top-4 rounded-full bg-cream/92 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-clay-deep">
          {kicker}
        </span>
      </span>
      <span className="block p-6">
        <span className="block font-display text-2xl leading-snug text-ink group-hover:text-clay">{title}</span>
        <span className="mt-2 line-clamp-3 block leading-relaxed text-cocoa">{excerpt}</span>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-clay">
          Explore <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </span>
    </Link>
  );
}

export function RoomCard({ room, tall = false }: { room: Guide; tall?: boolean }) {
  return <GenericCard href={`/rooms/${room.slug}`} image={room.image} alt={room.alt} kicker="Room guide" title={room.name} excerpt={room.tagline + ". " + room.excerpt} tall={tall} />;
}

export function StyleCard({ style, tall = false }: { style: Guide; tall?: boolean }) {
  return (
    <span className="block">
      <GenericCard href={`/interior-design-styles/${style.slug}`} image={style.image} alt={style.alt} kicker="Style guide" title={style.name} excerpt={style.tagline + ". " + style.excerpt} tall={tall} />
      <span className="mt-3 flex overflow-hidden rounded-full border border-line" aria-hidden="true">
        {style.palette.map((s) => (
          <span key={s.hex + s.name} className="h-2.5 flex-1" style={{ background: s.hex }} />
        ))}
      </span>
    </span>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return <GenericCard href={`/blog/${article.slug}`} image={article.image} alt={article.alt} kicker={`${article.category} · ${article.readMinutes} min read`} title={article.title} excerpt={article.excerpt} />;
}

export function ToolCard({ tool }: { tool: ToolInfo }) {
  return <GenericCard href={`/tools/${tool.slug}`} image={tool.image} alt={tool.alt} kicker={tool.group} title={tool.name} excerpt={tool.tagline + ". " + tool.excerpt} />;
}
