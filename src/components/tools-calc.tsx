"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  paintLitres, flooringQuantity, tileQuantity, wallpaperRolls, curtainSize,
  rugSize, roomArea, diningSeats, bedFit, lightingLumens, budgetSplit,
  renovationBudget, paletteHarmonies,
} from "@/lib/calc.mjs";

const inputCls = "w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none focus:border-brass";
const labelCls = "block text-sm font-semibold text-ink";

function Field({ label, value, onChange, step = "0.1", min = "0", suffix }: {
  label: string; value: number; onChange: (v: number) => void; step?: string; min?: string; suffix?: string;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}{suffix ? <span className="font-normal text-cocoa/60"> ({suffix})</span> : null}</span>
      <input
        type="number" inputMode="decimal" step={step} min={min} value={Number.isFinite(value) ? value : ""}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className={`${inputCls} mt-1.5`}
      />
    </label>
  );
}

function Select({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[];
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${inputCls} mt-1.5`}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

function Shell({ title, formula, assumptions, valid, children, results, onReset }: {
  title: string; formula: string; assumptions: string; valid: boolean;
  children: ReactNode; results: ReactNode; onReset: () => void;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-3xl border border-line bg-linen p-6 sm:p-8">
        <h2 className="font-display text-2xl text-ink">{title}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">{children}</div>
        <button type="button" onClick={onReset} className="mt-6 rounded-full border border-line px-5 py-2.5 text-sm font-bold text-ink hover:border-brass hover:text-clay">
          Reset
        </button>
        <div className="mt-6 rounded-2xl bg-sand/60 p-5 text-sm leading-relaxed text-cocoa">
          <p><strong className="text-ink">Formula:</strong> {formula}</p>
          <p className="mt-2"><strong className="text-ink">Assumptions and limits:</strong> {assumptions}</p>
        </div>
      </div>
      <div className="rounded-3xl bg-ink p-6 text-cream sm:p-8" aria-live="polite">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brass">Your result</p>
        {valid ? results : (
          <p className="mt-6 leading-relaxed text-cream/80">
            Enter positive measurements to see your result. Nothing is calculated from empty or negative values.
          </p>
        )}
      </div>
    </div>
  );
}

function Big({ value, label }: { value: string; label: string }) {
  return (
    <div className="mt-6">
      <p className="font-display text-5xl leading-none">{value}</p>
      <p className="mt-2 text-cream/70">{label}</p>
    </div>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-8 divide-y divide-cream/15 border-y border-cream/15">
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-center justify-between gap-4 py-3.5">
          <dt className="text-cream/75">{k}</dt>
          <dd className="font-bold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const fmt = (n: number, d = 1) => (Number.isFinite(n) ? n.toFixed(d) : "0");
const pos = (...ns: number[]) => ns.every((n) => Number.isFinite(n) && n > 0);

function UnitToggle({ unit, setUnit }: { unit: string; setUnit: (u: string) => void }) {
  return (
    <Select label="Units for dimensions" value={unit} onChange={setUnit}
      options={[{ value: "m", label: "Metric (metres)" }, { value: "ft", label: "Imperial (feet)" }]} />
  );
}
const toM = (v: number, unit: string) => (unit === "ft" ? v * 0.3048 : v);

export function PaintCalculator() {
  const [unit, setUnit] = useState("m");
  const [length, setLength] = useState(5);
  const [width, setWidth] = useState(4);
  const [height, setHeight] = useState(2.6);
  const [doors, setDoors] = useState(1);
  const [windows, setWindows] = useState(2);
  const [coats, setCoats] = useState(2);
  const [coverage, setCoverage] = useState(10);
  const valid = pos(length, width, height, coats, coverage) && doors >= 0 && windows >= 0;
  const r = valid ? paintLitres({ length: toM(length, unit), width: toM(width, unit), height: toM(height, unit), doors, windows, coats, coverage }) : null;
  return (
    <Shell title="Paint quantity" valid={Boolean(r)}
      formula="Wall area = 2 x (length + width) x height, minus 1.9 m2 per door and 1.5 m2 per window. Litres = net area x coats / coverage."
      assumptions="Coverage varies by paint, surface and colour change; check your tin. Ceilings and woodwork are not included. Buy a little extra for touch-ups."
      onReset={() => { setLength(5); setWidth(4); setHeight(2.6); setDoors(1); setWindows(2); setCoats(2); setCoverage(10); }}
      results={r && (<>
        <Big value={`${fmt(r.litresRounded)} L`} label="of paint to buy (rounded up to the nearest half litre)" />
        <Rows rows={[
          ["Gross wall area", `${fmt(r.grossWallArea)} m2`],
          ["Doors and windows deducted", `${fmt(r.openings)} m2`],
          ["Net wall area", `${fmt(r.netWallArea)} m2`],
          ["Exact litres at your coverage", `${fmt(r.litres, 2)} L`],
        ]} />
      </>)}>
      <UnitToggle unit={unit} setUnit={setUnit} />
      <Field label="Room length" suffix={unit} value={length} onChange={setLength} />
      <Field label="Room width" suffix={unit} value={width} onChange={setWidth} />
      <Field label="Ceiling height" suffix={unit} value={height} onChange={setHeight} />
      <Field label="Doors" value={doors} onChange={setDoors} step="1" />
      <Field label="Windows" value={windows} onChange={setWindows} step="1" />
      <Field label="Coats" value={coats} onChange={setCoats} step="1" />
      <Field label="Coverage" suffix="m2 per litre" value={coverage} onChange={setCoverage} />
    </Shell>
  );
}

export function FlooringCalculator() {
  const [unit, setUnit] = useState("m");
  const [length, setLength] = useState(5);
  const [width, setWidth] = useState(4);
  const [waste, setWaste] = useState(10);
  const [pack, setPack] = useState(2.2);
  const valid = pos(length, width, pack) && waste >= 0;
  const r = valid ? flooringQuantity({ length: toM(length, unit), width: toM(width, unit), wastePct: waste, packCoverage: pack }) : null;
  return (
    <Shell title="Flooring quantity" valid={Boolean(r)}
      formula="Area = length x width. Order area = area x (1 + waste %). Packs = order area / pack coverage, rounded up."
      assumptions="Waste covers cuts and mistakes: around 5% for straight layouts, 10% or more for diagonal or herringbone. Check pack coverage on your chosen product."
      onReset={() => { setLength(5); setWidth(4); setWaste(10); setPack(2.2); }}
      results={r && (<>
        <Big value={`${r.packs} packs`} label="to order at your pack coverage" />
        <Rows rows={[
          ["Room area", `${fmt(r.area)} m2`],
          ["Area including waste", `${fmt(r.areaWithWaste)} m2`],
          ["Waste allowance", `${fmt(waste, 0)}%`],
        ]} />
      </>)}>
      <UnitToggle unit={unit} setUnit={setUnit} />
      <Field label="Room length" suffix={unit} value={length} onChange={setLength} />
      <Field label="Room width" suffix={unit} value={width} onChange={setWidth} />
      <Field label="Waste allowance" suffix="%" value={waste} onChange={setWaste} step="1" />
      <Field label="Pack coverage" suffix="m2 per pack" value={pack} onChange={setPack} />
    </Shell>
  );
}

export function TileCalculator() {
  const [width, setWidth] = useState(3);
  const [height, setHeight] = useState(2.4);
  const [tileW, setTileW] = useState(30);
  const [tileH, setTileH] = useState(60);
  const [grout, setGrout] = useState(3);
  const [waste, setWaste] = useState(10);
  const [perBox, setPerBox] = useState(5);
  const valid = pos(width, height, tileW, tileH, perBox) && grout >= 0 && waste >= 0;
  const r = valid ? tileQuantity({ width, height, tileWidthCm: tileW, tileHeightCm: tileH, groutMm: grout, wastePct: waste, perBox }) : null;
  return (
    <Shell title="Tile quantity" valid={Boolean(r)}
      formula="Tiles across = surface width / (tile width + grout), rounded up. Same down the height. Total x (1 + waste %), then divided by tiles per box."
      assumptions="Grid method assumes a straight layout starting full tile at one edge. Patterned layouts need more waste. Always keep spare tiles from the same batch."
      onReset={() => { setWidth(3); setHeight(2.4); setTileW(30); setTileH(60); setGrout(3); setWaste(10); setPerBox(5); }}
      results={r && (<>
        <Big value={`${r.boxes} boxes`} label={`${r.tilesWithWaste} tiles including waste`} />
        <Rows rows={[
          ["Tiles across", `${r.across}`],
          ["Tiles down", `${r.down}`],
          ["Tiles before waste", `${r.tiles}`],
          ["Tiles with waste", `${r.tilesWithWaste}`],
        ]} />
      </>)}>
      <Field label="Surface width" suffix="m" value={width} onChange={setWidth} />
      <Field label="Surface height" suffix="m" value={height} onChange={setHeight} />
      <Field label="Tile width" suffix="cm" value={tileW} onChange={setTileW} step="1" />
      <Field label="Tile height" suffix="cm" value={tileH} onChange={setTileH} step="1" />
      <Field label="Grout gap" suffix="mm" value={grout} onChange={setGrout} step="1" />
      <Field label="Waste allowance" suffix="%" value={waste} onChange={setWaste} step="1" />
      <Field label="Tiles per box" value={perBox} onChange={setPerBox} step="1" />
    </Shell>
  );
}

export function WallpaperCalculator() {
  const [wallWidth, setWallWidth] = useState(4);
  const [wallHeight, setWallHeight] = useState(2.6);
  const [rollWidth, setRollWidth] = useState(0.53);
  const [rollLength, setRollLength] = useState(10.05);
  const [repeat, setRepeat] = useState(0);
  const valid = pos(wallWidth, wallHeight, rollWidth, rollLength) && repeat >= 0;
  const r = valid ? wallpaperRolls({ wallWidth, wallHeight, rollWidth, rollLength, repeatCm: repeat }) : null;
  return (
    <Shell title="Wallpaper rolls" valid={Boolean(r)}
      formula="Drops = wall width / roll width, rounded up. Drop length rounds up to whole pattern repeats. Rolls = drops / drops per roll, rounded up."
      assumptions="Standard roll is 0.53 m x 10.05 m; check your roll. Add a roll for large repeats, alcoves or matching across corners. Same batch number matters."
      onReset={() => { setWallWidth(4); setWallHeight(2.6); setRollWidth(0.53); setRollLength(10.05); setRepeat(0); }}
      results={r && (<>
        <Big value={`${r.rolls} rolls`} label="for this wall" />
        <Rows rows={[
          ["Drops needed", `${r.drops}`],
          ["Length per drop", `${fmt(r.dropLength, 2)} m`],
          ["Drops per roll", `${r.dropsPerRoll}`],
        ]} />
      </>)}>
      <Field label="Wall width" suffix="m" value={wallWidth} onChange={setWallWidth} />
      <Field label="Wall height" suffix="m" value={wallHeight} onChange={setWallHeight} />
      <Field label="Roll width" suffix="m" value={rollWidth} onChange={setRollWidth} step="0.01" />
      <Field label="Roll length" suffix="m" value={rollLength} onChange={setRollLength} step="0.05" />
      <Field label="Pattern repeat" suffix="cm, 0 if none" value={repeat} onChange={setRepeat} step="1" />
    </Shell>
  );
}

export function CurtainCalculator() {
  const [windowWidth, setWindowWidth] = useState(1.8);
  const [windowHeight, setWindowHeight] = useState(1.5);
  const [hangAbove, setHangAbove] = useState(20);
  const [fullness, setFullness] = useState("2");
  const valid = pos(windowWidth, windowHeight) && hangAbove >= 0;
  const r = valid ? curtainSize({ windowWidth, windowHeight, hangAboveCm: hangAbove, fullness: parseFloat(fullness) }) : null;
  return (
    <Shell title="Curtain size" valid={Boolean(r)}
      formula="Rod width = window width + 30 cm for stack-back. Fabric width = rod width x fullness. Drop = window height + hanging height above."
      assumptions="Fullness 1.5 suits flat modern panels, 2 is classic, 2.5 is lush. For floor-length curtains measure rod to floor instead of window height."
      onReset={() => { setWindowWidth(1.8); setWindowHeight(1.5); setHangAbove(20); setFullness("2"); }}
      results={r && (<>
        <Big value={`${fmt(r.eachPanelWidth, 2)} m`} label="width per curtain panel (pair)" />
        <Rows rows={[
          ["Recommended rod width", `${fmt(r.rodWidth, 2)} m`],
          ["Total fabric width", `${fmt(r.totalFabricWidth, 2)} m`],
          ["Curtain drop", `${fmt(r.drop, 2)} m`],
        ]} />
      </>)}>
      <Field label="Window width" suffix="m" value={windowWidth} onChange={setWindowWidth} />
      <Field label="Window height" suffix="m" value={windowHeight} onChange={setWindowHeight} />
      <Field label="Hang rod above window" suffix="cm" value={hangAbove} onChange={setHangAbove} step="1" />
      <Select label="Fullness" value={fullness} onChange={setFullness} options={[
        { value: "1.5", label: "1.5x, flat and modern" },
        { value: "2", label: "2x, classic" },
        { value: "2.5", label: "2.5x, full and lush" },
      ]} />
    </Shell>
  );
}

export function RugCalculator() {
  const [unit, setUnit] = useState("m");
  const [roomLength, setRoomLength] = useState(5);
  const [roomWidth, setRoomWidth] = useState(4);
  const [sofaLength, setSofaLength] = useState(2.2);
  const valid = pos(roomLength, roomWidth, sofaLength);
  const r = valid ? rugSize({ roomLength: toM(roomLength, unit), roomWidth: toM(roomWidth, unit), sofaLength: toM(sofaLength, unit) }) : null;
  return (
    <Shell title="Rug size" valid={Boolean(r)}
      formula="Rug length at least sofa length + 30 cm, leaving roughly 30 cm of floor border each side. Width leaves the same border where the room allows."
      assumptions="Front legs of seating on the rug is the classic rule. In dining rooms add 60 cm beyond the table on chair sides instead."
      onReset={() => { setRoomLength(5); setRoomWidth(4); setSofaLength(2.2); }}
      results={r && (<>
        <Big value={`${fmt(r.minLength)} to ${fmt(r.maxLength)} m`} label="recommended rug length range" />
        <Rows rows={[
          ["Width range", `${fmt(r.minWidth)} to ${fmt(r.maxWidth)} m`],
          ["Sofa length entered", `${fmt(toM(sofaLength, unit), 2)} m`],
        ]} />
        <p className="mt-6 leading-relaxed text-cream/75">Choose the largest standard size inside the range. A rug that is slightly big almost always looks better than one that floats.</p>
      </>)}>
      <UnitToggle unit={unit} setUnit={setUnit} />
      <Field label="Room length" suffix={unit} value={roomLength} onChange={setRoomLength} />
      <Field label="Room width" suffix={unit} value={roomWidth} onChange={setRoomWidth} />
      <Field label="Sofa length" suffix={unit} value={sofaLength} onChange={setSofaLength} />
    </Shell>
  );
}

export function RoomAreaCalculator() {
  const [unit, setUnit] = useState("m");
  const [length, setLength] = useState(5);
  const [width, setWidth] = useState(4);
  const [height, setHeight] = useState(2.6);
  const valid = pos(length, width, height);
  const r = valid ? roomArea({ length: toM(length, unit), width: toM(width, unit), height: toM(height, unit) }) : null;
  return (
    <Shell title="Room area" valid={Boolean(r)}
      formula="Floor area = length x width. Wall area = perimeter x height. Volume = floor area x height."
      assumptions="Rectangular rooms only. For L-shaped rooms, calculate each rectangle and add them together."
      onReset={() => { setLength(5); setWidth(4); setHeight(2.6); }}
      results={r && (<>
        <Big value={`${fmt(r.floorArea)} m2`} label={`floor area (${fmt(r.floorArea * 10.764, 0)} sq ft)`} />
        <Rows rows={[
          ["Wall area (gross)", `${fmt(r.wallArea)} m2`],
          ["Perimeter", `${fmt(r.perimeter)} m`],
          ["Volume", `${fmt(r.volume)} m3`],
        ]} />
      </>)}>
      <UnitToggle unit={unit} setUnit={setUnit} />
      <Field label="Length" suffix={unit} value={length} onChange={setLength} />
      <Field label="Width" suffix={unit} value={width} onChange={setWidth} />
      <Field label="Ceiling height" suffix={unit} value={height} onChange={setHeight} />
    </Shell>
  );
}

export function DiningSeatingCalculator() {
  const [tableLength, setTableLength] = useState(1.8);
  const [tableWidth, setTableWidth] = useState(0.9);
  const valid = pos(tableLength, tableWidth);
  const r = valid ? diningSeats({ tableLength, tableWidth }) : null;
  return (
    <Shell title="Dining seats" valid={Boolean(r)}
      formula="Seats per side = (table length minus 30 cm) / 60 cm per person, rounded down. End seats added when width is at least 90 cm."
      assumptions="60 cm per person is comfortable; 55 cm is cosy. Allow 90 cm behind chairs for pulling out, 120 cm where people walk behind."
      onReset={() => { setTableLength(1.8); setTableWidth(0.9); }}
      results={r && (<>
        <Big value={`${r.total} seats`} label="comfortable seating for this table" />
        <Rows rows={[
          ["Per long side", `${r.perSide}`],
          ["End seats", `${r.ends}`],
          ["Room length to allow", `${fmt(tableLength + 1.8)} m plus`],
          ["Room width to allow", `${fmt(tableWidth + 1.8)} m plus`],
        ]} />
      </>)}>
      <Field label="Table length" suffix="m" value={tableLength} onChange={setTableLength} />
      <Field label="Table width" suffix="m" value={tableWidth} onChange={setTableWidth} />
    </Shell>
  );
}

export function BedFitChecker() {
  const [roomLength, setRoomLength] = useState(4);
  const [roomWidth, setRoomWidth] = useState(3.4);
  const [bed, setBed] = useState("1.6x2.0");
  const [bedL, bedW] = bed.split("x").map(Number);
  const valid = pos(roomLength, roomWidth);
  const r = valid ? bedFit({ roomLength, roomWidth, bedLength: bedL, bedWidth: bedW }) : null;
  return (
    <Shell title="Bed fit" valid={Boolean(r)}
      formula="Side clearance each side = (room width minus bed width) / 2. Foot clearance = room length minus bed length."
      assumptions="Bed sizes vary by country; the presets are common metric sizes, check your retailer's exact dimensions including frame and headboard."
      onReset={() => { setRoomLength(4); setRoomWidth(3.4); setBed("1.6x2.0"); }}
      results={r && (<>
        <Big value={!r.fits ? "Does not fit" : r.comfortable ? "Fits comfortably" : "Fits, but tight"} label="based on clearances below" />
        <Rows rows={[
          ["Clearance each side", `${fmt(Math.max(0, r.sideClearanceEach) * 100, 0)} cm`],
          ["Clearance at foot", `${fmt(Math.max(0, r.footClearance) * 100, 0)} cm`],
          ["Comfortable target", "60 cm sides, 75 cm foot"],
        ]} />
      </>)}>
      <Field label="Room length" suffix="m" value={roomLength} onChange={setRoomLength} />
      <Field label="Room width" suffix="m" value={roomWidth} onChange={setRoomWidth} />
      <Select label="Bed size (width x length)" value={bed} onChange={setBed} options={[
        { value: "0.9x1.9", label: "Single 90 x 190 cm" },
        { value: "1.4x1.9", label: "Double 140 x 190 cm" },
        { value: "1.6x2.0", label: "Queen 160 x 200 cm" },
        { value: "1.8x2.0", label: "King 180 x 200 cm" },
        { value: "2.0x2.0", label: "Super king 200 x 200 cm" },
      ]} />
    </Shell>
  );
}

export function LightingCalculator() {
  const [area, setArea] = useState(20);
  const [purpose, setPurpose] = useState("living");
  const valid = pos(area);
  const r = valid ? lightingLumens({ area, purpose }) : null;
  return (
    <Shell title="Lighting lumens" valid={Boolean(r)}
      formula="Total lumens = floor area (m2) x target lux for the room purpose. Split 50% ambient, 35% task, 15% accent."
      assumptions="Lux targets are common residential guidance, not a building standard. Dark walls and high ceilings need more; dimmers let you overshoot safely."
      onReset={() => { setArea(20); setPurpose("living"); }}
      results={r && (<>
        <Big value={`${Math.round(r.total).toLocaleString()} lm`} label={`total at ${r.lux} lux for this purpose`} />
        <Rows rows={[
          ["Ambient layer (50%)", `${r.ambient.toLocaleString()} lm`],
          ["Task layer (35%)", `${r.task.toLocaleString()} lm`],
          ["Accent layer (15%)", `${r.accent.toLocaleString()} lm`],
        ]} />
        <p className="mt-6 leading-relaxed text-cream/75">Add the lumens printed on bulb packaging across all fittings until each layer reaches its share.</p>
      </>)}>
      <Field label="Room floor area" suffix="m2" value={area} onChange={setArea} />
      <Select label="Room purpose" value={purpose} onChange={setPurpose} options={[
        { value: "living", label: "Living room (150 lux)" },
        { value: "bedroom", label: "Bedroom (100 lux)" },
        { value: "kitchen", label: "Kitchen (300 lux)" },
        { value: "bathroom", label: "Bathroom (200 lux)" },
        { value: "dining", label: "Dining room (150 lux)" },
        { value: "office", label: "Home office (400 lux)" },
        { value: "hallway", label: "Hallway (100 lux)" },
      ]} />
    </Shell>
  );
}

export function BudgetPlanner() {
  const [total, setTotal] = useState(3000);
  const [currency, setCurrency] = useState("£");
  const [room, setRoom] = useState("living");
  const weightsByRoom: Record<string, { label: string; pct: number }[]> = {
    living: [
      { label: "Sofa and seating", pct: 40 }, { label: "Rug and textiles", pct: 15 },
      { label: "Lighting", pct: 12 }, { label: "Walls and art", pct: 13 },
      { label: "Tables and storage", pct: 12 }, { label: "Finishing touches", pct: 8 },
    ],
    bedroom: [
      { label: "Bed and mattress", pct: 45 }, { label: "Bedding and textiles", pct: 18 },
      { label: "Lighting", pct: 10 }, { label: "Storage", pct: 15 },
      { label: "Walls and art", pct: 7 }, { label: "Finishing touches", pct: 5 },
    ],
    kitchen: [
      { label: "Cabinets and worktops", pct: 45 }, { label: "Appliances", pct: 25 },
      { label: "Flooring and tiles", pct: 12 }, { label: "Lighting and electrics", pct: 8 },
      { label: "Finishing touches", pct: 10 },
    ],
    bathroom: [
      { label: "Suite and fittings", pct: 40 }, { label: "Tiles and flooring", pct: 25 },
      { label: "Plumbing and installation", pct: 20 }, { label: "Lighting and mirror", pct: 8 },
      { label: "Finishing touches", pct: 7 },
    ],
  };
  const valid = pos(total);
  const rows = useMemo(() => (valid ? budgetSplit(total, weightsByRoom[room]) : []), [total, room, valid]);
  return (
    <Shell title="Room budget split" valid={valid}
      formula="Each category amount = your total x its suggested percentage. Percentages are planning guidance, adjusted to sum to 100."
      assumptions="This splits a budget you choose; it is not a price estimate. Real costs vary by country, retailer, material, labour and date. Get local quotes for big items."
      onReset={() => { setTotal(3000); setRoom("living"); }}
      results={<>
        <Big value={`${currency}${total.toLocaleString()}`} label="your total, split as a starting plan" />
        <Rows rows={rows.map((r) => [`${r.label} (${fmt(r.pct, 0)}%)`, `${currency}${Math.round(r.amount).toLocaleString()}`] as [string, string])} />
      </>}>
      <Field label="Your total budget" value={total} onChange={setTotal} step="50" />
      <Select label="Currency symbol" value={currency} onChange={setCurrency} options={[
        { value: "£", label: "£ GBP" }, { value: "$", label: "$ USD" },
        { value: "€", label: "€ EUR" }, { value: "Rs ", label: "Rs PKR" },
        { value: "AED ", label: "AED" }, { value: "₹", label: "₹ INR" },
      ]} />
      <Select label="Room" value={room} onChange={setRoom} options={[
        { value: "living", label: "Living room" }, { value: "bedroom", label: "Bedroom" },
        { value: "kitchen", label: "Kitchen" }, { value: "bathroom", label: "Bathroom" },
      ]} />
    </Shell>
  );
}

export function RenovationBudgetCalculator() {
  const [area, setArea] = useState(20);
  const [rate, setRate] = useState(800);
  const [currency, setCurrency] = useState("£");
  const [contingency, setContingency] = useState(10);
  const valid = pos(area, rate) && contingency >= 0;
  const r = valid ? renovationBudget({ area, ratePerM2: rate, contingencyPct: contingency }) : null;
  return (
    <Shell title="Renovation budget" valid={Boolean(r)}
      formula="Base = area x your rate per m2. Total = base + contingency percentage."
      assumptions="Enter a rate from real local quotes, never a guessed market figure. Prices vary by country, city, retailer, material, labour and date. Older homes usually need higher contingency."
      onReset={() => { setArea(20); setRate(800); setContingency(10); }}
      results={r && (<>
        <Big value={`${currency}${Math.round(r.total).toLocaleString()}`} label="total including contingency" />
        <Rows rows={[
          ["Base at your rate", `${currency}${Math.round(r.base).toLocaleString()}`],
          [`Contingency (${fmt(contingency, 0)}%)`, `${currency}${Math.round(r.contingency).toLocaleString()}`],
        ]} />
      </>)}>
      <Field label="Area to renovate" suffix="m2" value={area} onChange={setArea} />
      <Field label="Your quoted rate" suffix="per m2" value={rate} onChange={setRate} step="10" />
      <Select label="Currency symbol" value={currency} onChange={setCurrency} options={[
        { value: "£", label: "£ GBP" }, { value: "$", label: "$ USD" },
        { value: "€", label: "€ EUR" }, { value: "Rs ", label: "Rs PKR" },
        { value: "AED ", label: "AED" }, { value: "₹", label: "₹ INR" },
      ]} />
      <Field label="Contingency" suffix="%" value={contingency} onChange={setContingency} step="1" />
    </Shell>
  );
}

export function PaletteGenerator() {
  const [hex, setHex] = useState("#87917F");
  const [copied, setCopied] = useState("");
  const palettes = useMemo(() => paletteHarmonies(hex), [hex]);
  const groups: [string, string[], string][] = [
    ["Analogous", palettes.analogous, "Neighbours on the colour wheel. Calm and cohesive."],
    ["Complementary", palettes.complementary, "Opposites that energise each other. Use one as the accent."],
    ["Triadic", palettes.triadic, "Three evenly spaced hues. Balanced and lively."],
    ["Monochrome", palettes.monochrome, "One hue, many depths. The safest sophisticated scheme."],
  ];
  return (
    <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
      <div className="rounded-3xl border border-line bg-linen p-6 sm:p-8">
        <h2 className="font-display text-2xl text-ink">Start with one colour</h2>
        <label className="mt-6 block">
          <span className={labelCls}>Your colour</span>
          <span className="mt-2 flex items-center gap-3">
            <input type="color" value={hex} onChange={(e) => setHex(e.target.value.toUpperCase())}
              className="h-14 w-20 cursor-pointer rounded-xl border border-line bg-cream p-1" aria-label="Pick a colour" />
            <input value={hex} onChange={(e) => { const v = e.target.value.toUpperCase(); if (/^#[0-9A-F]{0,6}$/.test(v)) setHex(v); }}
              className={inputCls} aria-label="Hex code" />
          </span>
        </label>
        <div className="mt-6 flex flex-wrap gap-2">
          {["#87917F", "#B5A899", "#454B3B", "#C96F4A", "#5B7B8C", "#A85751", "#D9C5A0", "#3E4A5A"].map((c) => (
            <button key={c} type="button" onClick={() => setHex(c)} aria-label={`Use ${c}`}
              className="h-10 w-10 rounded-full border border-line" style={{ background: c }} />
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-cocoa">
          Palettes use classic colour-wheel relationships in HSL space. Screen colours differ from paint;
          always test a sample on the wall in your own light before committing.
        </p>
      </div>
      <div className="space-y-6">
        {groups.map(([name, colours, note]) => (
          <div key={name} className="rounded-3xl border border-line bg-linen p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl text-ink">{name}</h3>
              <p className="text-sm text-cocoa">{note}</p>
            </div>
            <div className="mt-4 grid grid-cols-5 overflow-hidden rounded-2xl border border-line">
              {colours.map((c) => (
                <button key={c + name} type="button" title={`Copy ${c}`}
                  onClick={() => { navigator.clipboard?.writeText(c).catch(() => {}); setCopied(c); }}
                  className="text-left">
                  <span className="block h-20" style={{ background: c }} />
                  <span className="block bg-cream px-2 py-2 text-[11px] font-bold uppercase tracking-wide text-ink">
                    {copied === c ? "Copied" : c}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
