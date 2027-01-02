import raw from "./generated/handbook.json";
import symbolsRaw from "./generated/symbols.json";
import adjustRaw from "./generated/adjust.json";
import { newAdjust, newData } from "./new";
import type { BaseSpec, Cord, Drawing, ProductId, Seg, SymbolId, WallSpec } from "./types";

export type { Drawing };
export interface BaseRow {
  n: number;
  cord: Cord;
  length: number;
  width: number;
  cm: number;
  totalM: number;
}
export interface WallRow {
  n: number;
  cord: Cord;
  height: number;
  around: number;
}
export interface CordRow {
  part: string;
  ivory: number;
  mustard: number;
  sky: number;
  total: number;
  olive?: number;
  sage?: number;
  jute?: number;
  brown?: number;
  cream?: number;
  pale?: number;
  tan?: number;
  stone?: number;
  mauve?: number;
  straw?: number;
  khaki?: number;
  caramel?: number;
  coffee?: number;
  black?: number;
  white?: number;
  denim?: number;
  rust?: number;
  forest?: number;
  mint?: number;
}
export interface HandbookProduct {
  views: Drawing[];
  parts: Drawing[];
  rowTables: ({ title: string; kind: "base"; rows: BaseRow[] } | { title: string; kind: "wall"; rows: WallRow[] })[];
  cordTable: CordRow[];
  threadM: number;
  quality: { title: string; detail: string }[];
  unsure: string[];
  steps: { title: string; fields: [string, string][]; frame?: number; overlay?: string }[];
}

/** The eight handbook products, plus the added ones in the same form. */
export const handbook = { ...(raw as unknown as Record<ProductId, HandbookProduct>), ...newData };
export const symbols = symbolsRaw as Record<SymbolId, { viewBox: string; inner: string }>;
/** Turns and rows to use when ten sewn rows are not 4.0 cm. */
export const adjust = { ...adjustRaw, ...newAdjust } as Record<ProductId, Record<"3.6" | "3.8" | "4.0" | "4.2", { turns: number; rows: number | null }>>;

/** Base made of the turns in the handbook table, grouped by colour. */
export function baseOf(id: ProductId, straight = 0, cord?: Cord): BaseSpec {
  const t = handbook[id].rowTables.find((x) => x.kind === "base");
  const rows = (t?.rows ?? []) as BaseRow[];
  const segs: Seg[] = [];
  for (const r of rows) {
    const c = cord ?? r.cord;
    const last = segs[segs.length - 1];
    if (last?.cord === c) last.to = r.n;
    else segs.push({ cord: c, from: r.n, to: r.n });
  }
  return { shape: straight ? "oval" : "round", turns: rows.length, straight, segs };
}
/** Wall measured by the handbook table. `bands` is [colour, last row] from the bottom up. */
export function wallOf(id: ProductId, index: number, bands: [Cord, number][], bottomW: number, topW: number): WallSpec {
  const t = handbook[id].rowTables.filter((x) => x.kind === "wall")[index];
  let from = 1;
  const segs = bands.map(([cord, to]) => {
    const s = { cord, from, to };
    from = to + 1;
    return s;
  });
  return { rows: from - 1, segs, bottomW, topW, table: (t.rows as WallRow[]).map(({ n, height, around }) => ({ n, height, around })) };
}
