// Pure calculator formulas for Home Decor tools.
// Imported by the tool components and by scripts/qa.mjs for formula tests.
// All dimensions in metres unless stated. No prices are invented here:
// budget tools only split totals and rates the user enters.

export function paintLitres({ length, width, height, doors = 1, windows = 1, coats = 2, coverage = 10 }) {
  const grossWallArea = 2 * (length + width) * height;
  const openings = doors * 1.9 + windows * 1.5; // standard door 1.9 m2, window 1.5 m2
  const netWallArea = Math.max(0, grossWallArea - openings);
  const litres = (netWallArea * coats) / coverage;
  return { grossWallArea, openings, netWallArea, litres, litresRounded: Math.ceil(litres * 2) / 2 };
}

export function flooringQuantity({ length, width, wastePct = 10, packCoverage = 2 }) {
  const area = length * width;
  const areaWithWaste = area * (1 + wastePct / 100);
  const packs = packCoverage > 0 ? Math.ceil(areaWithWaste / packCoverage) : 0;
  return { area, areaWithWaste, packs };
}

export function tileQuantity({ width, height, tileWidthCm = 30, tileHeightCm = 60, groutMm = 3, wastePct = 10, perBox = 5 }) {
  const tw = tileWidthCm / 100 + groutMm / 1000;
  const th = tileHeightCm / 100 + groutMm / 1000;
  const across = Math.ceil(width / tw);
  const down = Math.ceil(height / th);
  const tiles = across * down;
  const tilesWithWaste = Math.ceil(tiles * (1 + wastePct / 100));
  const boxes = perBox > 0 ? Math.ceil(tilesWithWaste / perBox) : 0;
  return { across, down, tiles, tilesWithWaste, boxes };
}

export function wallpaperRolls({ wallWidth, wallHeight, rollWidth = 0.53, rollLength = 10.05, repeatCm = 0 }) {
  const drops = Math.ceil(wallWidth / rollWidth);
  const repeat = repeatCm / 100;
  const dropLength = repeat > 0 ? Math.ceil(wallHeight / repeat) * repeat : wallHeight;
  const dropsPerRoll = Math.max(1, Math.floor(rollLength / dropLength));
  const rolls = Math.ceil(drops / dropsPerRoll);
  return { drops, dropLength, dropsPerRoll, rolls };
}

export function curtainSize({ windowWidth, windowHeight, hangAboveCm = 20, fullness = 2 }) {
  const rodWidth = windowWidth + 0.3; // 15 cm stack-back each side
  const totalFabricWidth = rodWidth * fullness;
  const eachPanelWidth = totalFabricWidth / 2;
  const drop = windowHeight + hangAboveCm / 100;
  return { rodWidth, totalFabricWidth, eachPanelWidth, drop };
}

export function rugSize({ roomLength, roomWidth, sofaLength = 2.2 }) {
  const minLength = Math.min(roomLength - 0.6, sofaLength + 0.3);
  const maxLength = Math.max(minLength, roomLength - 0.6);
  const minWidth = Math.min(roomWidth - 0.6, 1.7);
  const maxWidth = Math.max(minWidth, roomWidth - 0.6);
  return { minLength, maxLength, minWidth, maxWidth };
}

export function roomArea({ length, width, height = 2.6 }) {
  return {
    floorArea: length * width,
    perimeter: 2 * (length + width),
    wallArea: 2 * (length + width) * height,
    volume: length * width * height,
  };
}

export function diningSeats({ tableLength, tableWidth }) {
  const perSide = Math.max(0, Math.floor((tableLength - 0.3) / 0.6));
  const ends = tableWidth >= 0.9 ? 2 : 0;
  return { perSide, ends, total: perSide * 2 + ends };
}

export function bedFit({ roomLength, roomWidth, bedLength, bedWidth }) {
  const sideClearanceEach = (roomWidth - bedWidth) / 2;
  const footClearance = roomLength - bedLength;
  const fits = sideClearanceEach >= 0 && footClearance >= 0;
  const comfortable = sideClearanceEach >= 0.6 && footClearance >= 0.75;
  return { sideClearanceEach, footClearance, fits, comfortable };
}

export const LUX_BY_PURPOSE = {
  living: 150,
  bedroom: 100,
  kitchen: 300,
  bathroom: 200,
  dining: 150,
  office: 400,
  hallway: 100,
};

export function lightingLumens({ area, purpose = "living" }) {
  const lux = LUX_BY_PURPOSE[purpose] ?? 150;
  const total = area * lux;
  return {
    lux,
    total,
    ambient: Math.round(total * 0.5),
    task: Math.round(total * 0.35),
    accent: Math.round(total * 0.15),
  };
}

export function budgetSplit(total, weights) {
  const sum = weights.reduce((a, w) => a + w.pct, 0) || 1;
  return weights.map((w) => ({ label: w.label, pct: (w.pct / sum) * 100, amount: (total * w.pct) / sum }));
}

export function renovationBudget({ area, ratePerM2, contingencyPct = 10 }) {
  const base = area * ratePerM2;
  const contingency = base * (contingencyPct / 100);
  return { base, contingency, total: base + contingency };
}

// Colour helpers
export function hexToHsl(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let hue = 0, sat = 0;
  if (max !== min) {
    const d = max - min;
    sat = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) hue = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) hue = ((b - r) / d + 2) * 60;
    else hue = ((r - g) / d + 4) * 60;
  }
  return { h: hue, s: sat * 100, l: l * 100 };
}

export function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s)) / 100;
  l = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  const to = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${to(r)}${to(g)}${to(b)}`.toUpperCase();
}

export function paletteHarmonies(hex) {
  const { h, s, l } = hexToHsl(hex);
  const sat = Math.max(18, Math.min(72, s));
  return {
    analogous: [h - 40, h - 20, h, h + 20, h + 40].map((hh, i) =>
      hslToHex(hh, sat, [72, 58, Math.max(30, Math.min(55, l)), 44, 30][i])),
    complementary: [
      hslToHex(h, sat, 78), hslToHex(h, sat, 55), hslToHex(h, sat, 34),
      hslToHex(h + 180, sat, 55), hslToHex(h + 180, sat, 34),
    ],
    triadic: [
      hslToHex(h, sat, 72), hslToHex(h, sat, 45),
      hslToHex(h + 120, sat, 55), hslToHex(h + 240, sat, 55), hslToHex(h + 240, sat, 32),
    ],
    monochrome: [86, 70, 54, 38, 24].map((ll) => hslToHex(h, sat, ll)),
  };
}
