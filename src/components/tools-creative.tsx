"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

/* ---------------- Style Finder Quiz ---------------- */

const quiz: { q: string; options: { label: string; styles: string[] }[] }[] = [
  {
    q: "Pick a colour palette you could live with every day",
    options: [
      { label: "Warm whites, pale wood, soft grey", styles: ["scandinavian", "japandi"] },
      { label: "Clean white, black accents, one bold colour", styles: ["modern", "minimalist"] },
      { label: "Terracotta, ochre, deep green, layered patterns", styles: ["bohemian", "eclectic"] },
      { label: "Sand, sea blue, weathered white", styles: ["coastal", "farmhouse"] },
    ],
  },
  {
    q: "Your ideal sofa is...",
    options: [
      { label: "Low, linen, feather-soft cushions", styles: ["scandinavian", "organic-modern"] },
      { label: "Structured, tailored, nothing extra", styles: ["minimalist", "modern"] },
      { label: "Vintage leather with a story", styles: ["industrial", "eclectic"] },
      { label: "Deep, plush, made for movie nights", styles: ["luxury", "traditional"] },
    ],
  },
  {
    q: "How do you feel about ornament?",
    options: [
      { label: "Almost none. Space itself is the decoration", styles: ["minimalist", "japandi"] },
      { label: "A few meaningful objects, beautifully placed", styles: ["scandinavian", "organic-modern"] },
      { label: "Shelves full of finds, art and plants", styles: ["bohemian", "eclectic"] },
      { label: "Classic details: mouldings, brass, framed art", styles: ["traditional", "luxury"] },
    ],
  },
  {
    q: "Pick a material pairing",
    options: [
      { label: "Oak and wool", styles: ["scandinavian", "farmhouse"] },
      { label: "Concrete and black steel", styles: ["industrial", "modern"] },
      { label: "Rattan and cotton", styles: ["bohemian", "coastal"] },
      { label: "Marble and brushed brass", styles: ["luxury", "traditional"] },
    ],
  },
  {
    q: "Your home should feel most like...",
    options: [
      { label: "A calm retreat from a busy world", styles: ["japandi", "minimalist"] },
      { label: "A light-filled family hub", styles: ["farmhouse", "scandinavian"] },
      { label: "A gallery of your travels and taste", styles: ["eclectic", "bohemian"] },
      { label: "A boutique hotel you never check out of", styles: ["luxury", "modern"] },
    ],
  },
  {
    q: "Choose a weekend at home",
    options: [
      { label: "Tea, a book, morning light, no clutter", styles: ["japandi", "scandinavian"] },
      { label: "Cooking for friends around a big table", styles: ["farmhouse", "traditional"] },
      { label: "Rearranging shelves and hunting flea markets", styles: ["eclectic", "bohemian"] },
      { label: "Everything in its place, then total switch-off", styles: ["minimalist", "modern"] },
    ],
  },
];

const styleNames: Record<string, string> = {
  scandinavian: "Scandinavian", japandi: "Japandi", modern: "Modern", minimalist: "Minimalist",
  bohemian: "Bohemian", eclectic: "Eclectic", coastal: "Coastal", farmhouse: "Farmhouse",
  industrial: "Industrial", luxury: "Modern Luxury", traditional: "Traditional", "organic-modern": "Organic Modern",
};

export function StyleFinderQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const done = answers.length >= quiz.length;
  const result = useMemo(() => {
    if (!done) return null;
    const scores: Record<string, number> = {};
    answers.forEach((a, i) => quiz[i].options[a].styles.forEach((s, rank) => {
      scores[s] = (scores[s] ?? 0) + (rank === 0 ? 2 : 1);
    }));
    return Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 3);
  }, [answers, done]);

  if (done && result) {
    const [top, ...rest] = result;
    return (
      <div className="rounded-3xl border border-line bg-linen p-6 sm:p-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">Your suggested direction</p>
        <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{styleNames[top[0]] ?? top[0]}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-cocoa">
          Based on your six answers, this style family fits your instincts best. Treat it as a starting
          point for exploration, not a label: most real homes blend two or three styles.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/interior-design-styles/${top[0]}`} className="rounded-full bg-clay px-7 py-3.5 font-bold text-cream hover:bg-clay-deep">
            Explore the {styleNames[top[0]]} guide
          </Link>
          <button type="button" onClick={() => setAnswers([])} className="rounded-full border border-line px-7 py-3.5 font-bold text-ink hover:border-brass">
            Retake the quiz
          </button>
        </div>
        {rest.length > 0 && (
          <p className="mt-8 text-cocoa">
            Also close:{" "}
            {rest.map(([slug]) => (
              <Link key={slug} href={`/interior-design-styles/${slug}`} className="mr-3 font-bold text-clay hover:underline">
                {styleNames[slug] ?? slug}
              </Link>
            ))}
          </p>
        )}
      </div>
    );
  }

  const current = quiz[answers.length];
  return (
    <div className="rounded-3xl border border-line bg-linen p-6 sm:p-10">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">
          Question {answers.length + 1} of {quiz.length}
        </p>
        {answers.length > 0 && (
          <button type="button" onClick={() => setAnswers(answers.slice(0, -1))} className="text-sm font-bold text-cocoa hover:text-clay">
            ← Back
          </button>
        )}
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-sand" role="progressbar" aria-valuenow={answers.length} aria-valuemax={quiz.length}>
        <div className="h-full bg-clay transition-all" style={{ width: `${(answers.length / quiz.length) * 100}%` }} />
      </div>
      <h2 className="mt-8 font-display text-3xl text-ink">{current.q}</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {current.options.map((opt, i) => (
          <button key={opt.label} type="button" onClick={() => setAnswers([...answers, i])}
            className="rounded-2xl border border-line bg-cream px-6 py-5 text-left font-medium text-ink transition hover:border-brass hover:bg-sand">
            {opt.label}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-cocoa/70">A suggestion engine based on your stated preferences. It does not read your personality.</p>
    </div>
  );
}

/* ---------------- Mood Board Creator ---------------- */

const boardImages = [
  "photo-1616486338812-3dadae4b4ace", "photo-1618221195710-dd6b41faaea6", "photo-1586023492125-27b2c045efd7",
  "photo-1567016432779-094069958ea5", "photo-1556912167-f556f1f39fdf", "photo-1620626011761-996317b8d101",
  "photo-1598928506311-c55ded91a20c", "photo-1522708323590-d24dbb6b0267", "photo-1505693416388-ac5ce068fe85",
  "photo-1493809842364-78817add7ffb", "photo-1554995207-c18c203602cb", "photo-1513519245088-0e12902e5a38",
  "photo-1416879595882-3373a0480b5b", "photo-1507473885765-e6ed057f782c", "photo-1615874959474-d609969a20ed",
  "photo-1592078615290-033ee584e267", "photo-1533090161767-e6ffed986c88", "photo-1600210492486-724fe5c67fb0",
].map((id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=75`);

interface Board {
  id: string; name: string; room: string; colors: string[];
  images: string[]; tags: string[]; notes: string;
}

const LS_BOARDS = "hd-mood-boards";

export function MoodBoardCreator() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [tagInput, setTagInput] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_BOARDS);
      if (raw) {
        const parsed = JSON.parse(raw) as Board[];
        setBoards(parsed);
        if (parsed[0]) setActiveId(parsed[0].id);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) try { localStorage.setItem(LS_BOARDS, JSON.stringify(boards)); } catch {}
  }, [boards, loaded]);

  const active = boards.find((b) => b.id === activeId);
  const update = (patch: Partial<Board>) =>
    setBoards(boards.map((b) => (b.id === activeId ? { ...b, ...patch } : b)));

  const create = () => {
    const board: Board = {
      id: `board-${Date.now()}`, name: "My mood board", room: "Living room",
      colors: ["#F7F5F0", "#B5A899", "#87917F", "#454B3B", "#242421"],
      images: [], tags: [], notes: "",
    };
    setBoards([board, ...boards]);
    setActiveId(board.id);
  };

  const remove = (id: string) => {
    const next = boards.filter((b) => b.id !== id);
    setBoards(next);
    if (activeId === id) setActiveId(next[0]?.id ?? "");
  };

  const moveImage = (index: number, dir: -1 | 1) => {
    if (!active) return;
    const images = [...active.images];
    const target = index + dir;
    if (target < 0 || target >= images.length) return;
    [images[index], images[target]] = [images[target], images[index]];
    update({ images });
  };

  const exportBoard = () => {
    if (!active) return;
    const blob = new Blob([JSON.stringify(active, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${active.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const inputCls = "w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none focus:border-brass";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={create} className="rounded-full bg-clay px-6 py-3 font-bold text-cream hover:bg-clay-deep">
          + New mood board
        </button>
        {boards.map((b) => (
          <span key={b.id} className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${b.id === activeId ? "border-clay bg-sand text-ink" : "border-line bg-linen text-cocoa"}`}>
            <button type="button" onClick={() => setActiveId(b.id)}>{b.name}</button>
            <button type="button" onClick={() => remove(b.id)} aria-label={`Delete ${b.name}`} className="text-cocoa/60 hover:text-clay">✕</button>
          </span>
        ))}
      </div>
      <p className="mt-3 text-sm text-cocoa/70">Boards are saved privately in this browser (localStorage). No account, nothing uploaded.</p>

      {!active ? (
        <div className="mt-8 rounded-3xl border border-dashed border-line bg-linen p-10 text-center">
          <p className="font-display text-2xl text-ink">No mood board yet</p>
          <p className="mx-auto mt-2 max-w-md text-cocoa">Create one, then add images, colours, materials and notes until the room in your head is on the screen.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[360px_1fr]">
          <div className="space-y-6 rounded-3xl border border-line bg-linen p-6">
            <label className="block">
              <span className="text-sm font-semibold text-ink">Board name</span>
              <input value={active.name} onChange={(e) => update({ name: e.target.value })} className={`${inputCls} mt-1.5`} />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-ink">Room</span>
              <select value={active.room} onChange={(e) => update({ room: e.target.value })} className={`${inputCls} mt-1.5`}>
                {["Living room", "Bedroom", "Kitchen", "Bathroom", "Dining room", "Home office", "Entryway", "Kids room", "Outdoor"].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <div>
              <p className="text-sm font-semibold text-ink">Colours</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {active.colors.map((c, i) => (
                  <span key={i} className="flex items-center gap-1">
                    <input type="color" value={c} aria-label={`Colour ${i + 1}`}
                      onChange={(e) => { const colors = [...active.colors]; colors[i] = e.target.value.toUpperCase(); update({ colors }); }}
                      className="h-11 w-12 cursor-pointer rounded-lg border border-line bg-cream p-0.5" />
                    <button type="button" aria-label="Remove colour" onClick={() => update({ colors: active.colors.filter((_, j) => j !== i) })} className="text-cocoa/60 hover:text-clay">✕</button>
                  </span>
                ))}
                <button type="button" onClick={() => update({ colors: [...active.colors, "#B5A899"] })}
                  className="h-11 rounded-lg border border-dashed border-line px-3 text-sm font-bold text-cocoa hover:border-brass">+ Add</button>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Furniture, textures and materials</p>
              <form className="mt-2 flex gap-2" onSubmit={(e) => {
                e.preventDefault();
                if (tagInput.trim()) { update({ tags: [...active.tags, tagInput.trim()] }); setTagInput(""); }
              }}>
                <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} placeholder="e.g. boucle, oak, linen" className={inputCls} aria-label="Add material or furniture note" />
                <button type="submit" className="shrink-0 rounded-xl bg-ink px-4 font-bold text-cream">Add</button>
              </form>
              <div className="mt-3 flex flex-wrap gap-2">
                {active.tags.map((t, i) => (
                  <span key={i} className="flex items-center gap-2 rounded-full bg-sand px-3 py-1.5 text-sm text-ink">
                    {t}
                    <button type="button" aria-label={`Remove ${t}`} onClick={() => update({ tags: active.tags.filter((_, j) => j !== i) })} className="text-cocoa/60 hover:text-clay">✕</button>
                  </span>
                ))}
              </div>
            </div>
            <label className="block">
              <span className="text-sm font-semibold text-ink">Notes</span>
              <textarea value={active.notes} onChange={(e) => update({ notes: e.target.value })} rows={4}
                placeholder="What should this room feel like? What must stay, what must go?" className={`${inputCls} mt-1.5`} />
            </label>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={exportBoard} className="rounded-full border border-line px-5 py-2.5 text-sm font-bold text-ink hover:border-brass">Export JSON</button>
              <button type="button" onClick={() => window.print()} className="rounded-full border border-line px-5 py-2.5 text-sm font-bold text-ink hover:border-brass">Print board</button>
            </div>
          </div>

          <div>
            <div className="rounded-3xl border border-line bg-linen p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">{active.room}</p>
              <h2 className="mt-2 font-display text-3xl text-ink">{active.name}</h2>
              <div className="mt-4 flex overflow-hidden rounded-2xl border border-line">
                {active.colors.map((c, i) => (
                  <span key={i} className="flex h-16 flex-1 items-end p-2 text-[10px] font-bold uppercase" style={{ background: c, color: "#242421" }}>
                    <span className="rounded bg-white/70 px-1">{c}</span>
                  </span>
                ))}
              </div>
              {active.images.length === 0 ? (
                <p className="mt-6 text-cocoa">Add images from the library below. Use the arrows on each image to rearrange the board.</p>
              ) : (
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {active.images.map((src, i) => (
                    <figure key={src + i} className="group relative overflow-hidden rounded-2xl">
                      <img src={src} alt={`Mood board inspiration ${i + 1} for ${active.room}`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                      <figcaption className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/70 px-2 py-1.5 text-xs font-bold text-cream">
                        <span>
                          <button type="button" onClick={() => moveImage(i, -1)} aria-label="Move earlier" className="px-1.5">←</button>
                          <button type="button" onClick={() => moveImage(i, 1)} aria-label="Move later" className="px-1.5">→</button>
                        </span>
                        <button type="button" onClick={() => update({ images: active.images.filter((_, j) => j !== i) })} aria-label="Remove image" className="px-1.5">✕</button>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {active.tags.length > 0 && <p className="mt-6 text-cocoa"><strong className="text-ink">Materials and pieces:</strong> {active.tags.join(", ")}</p>}
              {active.notes && <p className="mt-3 leading-relaxed text-cocoa">{active.notes}</p>}
            </div>
            <h3 className="mt-8 font-display text-xl text-ink">Image library</h3>
            <p className="mt-1 text-sm text-cocoa">Photography via Unsplash. Click to add or remove.</p>
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {boardImages.map((src) => {
                const selected = active.images.includes(src);
                return (
                  <button key={src} type="button" aria-pressed={selected}
                    onClick={() => update({ images: selected ? active.images.filter((s) => s !== src) : [...active.images, src] })}
                    className={`overflow-hidden rounded-xl border-2 ${selected ? "border-clay" : "border-transparent"}`}>
                    <img src={src} alt="Interior inspiration thumbnail" loading="lazy" className="aspect-square w-full object-cover" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- 2D Room Planner ---------------- */

interface Piece { id: string; label: string; w: number; d: number; x: number; y: number; color: string }
interface Opening { id: string; kind: "door" | "window"; wall: "top" | "bottom" | "left" | "right"; pos: number }

const piecePresets: { label: string; w: number; d: number; color: string }[] = [
  { label: "Sofa", w: 2.2, d: 0.95, color: "#87917F" },
  { label: "Armchair", w: 0.85, d: 0.85, color: "#B5A899" },
  { label: "Coffee table", w: 1.2, d: 0.6, color: "#A08C6A" },
  { label: "Dining table", w: 1.8, d: 0.9, color: "#454B3B" },
  { label: "Bed", w: 1.6, d: 2.0, color: "#8CA3B8" },
  { label: "Desk", w: 1.4, d: 0.7, color: "#6B7F5E" },
  { label: "Wardrobe", w: 1.8, d: 0.6, color: "#7A6A58" },
  { label: "Rug", w: 2.3, d: 1.6, color: "#E8E0D5" },
  { label: "Bookshelf", w: 1.0, d: 0.35, color: "#5C554B" },
  { label: "TV unit", w: 1.8, d: 0.45, color: "#242421" },
];

const LS_PLANS = "hd-room-plans";

export function RoomPlanner2D() {
  const [roomW, setRoomW] = useState(5);
  const [roomD, setRoomD] = useState(4);
  const [shape, setShape] = useState<"rectangle" | "l-shape">("rectangle");
  const [pieces, setPieces] = useState<Piece[]>([
    { id: "p1", label: "Rug", w: 2.3, d: 1.6, x: 1.35, y: 1.6, color: "#E8E0D5" },
    { id: "p2", label: "Sofa", w: 2.2, d: 0.95, x: 1.4, y: 2.9, color: "#87917F" },
    { id: "p3", label: "Coffee table", w: 1.2, d: 0.6, x: 1.9, y: 2.0, color: "#A08C6A" },
  ]);
  const [openings, setOpenings] = useState<Opening[]>([
    { id: "o1", kind: "window", wall: "top", pos: 50 },
    { id: "o2", kind: "door", wall: "left", pos: 80 },
  ]);
  const [selectedId, setSelectedId] = useState<string>("");
  const [planName, setPlanName] = useState("My room plan");
  const [savedPlans, setSavedPlans] = useState<{ name: string; data: string }[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{ id: string; dx: number; dy: number } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_PLANS);
      if (raw) setSavedPlans(JSON.parse(raw));
    } catch {}
  }, []);

  const scale = 560 / Math.max(roomW, roomD, 1);
  const W = roomW * scale;
  const H = roomD * scale;
  const selected = pieces.find((p) => p.id === selectedId);

  const addPiece = (preset: (typeof piecePresets)[number]) => {
    const piece: Piece = {
      id: `p-${Date.now()}`, label: preset.label, w: preset.w, d: preset.d,
      x: Math.max(0, roomW / 2 - preset.w / 2), y: Math.max(0, roomD / 2 - preset.d / 2),
      color: preset.color,
    };
    setPieces([...pieces, piece]);
    setSelectedId(piece.id);
  };

  const onPointerDown = (e: React.PointerEvent, piece: Piece) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const py = ((e.clientY - rect.top) / rect.height) * H;
    dragRef.current = { id: piece.id, dx: px / scale - piece.x, dy: py / scale - piece.y };
    setSelectedId(piece.id);
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    const svg = svgRef.current;
    if (!drag || !svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const py = ((e.clientY - rect.top) / rect.height) * H;
    setPieces((prev) => prev.map((p) => {
      if (p.id !== drag.id) return p;
      return {
        ...p,
        x: Math.max(0, Math.min(roomW - p.w, px / scale - drag.dx)),
        y: Math.max(0, Math.min(roomD - p.d, py / scale - drag.dy)),
      };
    }));
  };

  const savePlan = () => {
    const data = JSON.stringify({ roomW, roomD, shape, pieces, openings });
    const next = [{ name: planName, data }, ...savedPlans.filter((p) => p.name !== planName)];
    setSavedPlans(next);
    try { localStorage.setItem(LS_PLANS, JSON.stringify(next)); } catch {}
  };

  const loadPlan = (data: string) => {
    try {
      const parsed = JSON.parse(data);
      setRoomW(parsed.roomW); setRoomD(parsed.roomD); setShape(parsed.shape);
      setPieces(parsed.pieces); setOpenings(parsed.openings);
    } catch {}
  };

  const exportPlan = () => {
    const blob = new Blob([JSON.stringify({ name: planName, roomW, roomD, shape, pieces, openings }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${planName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const inputCls = "w-full rounded-xl border border-line bg-cream px-3 py-2.5 text-ink outline-none focus:border-brass";
  const clearance = selected
    ? Math.min(selected.x, selected.y, roomW - selected.x - selected.w, roomD - selected.y - selected.d)
    : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <div className="space-y-6 rounded-3xl border border-line bg-linen p-6">
        <div>
          <p className="text-sm font-semibold text-ink">Room size and shape</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className="block text-sm text-cocoa">Width (m)
              <input type="number" step="0.1" min="1" value={roomW} onChange={(e) => setRoomW(Math.max(1, parseFloat(e.target.value) || 1))} className={`${inputCls} mt-1`} />
            </label>
            <label className="block text-sm text-cocoa">Depth (m)
              <input type="number" step="0.1" min="1" value={roomD} onChange={(e) => setRoomD(Math.max(1, parseFloat(e.target.value) || 1))} className={`${inputCls} mt-1`} />
            </label>
          </div>
          <select value={shape} onChange={(e) => setShape(e.target.value as "rectangle" | "l-shape")} className={`${inputCls} mt-3`} aria-label="Room shape">
            <option value="rectangle">Rectangle</option>
            <option value="l-shape">L-shape (corner cut-out shown)</option>
          </select>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Add furniture (real scale)</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {piecePresets.map((preset) => (
              <button key={preset.label} type="button" onClick={() => addPiece(preset)}
                className="rounded-full border border-line bg-cream px-3.5 py-2 text-sm font-semibold text-ink hover:border-brass">
                + {preset.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Doors and windows</p>
          <div className="mt-3 space-y-2">
            {openings.map((o) => (
              <div key={o.id} className="flex items-center gap-2 text-sm">
                <span className="w-16 capitalize text-cocoa">{o.kind}</span>
                <select value={o.wall} aria-label={`${o.kind} wall`}
                  onChange={(e) => setOpenings(openings.map((x) => x.id === o.id ? { ...x, wall: e.target.value as Opening["wall"] } : x))}
                  className="rounded-lg border border-line bg-cream px-2 py-1.5">
                  <option value="top">Top wall</option><option value="bottom">Bottom wall</option>
                  <option value="left">Left wall</option><option value="right">Right wall</option>
                </select>
                <input type="range" min="5" max="95" value={o.pos} aria-label={`${o.kind} position`}
                  onChange={(e) => setOpenings(openings.map((x) => x.id === o.id ? { ...x, pos: Number(e.target.value) } : x))}
                  className="flex-1" />
                <button type="button" aria-label={`Remove ${o.kind}`} onClick={() => setOpenings(openings.filter((x) => x.id !== o.id))} className="text-cocoa/60 hover:text-clay">✕</button>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => setOpenings([...openings, { id: `o-${Date.now()}`, kind: "door", wall: "bottom", pos: 50 }])} className="rounded-full border border-line px-4 py-2 text-sm font-bold text-ink hover:border-brass">+ Door</button>
            <button type="button" onClick={() => setOpenings([...openings, { id: `o-${Date.now()}`, kind: "window", wall: "top", pos: 50 }])} className="rounded-full border border-line px-4 py-2 text-sm font-bold text-ink hover:border-brass">+ Window</button>
          </div>
        </div>
        {selected && (
          <div className="rounded-2xl bg-sand/60 p-4 text-sm leading-relaxed text-cocoa">
            <p><strong className="text-ink">{selected.label}</strong> · {selected.w.toFixed(2)} x {selected.d.toFixed(2)} m</p>
            <p className="mt-1">Nearest wall clearance: {clearance !== null ? `${Math.round(clearance * 100)} cm` : "n/a"}. Aim for 75 to 90 cm on walkways.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => setPieces(pieces.map((p) => p.id === selected.id ? { ...p, w: p.d, d: p.w } : p))}
                className="rounded-full bg-ink px-4 py-2 text-xs font-bold text-cream">Rotate 90°</button>
              <button type="button" onClick={() => { setPieces(pieces.filter((p) => p.id !== selected.id)); setSelectedId(""); }}
                className="rounded-full border border-line px-4 py-2 text-xs font-bold text-ink">Remove</button>
            </div>
          </div>
        )}
        <div>
          <p className="text-sm font-semibold text-ink">Save this plan</p>
          <input value={planName} onChange={(e) => setPlanName(e.target.value)} className={`${inputCls} mt-2`} aria-label="Plan name" />
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={savePlan} className="rounded-full bg-clay px-5 py-2.5 text-sm font-bold text-cream hover:bg-clay-deep">Save in browser</button>
            <button type="button" onClick={exportPlan} className="rounded-full border border-line px-5 py-2.5 text-sm font-bold text-ink hover:border-brass">Export JSON</button>
            <button type="button" onClick={() => window.print()} className="rounded-full border border-line px-5 py-2.5 text-sm font-bold text-ink hover:border-brass">Print</button>
          </div>
          {savedPlans.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm">
              {savedPlans.map((p) => (
                <li key={p.name} className="flex items-center justify-between gap-3">
                  <button type="button" onClick={() => loadPlan(p.data)} className="font-semibold text-clay hover:underline">{p.name}</button>
                  <button type="button" aria-label={`Delete ${p.name}`}
                    onClick={() => { const next = savedPlans.filter((x) => x.name !== p.name); setSavedPlans(next); try { localStorage.setItem(LS_PLANS, JSON.stringify(next)); } catch {} }}
                    className="text-cocoa/60 hover:text-clay">✕</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-line bg-linen p-6">
        <p className="text-sm text-cocoa">Drag pieces to arrange. This is honest 2D planning at scale, not a 3D visualiser.</p>
        <div className="mt-4 overflow-x-auto">
          <svg ref={svgRef} viewBox={`-30 -30 ${W + 60} ${H + 60}`} className="mx-auto w-full max-w-[680px] touch-none select-none"
            onPointerMove={onPointerMove} onPointerUp={() => { dragRef.current = null; }} role="img"
            aria-label={`Floor plan, room ${roomW} by ${roomD} metres with ${pieces.length} furniture pieces`}>
            <defs>
              <pattern id="grid" width={scale / 2} height={scale / 2} patternUnits="userSpaceOnUse">
                <path d={`M ${scale / 2} 0 L 0 0 0 ${scale / 2}`} fill="none" stroke="#e3dccd" strokeWidth="1" />
              </pattern>
            </defs>
            <rect x="0" y="0" width={W} height={H} fill="url(#grid)" stroke="#242421" strokeWidth="3" />
            {shape === "l-shape" && (
              <rect x={W * 0.68} y="0" width={W * 0.32} height={H * 0.38} fill="#f7f5f0" stroke="#242421" strokeWidth="3" />
            )}
            <text x={W / 2} y="-10" textAnchor="middle" fontSize="13" fill="#5c554b">{roomW.toFixed(1)} m</text>
            <text x="-12" y={H / 2} textAnchor="middle" fontSize="13" fill="#5c554b" transform={`rotate(-90 -12 ${H / 2})`}>{roomD.toFixed(1)} m</text>
            {openings.map((o) => {
              const len = o.kind === "door" ? 0.9 : 1.5;
              const horizontal = o.wall === "top" || o.wall === "bottom";
              const wallLen = horizontal ? roomW : roomD;
              const centre = (o.pos / 100) * wallLen;
              const start = Math.max(0, centre - len / 2) * scale;
              const size = len * scale;
              const color = o.kind === "door" ? "#A08C6A" : "#8CA3B8";
              if (o.wall === "top") return <rect key={o.id} x={start} y="-4" width={size} height="8" fill={color} />;
              if (o.wall === "bottom") return <rect key={o.id} x={start} y={H - 4} width={size} height="8" fill={color} />;
              if (o.wall === "left") return <rect key={o.id} x="-4" y={start} width="8" height={size} fill={color} />;
              return <rect key={o.id} x={W - 4} y={start} width="8" height={size} fill={color} />;
            })}
            {pieces.map((p) => (
              <g key={p.id} onPointerDown={(e) => onPointerDown(e, p)} className="cursor-move">
                <rect x={p.x * scale} y={p.y * scale} width={p.w * scale} height={p.d * scale} rx="6"
                  fill={p.color} fillOpacity={p.label === "Rug" ? 0.65 : 0.9}
                  stroke={p.id === selectedId ? "#454B3B" : "#242421"} strokeWidth={p.id === selectedId ? 3 : 1.5} />
                <text x={(p.x + p.w / 2) * scale} y={(p.y + p.d / 2) * scale} textAnchor="middle" dominantBaseline="middle"
                  fontSize="12" fontWeight="700" fill={p.label === "Rug" || p.color === "#E8E0D5" ? "#5c554b" : "#f7f5f0"}>
                  {p.label}
                </text>
                <text x={(p.x + p.w / 2) * scale} y={(p.y + p.d / 2) * scale + 15} textAnchor="middle"
                  fontSize="10" fill={p.label === "Rug" ? "#5c554b" : "#f7f5f0"}>
                  {p.w.toFixed(1)} x {p.d.toFixed(1)} m
                </text>
              </g>
            ))}
          </svg>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-cocoa">
          Grid squares are 50 cm. Gold marks are doors (90 cm), blue marks are windows (150 cm).
          Measure your real furniture before ordering; preset sizes are common dimensions, not a promise about any product.
        </p>
      </div>
    </div>
  );
}

/* ---------------- Project Planner Checklists ---------------- */

const checklistGroups: { title: string; items: string[] }[] = [
  {
    title: "Plan in the right order",
    items: [
      "Measure the room, doors, windows and ceiling height",
      "Decide the room's main job and who uses it",
      "Choose a style direction and a 5-colour palette",
      "Plan the layout on paper or in the 2D room planner",
      "Set your total budget and split it by category",
      "Order long-lead items first: sofa, bed, curtains",
      "Paint before furniture arrives, ceilings first",
      "Layer lighting: ambient, task, accent",
      "Hang curtains high and wide, art at eye level",
      "Style surfaces last: books, plants, one personal piece",
    ],
  },
  {
    title: "Finishing touches most rooms miss",
    items: [
      "Rug sized so front legs of seating sit on it",
      "At least three light sources at different heights",
      "One piece of art large enough for its wall",
      "Textiles in three textures: smooth, woven, soft",
      "A plant or branches for height and life",
      "Cables hidden or managed",
      "Storage for the five things that always land here",
      "A scent or ritual that makes it feel finished",
    ],
  },
];

const LS_CHECKS = "hd-checklists";

export function ProjectChecklists() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [custom, setCustom] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_CHECKS);
      if (raw) {
        const parsed = JSON.parse(raw);
        setChecked(parsed.checked ?? {});
        setCustom(parsed.custom ?? []);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) try { localStorage.setItem(LS_CHECKS, JSON.stringify({ checked, custom })); } catch {}
  }, [checked, custom, loaded]);

  const allItems = [...checklistGroups.flatMap((g) => g.items), ...custom];
  const doneCount = allItems.filter((i) => checked[i]).length;
  const pct = allItems.length ? Math.round((doneCount / allItems.length) * 100) : 0;

  const renderItem = (item: string) => (
    <li key={item}>
      <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-cream px-5 py-4 hover:border-brass">
        <input type="checkbox" checked={Boolean(checked[item])}
          onChange={(e) => setChecked({ ...checked, [item]: e.target.checked })}
          className="mt-1 h-5 w-5 shrink-0" />
        <span className={checked[item] ? "text-cocoa/60 line-through" : "text-ink"}>{item}</span>
      </label>
    </li>
  );

  return (
    <div>
      <div className="rounded-3xl bg-ink p-6 text-cream sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brass">Your progress</p>
            <p className="mt-2 font-display text-5xl">{pct}%</p>
            <p className="mt-1 text-cream/70">{doneCount} of {allItems.length} items done. Saved in this browser.</p>
          </div>
          <button type="button" onClick={() => setChecked({})} className="rounded-full border border-cream/30 px-5 py-2.5 text-sm font-bold hover:border-brass">
            Reset progress
          </button>
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-cream/15" role="progressbar" aria-valuenow={pct} aria-valuemax={100}>
          <div className="h-full bg-sage transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>
      {checklistGroups.map((group) => (
        <section key={group.title} className="mt-10">
          <h2 className="font-display text-3xl text-ink">{group.title}</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">{group.items.map(renderItem)}</ul>
        </section>
      ))}
      <section className="mt-10">
        <h2 className="font-display text-3xl text-ink">Your own items</h2>
        {custom.length > 0 && <ul className="mt-5 grid gap-3 md:grid-cols-2">{custom.map(renderItem)}</ul>}
        <form className="mt-5 flex gap-3" onSubmit={(e) => {
          e.preventDefault();
          if (input.trim() && !allItems.includes(input.trim())) { setCustom([...custom, input.trim()]); setInput(""); }
        }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Add your own task, e.g. order rug pad"
            aria-label="Add your own checklist item"
            className="w-full rounded-full border border-line bg-linen px-5 py-3.5 text-ink outline-none placeholder:text-cocoa/50 focus:border-brass" />
          <button type="submit" className="shrink-0 rounded-full bg-clay px-7 py-3.5 font-bold text-cream hover:bg-clay-deep">Add</button>
        </form>
      </section>
    </div>
  );
}
