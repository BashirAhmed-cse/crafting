import { bn } from "@/lib/bn";
import { ovalSize } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Amount, BaseSpec, Cord, Drawing } from "../types";
import { cordLine, dash, line, zig, type Pt } from "./draw";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, pic, rings, threadOf, type Region } from "./spec";

/**
 * Little Paw Mat: one oval pad and four oval toes, each with its own ivory rings, and two rows of cord around everything.
 * Positions are in cm from the middle of the pad, x to the right and y towards the toes.
 */
export const pad = base(7.2, [["mustard", 32], ["ivory", 35]]);
export const toe = base(2.4, [["mustard", 10], ["ivory", 12]]);
const PR = 14; // half the width of the pad
const TR = 4.8;
const HALF = pad.straight / 2;
const FILLET = 2.5; // the outline rounds each notch instead of going into its corner

interface Piece { a: Pt; b: Pt; r: number }
export interface Toe { at: Pt; deg: number; inner: Pt; touch: Pt; dir: number }
const reach = PR + TR;
/** Every toe touches the pad and the toe next to it. */
const first = Math.acos((TR - HALF) / reach);
const step = 2 * Math.asin(TR / reach);
const makeToe = (phi: number, side: 1 | -1): Toe => {
  const c = Math.cos(phi) * side;
  const s = Math.sin(phi);
  const from: Pt = [HALF * side, 0];
  const p = (d: number): Pt => [from[0] + c * d, from[1] + s * d];
  return { at: p(reach + toe.straight / 2), deg: (Math.atan2(s, c) * 180) / Math.PI, inner: p(reach), touch: p(PR), dir: Math.atan2(s, c) };
};
/** Left to right. */
export const toes: Toe[] = [makeToe(first - step, -1), makeToe(first, -1), makeToe(first, 1), makeToe(first - step, 1)];
const piece = (t: Toe): Piece => {
  const h = toe.straight;
  return { a: t.inner, b: [t.inner[0] + h * Math.cos(t.dir), t.inner[1] + h * Math.sin(t.dir)], r: TR };
};
const pieces: Piece[] = [{ a: [-HALF, 0], b: [HALF, 0], r: PR }, ...toes.map(piece)];

const nearest = (p: Pt, { a, b }: Piece): Pt => {
  const d: Pt = [b[0] - a[0], b[1] - a[1]];
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2)));
  return [a[0] + d[0] * t, a[1] + d[1] * t];
};
const gap = (p: Pt, s: Piece) => { const n = nearest(p, s); return Math.hypot(p[0] - n[0], p[1] - n[1]) - s.r; };
/** Points around a piece at distance `d` from its edge, clockwise seen from above. */
function around(s: Piece, d: number, step = 0.12): Pt[] {
  const ax = Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]);
  const r = s.r + d;
  const out: Pt[] = [];
  const n = Math.ceil((Math.PI * r) / step);
  for (let i = 0; i <= n; i++) out.push([s.b[0] + r * Math.cos(ax + Math.PI / 2 - (Math.PI * i) / n), s.b[1] + r * Math.sin(ax + Math.PI / 2 - (Math.PI * i) / n)]);
  const m = Math.ceil(Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]) / step);
  const side = (p: Pt, q: Pt) => { for (let i = 1; i < m; i++) out.push([p[0] + ((q[0] - p[0]) * i) / m, p[1] + ((q[1] - p[1]) * i) / m]); };
  const off = (p: Pt, g: number): Pt => [p[0] + r * Math.cos(g), p[1] + r * Math.sin(g)];
  side(off(s.b, ax - Math.PI / 2), off(s.a, ax - Math.PI / 2));
  for (let i = 0; i <= n; i++) out.push(off(s.a, ax - Math.PI / 2 - (Math.PI * i) / n));
  side(off(s.a, ax + Math.PI / 2), off(s.b, ax + Math.PI / 2));
  return out;
}
const order = [0, 1, 2, 3, 4];
/** Middle of the round bend in each notch: pad to toe 1, toe 1 to 2, and so on back to the pad. */
export const notches: Pt[] = order.map((i) => {
  const A = pieces[i];
  const B = pieces[(i + 1) % 5];
  let best: Pt = [0, 0];
  let score = Infinity;
  for (const p of around(A, FILLET, 0.02)) {
    const v = Math.abs(gap(p, B) - FILLET) + 10 * Math.max(0, FILLET - 0.05 - Math.min(...pieces.map((s) => gap(p, s))));
    if (v < score) { score = v; best = p; }
  }
  return best;
});
/** Middle line of a cord laid around the whole paw, starting at the bottom middle, clockwise. */
export function outline(d: number): Pt[] {
  const out: Pt[] = [];
  const start: Pt = [0, -PR - d];
  const closest = (l: Pt[], p: Pt) => l.reduce((k, q, i) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(l[k][0] - p[0], l[k][1] - p[1]) ? i : k), 0);
  const on = (v: Pt, s: Piece): Pt => { const n = nearest(v, s); const l = Math.hypot(v[0] - n[0], v[1] - n[1]); return [n[0] + ((v[0] - n[0]) * (s.r + d)) / l, n[1] + ((v[1] - n[1]) * (s.r + d)) / l]; };
  const walk = (s: Piece, p: Pt, q: Pt) => { const l = around(s, d); let i = closest(l, p); const j = closest(l, q); for (let g = 0; g <= l.length; g++) { out.push(l[i]); if (i === j) break; i = (i + 1) % l.length; } };
  let from = start;
  order.forEach((i) => {
    const s = pieces[i];
    const v = notches[i];
    const next = pieces[(i + 1) % 5];
    walk(s, from, on(v, s));
    const p = on(v, s);
    const q = on(v, next);
    const g0 = Math.atan2(p[1] - v[1], p[0] - v[0]);
    let g1 = Math.atan2(q[1] - v[1], q[0] - v[0]);
    while (g1 < g0) g1 += 2 * Math.PI;
    for (let k = 1; k < 24; k++) { const g = g0 + ((g1 - g0) * k) / 24; out.push([v[0] + (FILLET - d) * Math.cos(g), v[1] + (FILLET - d) * Math.sin(g)]); }
    from = q;
  });
  walk(pieces[0], from, start);
  return out;
}
const lengthOf = (p: Pt[]) => p.slice(1).reduce((t, q, i) => t + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
export const row1 = outline(0.2);
export const row2 = outline(0.6);
export const row1Cm = lengthOf(row1);
export const row2Cm = lengthOf(row2);
const edge = outline(0.8);
const xs = edge.map((p) => p[0]);
const ys = edge.map((p) => p[1]);
export const total = { length: Math.max(...xs) - Math.min(...xs), width: Math.max(...ys) - Math.min(...ys) };
export const region: Region = [Math.min(...xs) - 0.5, -Math.max(...ys) - 0.5, total.length + 1, total.width + 1].map((v) => Math.round(v * 10) / 10) as Region;
export const sideRegion: Region = [region[0], -1, region[2], 1.4];

/* ---------------------------------------------------------------- drawing */
export const flip = (p: Pt[]): Pt[] => p.map(([x, y]) => [x, -y]);
/** The inner turns in one colour, the outer rings in another. */
const tint = (b: BaseSpec, c: Cord, ring: Cord) => ({ ...b, segs: b.segs.map((s, i) => ({ ...s, cord: i ? ring : c })) });
/** Share of the outline that is laid, 0 to 1. */
export const part = (p: Pt[], share: number) => p.slice(0, Math.max(2, Math.round(p.length * share)));
export function plan(c: { pad: Cord; toes: Cord; edge: Cord } = { pad: "mustard", toes: "mustard", edge: "ivory" }, upTo = 9, rows: [number, number] = [1, 1], o = 1) {
  let s = `<g opacity="${o}">${rings(tint(pad, c.pad, c.edge))}`;
  toes.forEach((t, i) => { if (upTo > i) s += `<g transform="translate(${t.at[0].toFixed(2)} ${(-t.at[1]).toFixed(2)}) rotate(${(-t.deg).toFixed(2)})">${rings(tint(toe, c.toes, c.edge))}</g>`; });
  s += "</g>";
  if (rows[0]) s += cordLine(line(flip(part(row1, rows[0]))), c.edge);
  if (rows[1]) s += cordLine(line(flip(part(row2, rows[1]))), c.edge);
  return s;
}
const seam = (p: Pt, dir: number, len: number) => zig([[p[0] - (Math.cos(dir) * len) / 2, -(p[1] - (Math.sin(dir) * len) / 2)], [p[0] + (Math.cos(dir) * len) / 2, -(p[1] + (Math.sin(dir) * len) / 2)]], 0.3, 0.3);
export const toeTouch: Pt[] = [0, 1, 2].map((i) => [(toes[i].inner[0] + toes[i + 1].inner[0]) / 2, (toes[i].inner[1] + toes[i + 1].inner[1]) / 2]);
export const seams = {
  pad: toes.map((t) => seam(t.touch, t.dir + Math.PI / 2, 1.8)),
  toes: toeTouch.map((p, i) => seam(p, Math.atan2(toes[i + 1].inner[1] - toes[i].inner[1], toes[i + 1].inner[0] - toes[i].inner[0]) + Math.PI / 2, 1.5)),
};
const cm1 = (v: number) => bn((Math.round(v * 10) / 10).toString());
export const layout = (): Drawing =>
  drawing("জোড়ার নকশা", region, dash(`M0 ${region[1]}V${region[1] + region[3]}`, 0.16) + plan(undefined, 9, [0, 0], 0.6), [
    { t: `${cm1(toes[3].at[0])}`, h: [0, toes[3].at[0], region[1] - 1.6], from: -toes[3].at[1] },
    { t: `${cm1(toes[2].at[0])}`, h: [0, toes[2].at[0], region[1] + region[3] + 1.6], from: -toes[2].at[1] },
    { t: `${cm1(toes[3].at[1])}`, v: [-toes[3].at[1], 0, region[0] + region[2] + 1.6], from: toes[3].at[0] },
    { t: `${cm1(toes[2].at[1])}`, v: [-toes[2].at[1], 0, region[0] - 1.8], from: toes[2].at[0] },
  ]);

/* ---------------------------------------------------------------- data */
const times = (a: Amount, n: number) => ({ ivory: a.ivory * n, mustard: a.mustard * n, sky: a.sky * n });
export const cordsFor = (c: { pad: Cord; toes: Cord; edge: Cord }) => {
  const zero = (): Amount => ({ ivory: 0, mustard: 0, sky: 0 });
  const rim = zero();
  rim[c.edge] = (row1Cm + row2Cm) / 100;
  const left = zero();
  left[c.pad] += 0.3;
  left[c.edge] += 0.2;
  return cordTable([["বড় প্যাড", amounts.base(tint(pad, c.pad, c.edge))], ["চারটি আঙুল", times(amounts.base(tint(toe, c.toes, c.edge)), 4)], ["চারপাশের ২ সারি", rim], ["ফিনিশিং ও জোড়া", left]]);
};
const cord = cordsFor({ pad: "mustard", toes: "mustard", edge: "ivory" });
const o = ovalSize(toe.straight, toe.turns);
export const paw: HandbookProduct = {
  views: [
    drawing("উপরে থেকে", region, pic("paw", "top", region), [
      { t: `${cm1(total.length)} সেমি`, h: [-total.length / 2, total.length / 2, region[1] + region[3] + 2.4], from: 0 },
      { t: `${cm1(total.width)} সেমি`, v: [region[1] + 0.5, region[1] + region[3] - 0.5, region[0] + region[2] + 2.4], from: 0 },
    ]),
    drawing("নিচে থেকে", region, pic("paw", "bottom", region), []),
    drawing("পাশে থেকে: এক কর্ড পুরু", sideRegion, pic("paw", "side", sideRegion), [{ t: `${cm1(total.length)} সেমি`, h: [-total.length / 2, total.length / 2, 3], from: 0 }]),
  ],
  parts: [basePart(pad, "বড় প্যাড: ৩৫ পাক, শেষ ৩ পাক সাদা"), basePart(toe, `আঙুল: ১২ পাক, শেষ ২ পাক সাদা, ৪টি, ${cm1(o.length)} × ${cm1(o.width)} সেমি`), layout()],
  rowTables: [baseTable(pad, "বড় প্যাডের প্রতি পাক"), baseTable(toe, "আঙুলের প্রতি পাক")],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.5, false),
  unsure: [
    "এই ম্যাট এখনো একবারও বানানো হয়নি। ছবিতে মাপ লেখা ছিল না, সব মাপ আমাদের প্রস্তাব।",
    "আঙুল ও প্যাড শুধু ছোট জায়গায় ছোঁয়। চারপাশের দুই সারি জোড়াকে কতটা শক্ত করে, তা পরীক্ষা করতে হবে।",
    "নিচে পিছলায়। কর্ডের ম্যাট একা মেঝেতে রাখবেন না, আলাদা অ্যান্টি-স্লিপ আন্ডারলে দরকার।",
    "১০ সারির চওড়া ৪.০ সেমি ধরা। অন্য রকম হলে নকশার কাগজ নতুন মাপে আঁকতে হবে।",
    "সাদা কিনারা কত চওড়া, তা ছবি দেখে আন্দাজ করা। ছবিতে মাপ লেখা নেই।",
    "ধোয়া ও টেকসই পরীক্ষা হয়নি। সময়, কর্ড ও সুতা হিসাব করে বের করা।",
  ],
  steps: [
    { title: "সোজা কর্ড ঘুরিয়ে পাশে লাগানো", fields: [], frame: 1 },
    { title: "প্যাড সমতল রেখে বড় করা", fields: [], frame: 2 },
    { title: "একটি আঙুল", fields: [], frame: 3 },
    { title: "প্যাডের পাশে চার আঙুল", fields: [], frame: 4 },
    { title: "চারপাশের প্রথম সারি", fields: [], frame: 5 },
    { title: "দ্বিতীয় সারি ও শেষ মাথা", fields: [], frame: 6 },
    { title: "শেষ করা ম্যাট", fields: [], frame: 7 },
  ],
};
export const pawAdjust = adjustOf(35, null);
