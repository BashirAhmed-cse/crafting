import { bn, bnr, cm, COTTON, JUTE, TO_BUY } from "@/lib/bn";
import { aroundAt, baseSize, cordsOfBase, cordsOfWall, cordStraight, heightAt, ROW, turnCm } from "@/lib/geometry";
import { HEX } from "./draw";
import type { BaseRow, CordRow, Drawing, HandbookProduct, WallRow } from "../handbook";
import type { Amount, BaseSpec, Cord, NewId, Seg, WallSpec } from "../types";

/**
 * The added products have no handbook page. Every figure here is our own proposal:
 * sizes are chosen in whole rows (0.4 cm), and the rest is calculated from them.
 */
const CORDS: Cord[] = [...COTTON, ...JUTE, ...TO_BUY];
const r1 = (v: number) => Math.round(v * 10) / 10;

export const base = (straight: number, bands: [Cord, number][], open?: number): BaseSpec => ({ shape: straight ? "oval" : "round", straight, ...(open ? { open } : {}), turns: bands[bands.length - 1][1], segs: segsOf(bands) });
export function segsOf(bands: [Cord, number][]): Seg[] {
  let from = 1;
  return bands.map(([cord, to]) => {
    const s = { cord, from, to };
    from = to + 1;
    return s;
  });
}
/** Wall that leans out by `lean` degrees from upright. A leaning row adds less than 0.4 cm of height. */
export function leaningWall(b: BaseSpec, bands: [Cord, number][], lean: number): WallSpec {
  const rows = bands[bands.length - 1][1];
  const out = ROW * Math.sin((lean * Math.PI) / 180);
  const up = ROW * Math.cos((lean * Math.PI) / 180);
  const o = baseSize(b);
  const around = 2 * b.straight + Math.PI * o.width;
  const marks = [...new Set([1, 2, ...Array.from({ length: Math.floor(rows / 5) }, (_, i) => (i + 1) * 5), ...bands.map(([, n]) => n)])].sort((x, y) => x - y);
  return { rows, segs: segsOf(bands), bottomW: o.length, topW: o.length + 2 * out * rows, rise: up, table: marks.map((n) => ({ n, height: n * up, around: r1(around + 2 * Math.PI * out * n) })) };
}
/** Wall whose lean changes: `lean(n)` is the lean of row n in degrees from upright, outward above 0 and inward below. */
export function curvedWall(b: BaseSpec, bands: [Cord, number][], lean: (n: number) => number): WallSpec {
  const rows = bands[bands.length - 1][1];
  const o = baseSize(b);
  let r = 0;
  let h = ROW;
  const pts = Array.from({ length: rows }, (_, i) => {
    if (i) {
      const a = (lean(i + 1) * Math.PI) / 180;
      r += ROW * Math.sin(a);
      h += ROW * Math.cos(a);
    }
    return { r, h };
  });
  const around = 2 * b.straight + Math.PI * o.width;
  return { rows, segs: segsOf(bands), bottomW: o.length, topW: o.length + 2 * r, curve: true, table: pts.map((p, i) => ({ n: i + 1, height: p.h, around: r1(around + 2 * Math.PI * p.r) })) };
}
/** Front width at row n. */
const wideAt = (w: WallSpec, n: number) => (w.curve ? w.bottomW + (aroundAt(w, n) - w.table[0].around) / Math.PI : w.bottomW + ((w.topW - w.bottomW) * n) / w.rows);
/** Widest part of a rounded wall, and the row it is at. */
export const widest = (w: WallSpec) => w.table.reduce((a, p) => (wideAt(w, p.n) > a.width + 1e-6 ? { n: p.n, width: wideAt(w, p.n), height: p.height } : a), { n: 1, width: w.bottomW, height: 0 });
export const topSize = (b: BaseSpec, w: WallSpec) => {
  const o = baseSize(b);
  const grow = w.topW - w.bottomW;
  return { length: o.length + grow, width: o.width + grow, height: heightAt(w, w.rows) };
};

/* ------------------------------------------------------------------ tables */
export const baseTable = (b: BaseSpec, title = "তলার প্রতি পাক") => {
  let total = 0;
  const rows: BaseRow[] = Array.from({ length: b.turns }, (_, i) => {
    const n = i + 1;
    const c = turnCm(n, cordStraight(b));
    const o = baseSize(b, n);
    total += c / 100;
    return { n, cord: b.segs.find((s) => n >= s.from && n <= s.to)!.cord, length: r1(o.length), width: r1(o.width), cm: r1(c), totalM: Math.round(total * 100) / 100 };
  });
  return { title, kind: "base" as const, rows };
};
export const wallTable = (w: WallSpec, title = "দেয়ালের মাপ মিলানোর টেবিল") => {
  const rows: WallRow[] = w.table.filter((p) => p.n > 1 && (!w.curve || p.n === 2 || p.n % 5 === 0 || w.segs.some((s) => s.to === p.n))).map((p) => ({ n: p.n, cord: w.segs.find((s) => p.n >= s.from && p.n <= s.to)!.cord, height: r1(p.height), around: r1(p.around) }));
  return { title, kind: "wall" as const, rows };
};
/** Cord per part in metres, then the sum, 10% extra and the total. */
export function cordTable(parts: [string, Amount][]): CordRow[] {
  const line = (part: string, a: Amount): CordRow => {
    const v: Amount = { ivory: 0, mustard: 0, sky: 0 };
    for (const c of CORDS) if (a[c] !== undefined) v[c] = r1(a[c]);
    return { part, ...v, total: r1(CORDS.reduce((t, c) => t + (v[c] ?? 0), 0)) };
  };
  const rows = parts.map(([n, a]) => line(n, a));
  const sum = (list: CordRow[]) => Object.fromEntries(CORDS.filter((c) => list.some((r) => r[c] !== undefined)).map((c) => [c, list.reduce((t, r) => t + (r[c] ?? 0), 0)])) as Amount;
  const used = line("যোগফল", sum(rows));
  const extra = line("১০% বাড়তি", Object.fromEntries(CORDS.filter((c) => used[c] !== undefined).map((c) => [c, used[c]! * 0.1])) as Amount);
  return [...rows, used, extra, line("মোট, ESTIMATED", sum([used, extra]))];
}
export const amounts = { base: cordsOfBase, wall: cordsOfWall };
/** 7.5 m of thread for each metre of cord, rounded up to 50 m, as the handbook does. */
export const threadOf = (t: CordRow[]) => Math.ceil((t.find((r) => r.part === "যোগফল")!.total * 7.5) / 50) * 50;
export const totalOf = (t: CordRow[]) => t[t.length - 1].total;
/** 7 to 8 g per metre of the cord that stays in the piece, the handbook's guess. */
export const weightOf = (t: CordRow[]) => {
  const m = t.find((r) => r.part === "যোগফল")!.total;
  const g = (v: number) => bn(Math.round((m * v) / 10) * 10);
  return `${g(7)}–${g(8)} গ্রাম`;
};
const half = (v: number) => Math.round(v * 2) / 2;
/** The handbook's times work out at about 15 to 35 m of cord an hour. `joining` adds our guess, in hours, for placing and joining parts. */
export const hoursOf = (t: CordRow[], joining: [number, number] = [0, 0]) => {
  const m = totalOf(t);
  const h = (v: number) => bn(Math.max(0.5, Math.round((m / v) * 2) / 2));
  return joining[1] ? `${bn(half(m / 35 + joining[0]))} থেকে ${bn(half(m / 15 + joining[1]))} ঘণ্টা` : `${h(35)} থেকে ${h(15)} ঘণ্টা`;
};
export const adjustOf = (turns: number, rows: number | null) =>
  Object.fromEntries((["3.6", "3.8", "4.0", "4.2"] as const).map((w) => [w, { turns: Math.round((turns * 4) / +w), rows: rows === null ? null : Math.round((rows * 4) / +w) }])) as Record<"3.6" | "3.8" | "4.0" | "4.2", { turns: number; rows: number | null }>;

/* ------------------------------------------------------------------ measured drawings */
const f = (v: number) => v.toFixed(2);
type D1 = { t: string; /** horizontal: x1,x2,y; vertical: y1,y2,x */ h?: [number, number, number]; v?: [number, number, number]; from?: number };
/** Picture region in cm (x right, y down) with measurement lines on top. */
export function drawing(caption: string, box: [number, number, number, number], inner: string, dims: D1[]): Drawing {
  const size = Math.max(box[2], box[3], 14);
  const fs = size * 0.058;
  let [x0, y0, x1, y1] = [box[0], box[1], box[0] + box[2], box[1] + box[3]];
  let s = inner;
  const arrow = `class="hb-d" marker-start="url(#hb-a)" marker-end="url(#hb-a)"`;
  for (const d of dims) {
    if (d.h) {
      const [a, b, y] = d.h;
      if (d.from !== undefined) s += `<path class="hb-x" d="M${f(a)} ${f(d.from)}V${f(y)}M${f(b)} ${f(d.from)}V${f(y)}"/>`;
      const below = y >= (d.from ?? y - 1);
      s += `<path ${arrow} d="M${f(a)} ${f(y)}H${f(b)}"/><text x="${f((a + b) / 2)}" y="${f(below ? y + fs * 1.1 : y - fs * 0.4)}" font-size="${f(fs)}" text-anchor="middle">${d.t}</text>`;
      y0 = Math.min(y0, y - fs * 1.4);
      y1 = Math.max(y1, y + fs * 1.4);
    } else if (d.v) {
      const [a, b, x] = d.v;
      if (d.from !== undefined) s += `<path class="hb-x" d="M${f(d.from)} ${f(a)}H${f(x)}M${f(d.from)} ${f(b)}H${f(x)}"/>`;
      s += `<path ${arrow} d="M${f(x)} ${f(a)}V${f(b)}"/><text transform="translate(${f(x + fs * 1.1)} ${f((a + b) / 2)}) rotate(-90)" font-size="${f(fs)}" text-anchor="middle">${d.t}</text>`;
      x0 = Math.min(x0, x - fs * 0.5);
      x1 = Math.max(x1, x + fs * 1.5);
    }
  }
  return { viewBox: [x0, y0, x1 - x0, y1 - y0].map(f).join(" "), sw: size * 0.0045, inner: s, caption };
}
/** Region of a rendered view, shared with scripts/render so picture and lines agree. */
export type Region = [number, number, number, number];
export const pic = (id: NewId, view: string, r: Region) => `<image href="/new/${id}-${view}.webp" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" preserveAspectRatio="none"/>`;

/** The five views of a basket or tray that stands on a flat base. */
export function basketRegions(b: BaseSpec, w: WallSpec): Record<"front" | "back" | "side" | "top" | "bottom", Region> {
  const top = topSize(b, w);
  const belly = w.curve ? widest(w).width - w.topW : 0;
  const t = { ...top, length: top.length + belly, width: top.width + belly };
  const g = (x: number, y: number): Region => [-x / 2 - 0.5, -y / 2 - 0.5, x + 1, y + 1].map(r1) as Region;
  const up = (x: number): Region => [-x / 2 - 0.5, -t.height - 0.9, x + 1, t.height + 1.2].map(r1) as Region;
  return { front: up(t.length), back: up(t.length), side: up(t.width), top: g(t.length, t.width), bottom: g(t.length, t.width) };
}
export function basketViews(id: NewId, b: BaseSpec, w: WallSpec): Drawing[] {
  const R = basketRegions(b, w);
  const t = topSize(b, w);
  const o = baseSize(b);
  const g = Math.max(t.length, 14) * 0.09;
  const L = t.length / 2;
  const W = t.width / 2;
  const H = t.height;
  const flat = (v: "top" | "bottom", x: number, y: number) => [
    { t: cm(2 * x), h: [-x, x, W + g] as [number, number, number], from: 0 },
    ...(b.straight ? [{ t: cm(2 * y), v: [-y, y, L + g] as [number, number, number], from: 0 }] : []),
  ];
  return [
    drawing("সামনে থেকে", R.front, pic(id, "front", R.front), [
      { t: cm(o.length), h: [-o.length / 2, o.length / 2, g], from: 0 },
      { t: cm(t.length), h: [-L, L, -H - g], from: -H },
      { t: cm(H), v: [0, -H, L + g], from: L },
    ]),
    drawing("পেছনে থেকে", R.back, pic(id, "back", R.back), [{ t: cm(H), v: [0, -H, L + g], from: L }]),
    drawing("পাশে থেকে", R.side, pic(id, "side", R.side), [
      { t: cm(o.width), h: [-o.width / 2, o.width / 2, g], from: 0 },
      { t: cm(t.width), h: [-W, W, -H - g], from: -H },
    ]),
    drawing("উপরে থেকে", R.top, pic(id, "top", R.top), flat("top", L, W)),
    drawing("নিচে থেকে", R.bottom, pic(id, "bottom", R.bottom), flat("bottom", o.length / 2, o.width / 2)),
  ];
}
const stadium = (s: number, r: number) => `M${f(-s)} ${f(-r)}H${f(s)}A${f(r)} ${f(r)} 0 0 1 ${f(s)} ${f(r)}H${f(-s)}A${f(r)} ${f(r)} 0 0 1 ${f(-s)} ${f(-r)}Z`;
/** Rings of a flat piece seen from above. */
export function rings(b: BaseSpec, cx = 0, cy = 0) {
  const gap = b.open ?? 0;
  let s = `<g transform="translate(${f(cx)} ${f(cy)})">`;
  for (const g of [...b.segs].reverse()) for (let n = g.to; n >= g.from; n--) s += `<path d="${stadium(b.straight / 2, gap + ROW * n)}" fill="${HEX[g.cord]}" stroke="#12303f" stroke-opacity="0.5" stroke-width="0.05"/>`;
  if (gap) s += `<path d="${stadium(b.straight / 2, gap)}" fill="#fff" stroke="#12303f" stroke-width="0.08"/>`;
  return s + "</g>";
}
export function basePart(b: BaseSpec, caption: string): Drawing {
  const o = baseSize(b);
  const L = o.length / 2;
  const W = o.width / 2;
  const g = Math.max(o.length, 14) * 0.09;
  const s = b.straight / 2;
  return drawing(caption, [-L, -W, 2 * L, 2 * W], rings(b), [
    { t: cm(o.length), h: [-L, L, W + g], from: 0 },
    { t: cm(o.width), v: [-W, W, L + g], from: 0 },
    ...(s ? [{ t: `সোজা অংশ ${cm(b.straight)}`, h: [-s, s, -W - g] as [number, number, number], from: 0 }] : []),
  ]);
}
export function wallPart(b: BaseSpec, w: WallSpec, caption: string): Drawing {
  const t = topSize(b, w);
  const half = (n: number) => wideAt(w, n) / 2;
  const y = (n: number) => f(-heightAt(w, n));
  let s = "";
  for (let n = 1; n <= w.rows; n++) {
    const c = w.segs.find((g) => n >= g.from && n <= g.to)!.cord;
    s += `<path d="M${f(-half(n - 1))} ${y(n - 1)}L${f(-half(n))} ${y(n)}H${f(half(n))}L${f(half(n - 1))} ${y(n - 1)}Z" fill="${HEX[c]}" stroke="#12303f" stroke-opacity="0.5" stroke-width="0.05"/>`;
  }
  const L = t.length / 2;
  const g = Math.max(t.length, 14) * 0.09;
  if (w.curve) {
    const m = widest(w);
    const M = m.width / 2;
    return drawing(caption, [-M, -t.height, 2 * M, t.height], s, [
      { t: `তলা ${cm(w.bottomW)}`, h: [-w.bottomW / 2, w.bottomW / 2, g], from: 0 },
      { t: `মুখ ${cm(t.length)}`, h: [-L, L, -t.height - g], from: -t.height },
      { t: `সবচেয়ে চওড়া ${cm(m.width)}`, h: [-M, M, -m.height] },
      { t: cm(t.height), v: [0, -t.height, M + g], from: L },
    ]);
  }
  return drawing(caption, [-L, -t.height, 2 * L, t.height], s, [
    { t: cm(w.bottomW), h: [-w.bottomW / 2, w.bottomW / 2, g], from: 0 },
    { t: `উপরে ${cm(t.length)}`, h: [-L, L, -t.height - g], from: -t.height },
    { t: cm(t.height), v: [0, -t.height, L + g], from: L },
  ]);
}

/** Checks that hold for every piece in this app. `tol` is the allowed difference in cm. */
export const commonChecks = (tol: number, stands: boolean) => [
  { title: "মাপ ঠিক", detail: `নকশা থেকে পার্থক্য ${bnr(tol)} সেমির মধ্যে` },
  { title: "দুই পাশ সমান", detail: `বিপরীত দিকের মাপের পার্থক্য ${bnr(tol)} সেমির কম` },
  { title: "আলোতে ধরে ফাঁক নেই", detail: "আলো ঢোকে না" },
  { title: "প্রতিটি সেলাই দুই কর্ড ধরেছে", detail: "১০ জায়গায় টেনে দেখুন" },
  { title: stands ? "তলা সমান বসে" : "টেবিলে সমতল", detail: stands ? "টলে না" : "কিনারা ওঠে না, ঢেউ নেই" },
  { title: "কোনো আলগা মাথা নেই", detail: "সুতা ও কর্ডের মাথা গোঁজা" },
  { title: "কিনারা পরিষ্কার", detail: "শেষ মাথায় ধাপ নেই" },
];
export type NewData = HandbookProduct;
