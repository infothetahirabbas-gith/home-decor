declare module "@/lib/calc.mjs" {
  export function paintLitres(args: Record<string, number>): { grossWallArea: number; openings: number; netWallArea: number; litres: number; litresRounded: number };
  export function flooringQuantity(args: Record<string, number>): { area: number; areaWithWaste: number; packs: number };
  export function tileQuantity(args: Record<string, number>): { across: number; down: number; tiles: number; tilesWithWaste: number; boxes: number };
  export function wallpaperRolls(args: Record<string, number>): { drops: number; dropLength: number; dropsPerRoll: number; rolls: number };
  export function curtainSize(args: Record<string, number>): { rodWidth: number; totalFabricWidth: number; eachPanelWidth: number; drop: number };
  export function rugSize(args: Record<string, number>): { minLength: number; maxLength: number; minWidth: number; maxWidth: number };
  export function roomArea(args: Record<string, number>): { floorArea: number; perimeter: number; wallArea: number; volume: number };
  export function diningSeats(args: Record<string, number>): { perSide: number; ends: number; total: number };
  export function bedFit(args: Record<string, number>): { sideClearanceEach: number; footClearance: number; fits: boolean; comfortable: boolean };
  export function lightingLumens(args: { area: number; purpose?: string }): { lux: number; total: number; ambient: number; task: number; accent: number };
  export function budgetSplit(total: number, weights: { label: string; pct: number }[]): { label: string; pct: number; amount: number }[];
  export function renovationBudget(args: Record<string, number>): { base: number; contingency: number; total: number };
  export function paletteHarmonies(hex: string): { analogous: string[]; complementary: string[]; triadic: string[]; monochrome: string[] };
}
