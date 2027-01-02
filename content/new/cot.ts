import { bn, cm } from "@/lib/bn";
import { baseSize } from "@/lib/geometry";
import type { Amount, BaseSpec, Cord, Drawing, NewId, UShape, WallSpec } from "../types";
import { HEX, type Pt } from "./draw";
import { arc, cordOn, lenOf, NONE, seamOn, straight } from "./free";
import { tallRegions, view } from "./round";
import { drawing, pic, rings, topSize, wallPart, widest, type Region } from "./spec";

/** Measuring and drawing pieces for the cotton products of January 2027. Free of the step helpers, because the measurement files load first. */
export const only = (a: Partial<Amount>): Amount => ({ ...NONE, ...a });
export const r1 = (r: number[]): Region => r.map((v) => Math.round(v * 10) / 10) as Region;
export type Dims = Parameters<typeof drawing>[3];
export const UNSURE = {
  first: "এটি এখনো একবারও বানানো হয়নি। ছবিতে মাপ লেখা নেই, তাই সব মাপ আমাদের প্রস্তাব।",
  ten: "১০ সারির চওড়া ৪.০ সেমি ধরা হয়েছে, এখনো মাপা হয়নি। আপনার মেশিনে অন্য রকম হলে পাক ও সারির সংখ্যা বদলাবে।",
  sums: "সময়, কর্ড, ওজন ও সুতা হিসাব করে বের করা, মেপে নয়।",
  load: "হ্যান্ডেল কত ওজন নিতে পারবে জানা নেই। পরীক্ষার আগে ভারী জিনিস দেবেন না।",
  slip: "মেঝেতে পিছলে যেতে পারে। নিচে পিছল-রোধক মাদুর ছাড়া ব্যবহার করবেন না।",
};
/** Views, top to bottom, of something that lies flat and is one cord thick. */
export const matRegions = (L: number, W = L) => {
  const g = Math.max(L, W) * 0.012 + 0.3, top = r1([-L / 2 - g, -W / 2 - g, L + 2 * g, W + 2 * g]);
  return { top, bottom: top, side: r1([-W / 2 - g, -1.6, W + 2 * g, 2.4]) };
};
export const matViews = (id: NewId, L: number, W = L, extra: Dims = []): Drawing[] => {
  const R = matRegions(L, W), k = Math.max(L, W) * 0.07;
  return [
    drawing("উপরে থেকে", R.top, pic(id, "top", R.top), [{ t: cm(L), h: [-L / 2, L / 2, W / 2 + k], from: 0 }, ...(W !== L ? [{ t: cm(W), v: [-W / 2, W / 2, L / 2 + k] as [number, number, number], from: 0 }] : []), ...extra]),
    drawing("পাশে থেকে: এক কর্ড পুরু, প্রায় ০.৪ সেমি", R.side, pic(id, "side", R.side), [{ t: cm(W), h: [-W / 2, W / 2, 2.6], from: 0 }]),
    drawing("নিচে থেকে", R.bottom, pic(id, "bottom", R.bottom), []),
  ];
};

/* ------------------------------------------------------------------ upside-down U handles */
/** `span`: middle of one leg to middle of the other. `depth`: how far the legs go down on the wall. `above`: rim to the middle of the band at the top. */
export interface Hand { span: number; depth: number; above: number; rows: number; cord: Cord }
/** Row k, from the left foot over the top to the right foot. y is 0 at the rim. */
export const handRow = (h: Hand, k: number): Pt[] => {
  const a = h.span / 2 + (k - (h.rows + 1) / 2) * 0.4, top = h.above - h.span / 2;
  return [...straight([-a, -h.depth], [-a, top]), ...arc([0, top], a, 180, 0).slice(1), ...straight([a, top], [a, -h.depth]).slice(1)];
};
export const handShape = (h: Hand): UShape => ({ cord: h.cord, span: h.span, height: h.depth + h.above, lens: Array.from({ length: h.rows }, (_, i) => Math.round(lenOf(handRow(h, i + 1)) * 10) / 10) });
/** One handle, with the small turns at the feet. */
export const handCm = (h: Hand) => handShape(h).lens.reduce((a, b) => a + b, 0) + (h.rows - 1) * 0.6;
export const handWide = (h: Hand) => h.rows * 0.4;
export const handSvg = (h: Hand, upTo = h.rows) => Array.from({ length: upTo }, (_, i) => cordOn(handRow(h, i + 1), h.cord)).join("") + Array.from({ length: Math.max(0, upTo - 1) }, (_, i) => seamOn(handRow(h, i + 1.5), 0.18, 0.5)).join("");
/** The handle lying on its side, so it fills the width of a phone. */
export const handPart = (h: Hand, caption: string): Drawing => {
  const H = h.depth + h.above + handWide(h) / 2, W = h.span + handWide(h), x = h.depth - H / 2;
  return drawing(caption, [-H / 2 - 0.4, -W / 2 - 0.4, H + 0.8, W + 0.8], `<g transform="translate(${x.toFixed(2)} 0) rotate(90)">${handSvg(h)}</g><path d="M${x} ${-W / 2 - 0.8}V${W / 2 + 0.8}" stroke="#12303f" stroke-width="0.12" stroke-dasharray="0.5 0.35"/>`, [
    { t: `মুখের ওপরে ${cm(h.above)}`, h: [x, x + h.above, W / 2 + H * 0.08], from: 0 }, { t: `দেয়ালে ${cm(h.depth)}`, h: [x - h.depth, x, -W / 2 - H * 0.08], from: 0 }, { t: cm(h.span), v: [-h.span / 2, h.span / 2, H / 2 + H * 0.06], from: 0 },
  ]);
};


/* ------------------------------------------------------------------ baskets and bags with a base and one wall */
const bare = (s: string) => s.replace(/<(path class="hb-|text)[\s\S]*$/, "");
/** Wall from the front, its handle behind it, and the base below. Used for the colour sets. */
export const vesselArt = (b: BaseSpec, w: WallSpec, h?: Hand): Drawing => {
  const t = topSize(b, w), L = (w.curve ? widest(w).width : t.length), W = baseSize(b).width, up = h ? h.above + 1 : 0.6, y = -W / 2 - 1.5;
  return drawing("", [-L / 2, y - t.height - up, L, t.height + up + 1.5 + W], `<g transform="translate(0 ${y})">${bare(wallPart(b, w, "").inner)}${h ? `<g transform="translate(0 ${-t.height})">${handSvg(h)}</g>` : ""}</g>${rings(b)}`, []);
};
/** Front, side, back, top and bottom with handles above the rim. `ends`: the handles sit on the two ends, not on the front and back. */
export const vesselViews = (id: NewId, b: BaseSpec, w: WallSpec, h: { above: number; wide?: number } | null, extra: { front?: Dims; side?: Dims } = {}): Drawing[] => {
  const R = vesselRegions(b, w, h), t = topSize(b, w), o = baseSize(b), g = Math.max(t.length, 14) * 0.09, H = t.height, L = t.length / 2, W = t.width / 2, top = H + (h?.above ?? 0);
  return [
    view(id, "front", "সামনে থেকে", R.front, [{ t: `তলা ${cm(o.length)}`, h: [-o.length / 2, o.length / 2, g], from: 0 }, { t: `মুখ ${cm(t.length)}`, h: [-L, L, -top - g], from: -H }, { t: cm(H), v: [0, -H, L + g], from: L }, ...(extra.front ?? [])]),
    view(id, "back", "পেছনে থেকে", R.back, h ? [{ t: `মোট ${cm(top)}`, v: [0, -top, L + g], from: L }] : []),
    view(id, "side", "পাশে থেকে", R.side, [...(b.straight ? [{ t: `মুখ ${cm(t.width)}`, h: [-W, W, -top - g] as [number, number, number], from: -H }, { t: `তলা ${cm(o.width)}`, h: [-o.width / 2, o.width / 2, g] as [number, number, number], from: 0 }] : []), ...(extra.side ?? [])]),
    view(id, "top", "উপরে থেকে", R.top, [{ t: cm(t.length), h: [-L, L, W + g], from: 0 }, ...(b.straight ? [{ t: cm(t.width), v: [-W, W, L + g] as [number, number, number], from: 0 }] : [])]),
    view(id, "bottom", "নিচে থেকে", R.bottom, [{ t: cm(o.length), h: [-o.length / 2, o.length / 2, W + g], from: 0 }]),
  ];
};
export const vesselRegions = (b: BaseSpec, w: WallSpec, h: { above: number; wide?: number } | null) => tallRegions(b, w, (h?.above ?? 0) + (h ? 0.8 : 0), h?.wide ?? 0);

/* ------------------------------------------------------------------ bags whose mouth is pressed flat */
/** The same wall with its mouth pressed to `depth`: the way round stays, so the front gets wider. */
export const pressed = (w: WallSpec, depth: number) => { const around = w.table.at(-1)!.around; return { width: (around - Math.PI * depth) / 2 + depth, depth }; };
export const bagRegions = (b: BaseSpec, w: WallSpec, depth: number, above: number) => {
  const o = baseSize(b), P = pressed(w, depth), H = topSize(b, w).height, W = Math.max(o.length, P.width) / 2 + 0.8, D = Math.max(o.width, topSize(b, w).width) / 2 + 1, up = (x: number): Region => r1([-x, -H - above - 0.9, 2 * x, H + above + 1.2]);
  return { front: up(W), back: up(W), side: up(D), top: r1([-W, -D, 2 * W, 2 * D]), bottom: r1([-W, -D, 2 * W, 2 * D]) };
};
export const bagViews = (id: NewId, b: BaseSpec, w: WallSpec, depth: number, above: number): Drawing[] => {
  const R = bagRegions(b, w, depth, above), o = baseSize(b), P = pressed(w, depth), H = topSize(b, w).height, g = P.width * 0.09, L = P.width / 2, W = o.width / 2;
  return [
    view(id, "front", "সামনে থেকে, মুখ চাপা", R.front, [{ t: `তলা ${cm(o.length)}`, h: [-o.length / 2, o.length / 2, g], from: 0 }, { t: `মুখ প্রায় ${cm(P.width)}`, h: [-L, L, -H - above - g], from: -H }, { t: cm(H), v: [0, -H, L + g], from: L }]),
    view(id, "back", "পেছনে থেকে", R.back, [{ t: `মোট ${cm(H + above)}`, v: [0, -H - above, L + g], from: L }]),
    view(id, "side", "পাশে থেকে", R.side, [{ t: `তলা ${cm(o.width)}`, h: [-W, W, g], from: 0 }]),
    view(id, "top", "উপরে থেকে", R.top, [{ t: `মুখ প্রায় ${cm(P.width)}`, h: [-L, L, -R.top[1] + g], from: 0 }]),
    view(id, "bottom", "নিচে থেকে", R.bottom, [{ t: cm(o.length), h: [-o.length / 2, o.length / 2, -R.bottom[1] + g], from: 0 }]),
  ];
};

/* ------------------------------------------------------------------ carrying strap on a lid */
export interface Strap { len: number; rows: number; foot: number; gap: number; cord: Cord }
/** The free part of the strap stands up as an arc on `gap`. */
export const archOf = (s: Strap) => {
  const free = s.len - 2 * s.foot; let a = 0.05, b = Math.PI - 0.01;
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Math.sin(m) / m > s.gap / free) a = m; else b = m; }
  const r = free / (2 * a); return { half: a, r, high: r * (1 - Math.cos(a)) };
};
export const strapCm = (s: Strap) => s.len * s.rows + (s.rows - 1) * 0.6;
const LINE = "#12303f";
/** Where the two ends of the strap go. 0 marks only, 1 strap laid on, 2 sewn. */
export const strapPlan = (lid: BaseSpec, s: Strap, stage: 0 | 1 | 2, caption: string): Drawing => {
  const o = baseSize(lid), w = s.rows * 0.4, k = s.gap / 2, foot = (e: number) => `<rect x="${e > 0 ? k : -k - s.foot}" y="${-w / 2}" width="${s.foot}" height="${w}" fill="${stage ? HEX[s.cord] : "none"}" stroke="${LINE}" stroke-width="0.14" ${stage ? "" : 'stroke-dasharray="0.4 0.3"'}/>`;
  const box = (e: number) => { const a = e > 0 ? k + 0.3 : -k - s.foot + 0.3, b = a + s.foot - 0.6, h = w / 2 - 0.2; return `<path d="M${a} ${-h}H${b}V${h}H${a}ZL${b} ${h}M${b} ${-h}L${a} ${h}" fill="none" stroke="#a02c2c" stroke-width="0.16"/>`; };
  return drawing(caption, [-o.length / 2, -o.width / 2, o.length, o.width], `<g opacity="0.8">${rings(lid)}</g><path d="M${-o.length / 2} 0H${o.length / 2}M0 ${-o.width / 2}V${o.width / 2}" stroke="${LINE}" stroke-width="0.08" stroke-dasharray="0.6 0.4"/>${foot(1)}${foot(-1)}${stage === 2 ? box(1) + box(-1) : ""}`, [
    { t: `ফাঁক ${cm(s.gap)}`, h: [-k, k, o.width / 2 + o.length * 0.07], from: w / 2 }, { t: cm(s.gap + 2 * s.foot), h: [-k - s.foot, k + s.foot, -o.width / 2 - o.length * 0.07], from: -w / 2 },
  ]);
};
/** Section: the cap lid over the body, with the gap between them. */
export const capCut = (body: Cord, lid: Cord, over: number): Drawing => {
  const dot = (x: number, y: number, c: Cord) => `<circle cx="${x}" cy="${y}" r="0.42" fill="${HEX[c]}" stroke="${LINE}" stroke-width="0.1"/>`, n = Math.round(over / 0.4);
  let s = ""; for (let i = 0; i < 9; i++) s += dot(-6.8 + 0.86 * i, -0.45, lid);
  for (let i = 0; i <= n; i++) s += dot(1.05, -0.45 + 0.86 * i, lid);
  for (let i = 0; i < n + 5; i++) s += dot(-0.25, 0.42 + 0.86 * i, body);
  const low = -0.45 + 0.86 * n;
  return drawing("কাটা দৃশ্য: ঢাকনা বাইরে, বাক্স ভেতরে", [-7.6, -1.6, 15, low + 6.4], s + `<text x="-3.6" y="-1.3" font-size="1" text-anchor="middle">ঢাকনা</text><text x="-2.6" y="${low + 3}" font-size="1" text-anchor="middle">বাক্স</text><text x="2" y="${low + 2.4}" font-size="0.95">দুই দেয়ালের মাঝে</text><text x="2" y="${low + 3.7}" font-size="0.95">সামান্য ফাঁক</text><path d="M2 ${low + 1.6}L0.5 ${low + 0.2}" stroke="${LINE}" stroke-width="0.14"/>`, [{ t: `ঢাকে ${cm(over)}`, v: [0, low + 0.4, 3.2], from: 1.5 }]);
};

/* ------------------------------------------------------------------ arch panels: cords nested as one U inside another */
/** `leg`: straight part of every U. Row k goes up one leg, round the top and down the other. y is 0 at the feet. */
export interface Arch { leg: number; segs: { cord: Cord; from: number; to: number }[] }
export const archRows = (a: Arch) => a.segs.at(-1)!.to;
export const archCord = (a: Arch, k: number) => a.segs.find((s) => k >= s.from && k <= s.to)!.cord;
export const archPath = (a: Arch, k: number): Pt[] => { const r = 0.4 * k - 0.2; return [...straight([-r, 0], [-r, a.leg]), ...arc([0, a.leg], r, 180, 0).slice(1), ...straight([r, a.leg], [r, 0]).slice(1)]; };
export const archRowCm = (a: Arch, k: number) => 2 * a.leg + Math.PI * (0.4 * k - 0.2);
export const archWide = (a: Arch, k = archRows(a)) => 0.8 * k;
export const archHigh = (a: Arch, k = archRows(a)) => a.leg + 0.4 * k;
/** Metres of each cord in one panel, with 0.6 cm for each turn at a foot. */
export const archMeters = (a: Arch, count = 1): Amount => { const t = { ...NONE } as Amount; for (let k = 1; k <= archRows(a); k++) t[archCord(a, k)] = (t[archCord(a, k)] ?? 0) + ((archRowCm(a, k) + 0.6) * count) / 100; return t; };
export const archSvg = (a: Arch, upTo = archRows(a)) => Array.from({ length: upTo }, (_, i) => cordOn(archPath(a, i + 1), archCord(a, i + 1))).join("");
export const archPlan = (a: Arch, caption: string, upTo = archRows(a), extra = ""): Drawing => {
  const W = archWide(a) / 2, H = archHigh(a), n = Math.max(1, upTo), g = Math.max(W * 2, H, 14) * 0.09;
  return drawing(caption, [-W, -H, 2 * W, H], archSvg(a, upTo) + extra, [{ t: cm(archWide(a, n)), h: [-archWide(a, n) / 2, archWide(a, n) / 2, g], from: 0 }, { t: cm(archHigh(a, n)), v: [-archHigh(a, n), 0, W + g], from: 0 }]);
};
/** The same part made `n` times. */
export const times = (a: Amount, n: number): Amount => Object.fromEntries(Object.entries(a).map(([c, v]) => [c, v * n])) as Amount;
