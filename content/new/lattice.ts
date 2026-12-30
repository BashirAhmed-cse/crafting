import { bn, cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { cordLine, dash, move, num, text, type Pt } from "./draw";
import { arc, lenOf, near, polar } from "./free";
import { JUTE_UNSURE, juteThread, only } from "./jute-data";
import { band, close, LINE, PAPER, ticks, weave } from "./paths";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, rings, type Region } from "./spec";

/** Lattice Loop Mat: a coil with an open middle, eight big loops of a flat band, and a ring band that goes over and under through the loops. */
export const COIL = base(0, [["jute", 6]], 1.4);
export const RC = 1.4 + 0.4 * 6;
export const WIDE = 6; // cords side by side
export const RR = 9.7; // middle of the ring band
const A = 9.4, B = 4.3, N = 1600;
/** Middle line of the loop band, one closed line. Loop 1 is at the top, then clockwise. */
export const loopLine: Pt[] = Array.from({ length: N + 1 }, (_, i) => { const f = Math.PI / 2 - (i / N) * 2 * Math.PI - Math.PI / 8; return [A * Math.cos(f) + B * Math.cos(-7 * f + 4 * Math.PI), A * Math.sin(f) + B * Math.sin(-7 * f + 4 * Math.PI)]; });
export const ringLine: Pt[] = close(arc([0, 0], RR, 90 - 22.5, -270 - 22.5).slice(0, -1));
export const RAD = A + B + WIDE * 0.2;
export const loopCm = band(loopLine, WIDE, true).reduce((t, p) => t + lenOf(p), 0);
export const ringCm = band(ringLine, WIDE, true).reduce((t, p) => t + lenOf(p), 0);
/** Where the loop band meets itself and the ring, in walking order. Every second one goes over. */
export const crossings = (() => {
  const self = weave(loopLine), out: { at: Pt; i: number; ring?: number }[] = self.map(({ at, i }) => ({ at, i }));
  const r = loopLine.map((p) => Math.hypot(p[0], p[1]) - RR);
  for (let i = 0; i < N; i++) if (r[i] * r[i + 1] < 0) out.push({ at: loopLine[i], i, ring: ((90 - 22.5 - (Math.atan2(loopLine[i][1], loopLine[i][0]) * 180) / Math.PI) % 360 + 360) % 360 });
  return out.sort((a, b) => a.i - b.i).map((x, k) => ({ ...x, over: k % 2 === 0 }));
})();
const piece = (p: Pt[], i: number, half: number): Pt[] => { const n = p.length - 1; const k = Math.round((half / lenOf(p)) * n); return Array.from({ length: 2 * k + 1 }, (_, q) => p[(((Math.round(i) - k + q) % n) + n) % n]); };
export const overs = {
  loop: crossings.filter((c) => c.over).map((c) => piece(loopLine, c.i, 1.5)),
  ring: crossings.filter((c) => c.ring !== undefined && !c.over).map((c) => piece(ringLine, (c.ring! / 360) * (ringLine.length - 1), 1.5)),
};
/** The whole weave with `loops` and `ring` cords laid so far. */
export const plan = (o: { loops?: number; ring?: number; coil?: boolean; seams?: boolean }): string => {
  const L = o.loops ?? WIDE, R = o.ring ?? WIDE, sub = (p: Pt[], n: number, closed = false) => band(p, WIDE, closed).slice(0, n).map((q) => cordLine("M" + q.map(([x, y]) => `${x.toFixed(2)} ${(-y).toFixed(2)}`).join("L"), "jute")).join("");
  return (o.coil === false ? "" : rings(COIL)) + (L ? sub(loopLine, L, true) : "") + (R ? sub(ringLine, R, true) + (L ? overs.loop.filter((_, i) => i % 1 === 0).map((p) => sub(p, L)).join("") + overs.ring.map((p) => sub(p, R)).join("") : "") : L ? overs.loop.map((p) => sub(p, L)).join("") : "") + (o.seams ? ticks(marks) : "");
};
/** Hand stitches: at every crossing, both edges. */
export const marks = crossings.filter((c) => c.over || c.ring !== undefined).flatMap((c) => { const k = Math.round(c.i), q = loopLine[(k + 4) % N], l = Math.hypot(q[0] - c.at[0], q[1] - c.at[1]) || 1, u: Pt = [(q[0] - c.at[0]) / l, (q[1] - c.at[1]) / l]; return [-0.8, 0.8].map((s) => ({ p: [c.at[0] - u[1] * s, c.at[1] + u[0] * s] as Pt, u })); });
/** Eight places where the loop band touches the coil. */
export const touch = Array.from({ length: 8 }, (_, i) => ({ p: polar(RC, 90 - 22.5 - 45 * i), u: polar(1, -22.5 - 45 * i) as Pt }));
const G: Region = [-RAD - 0.4, -RAD - 0.4, 2 * RAD + 0.8, 2 * RAD + 0.8].map((v) => Math.round(v * 10) / 10) as Region;
export const latticeRegion = G;
export const whole = (caption: string, inner: string, dims: Parameters<typeof drawing>[3] = []): Drawing => drawing(caption, G, inner, dims);
const spokes = Array.from({ length: 8 }, (_, i) => { const a = polar(RAD, 90 - 45 * i); return `M0 0L${a[0].toFixed(2)} ${(-a[1]).toFixed(2)}`; }).join("");
const tips = Array.from({ length: 8 }, (_, i) => polar(A + B, 90 - 45 * i));
/** The paper pattern: circles, eight lines and the one line the first cord follows. */
export const paper: Drawing = whole("কাগজের নকশা: তিন গোল, আট দাগ", PAPER(close(arc([0, 0], RAD, 90, -270)), 0.1) + dash(spokes, 0.08) + [RC, RR].map((r) => LINE(close(arc([0, 0], r, 90, -270)), 0.14)).join("") + tips.map(([x, y], i) => num(x * 0.93, -y * 0.93, i + 1, 1.6)).join(""), [
  { t: `মাঝের গোল ${cm(2 * RC)}`, h: [-RC, RC, RAD + 2], from: 0 }, { t: `বলয়ের দাগ ${cm(2 * RR)}`, h: [-RR, RR, RAD + 5.4], from: 0 }, { t: `বাইরের গোল ${cm(2 * RAD)}`, h: [-RAD, RAD, RAD + 8.8], from: 0 },
]);
/** The line of the loops with numbers in walking order for the first two loops. */
export const lineOnly: Drawing = whole("প্রথম দড়ির পথ: এক টানা আটটি ফাঁস", dash(spokes, 0.06) + LINE(close(arc([0, 0], RC, 90, -270)), 0.1) + cordLine("M" + band(loopLine, WIDE, true)[2].map(([x, y]) => `${x.toFixed(2)} ${(-y).toFixed(2)}`).join("L"), "jute", 1, 0.5) + tips.map(([x, y], i) => num(x * 0.72, -y * 0.72, i + 1, 1.5)).join("") + move("M-1.9 -12.6Q0 -13.6 1.9 -12.6", 0.18));
const Z: Region = [-5.2, -15.4, 10.4, 11.6];
export const zoom = (caption: string, inner: string, extra = "", dims: Parameters<typeof drawing>[3] = []) => near(caption, Z, inner, extra, dims);
export const oneLoop: Drawing = zoom("একটি ফাঁস: দুই পা নিচে একটির ওপর একটি", plan({ ring: 0 }), "", [{ t: `ফাঁস প্রায় ${cm(7)} চওড়া`, h: [-3.5, 3.5, -2.6], from: -10 }]);
export const overUnder: Drawing = zoom("বলয় এক পায়ের নিচে, অন্য পায়ের ওপরে", plan({ coil: true }), text(-2.6, -8.1, "নিচে", 0.95) + text(2.7, -8.4, "ওপরে", 0.95));
export const seams: Drawing = zoom("লাল দাগ: প্রতি মোড়ে হাতের ফোঁড়", plan({ seams: true }));
export const coilTouch: Drawing = whole("আট জায়গায় মাঝের কয়েলের সাথে ফোঁড়", plan({}) + ticks(touch, 0.7, 0.3) + touch.map(({ p }, i) => num(p[0] * 0.62, -p[1] * 0.62, i + 1, 1)).join(""));
export const wrapHole: Drawing = drawing("ভেতরের ফুটোর কিনারায় দড়ি পেঁচানো", [-4.2, -4.2, 8.4, 8.4], rings(COIL) + Array.from({ length: 26 }, (_, i) => { const a = polar(1.32, i * (360 / 26)), b = polar(1.86, i * (360 / 26) + 5); return cordLine(`M${a[0].toFixed(2)} ${(-a[1]).toFixed(2)}L${b[0].toFixed(2)} ${(-b[1]).toFixed(2)}`, "jute", 1, 0.3); }).join(""), [{ t: `ফুটো ${cm(2.6)}`, h: [-1.3, 1.3, 5.2], from: 0 }]);
const wrapCm = 26 * 1.9;
const cord = cordTable([
  ["মাঝের কয়েল", amounts.base(COIL)], ["ফুটোর কিনারা পেঁচানো", only({ jute: wrapCm / 100 })], ["আট ফাঁসের ফিতা", only({ jute: loopCm / 100 })], ["ভেতর দিয়ে যাওয়া বলয়", only({ jute: ringCm / 100 })], ["ফিনিশিং ও জোড়া", only({ jute: 0.6 })],
]);
export const loopsPart: Drawing = whole("আট ফাঁসের ফিতা, ছয় দড়ি পাশাপাশি", plan({ ring: 0, coil: false }), [{ t: cm(2 * RAD), h: [-RAD, RAD, RAD + 2.4], from: 0 }]);
export const ringPart: Drawing = whole("বলয়ের ফিতা, ছয় দড়ি পাশাপাশি", plan({ loops: 0, coil: false }), [{ t: `মাঝ থেকে মাঝ ${cm(2 * RR)}`, h: [-RR, RR, RAD + 2.4], from: 0 }]);
export const lattice: HandbookProduct = {
  views: [
    whole("উপরে থেকে (আঁকা)", plan({}), [{ t: cm(2 * RAD), h: [-RAD, RAD, RAD + 2.4], from: 0 }]),
    drawing("পাশে থেকে (আঁকা): মোড়ে দুই স্তর, অন্য জায়গায় এক স্তর", [-RAD, -1.2, 2 * RAD, 1.6], cordLine(`M${-RAD} 0H${RAD}`, "jute", 1, 0.4) + [-9, -5.4, 5.4, 9].map((x) => cordLine(`M${x - 1.6} -0.05Q${x} -0.75 ${x + 1.6} -0.05`, "jute", 1, 0.4)).join(""), [{ t: cm(2 * RAD), h: [-RAD, RAD, 2.6], from: 0 }, { t: `মোড়ে ${cm(0.8)}`, v: [-0.6, 0.2, RAD + 1.6], from: 9 }]),
  ],
  parts: [basePart(COIL, "মাঝের কয়েল: ৬ পাক, মাঝখানে ফুটো"), loopsPart, ringPart, overUnder],
  rowTables: [baseTable(COIL, "মাঝের কয়েলের প্রতি পাক")],
  cordTable: cord, threadM: juteThread(cord),
  quality: commonChecks(0.7, false).map((q) => (q.title.startsWith("আলোতে") ? { title: "ফিতার ছয় দড়ির মাঝে ফাঁক নেই", detail: "ফাঁসের চোখ ও মোড়ের মাঝের ফাঁক নকশার অংশ" } : q)),
  unsure: [
    JUTE_UNSURE.first,
    "ছবি দেখে ওপর-নিচের পথ বোঝা হয়েছে: আটটি বড় ফাঁস, আর একটি বলয় যা প্রতি ফাঁসের এক পায়ের নিচ ও অন্য পায়ের ওপর দিয়ে যায়। উল্টো পিঠ ছবিতে নেই।",
    "ছবির দড়ি মোটা, কিনারায় প্রায় ৬টি দড়ি গোনা যায়। আমরা ৪ মিমি দড়িতে একই ৬টি রেখেছি, তাই ম্যাটটি ছোট হবে।",
    "এটি সাধারণ সমতল কয়েল নয়। ফিতাগুলো একটির ওপর আরেকটি দিয়ে যায়, তাই মোড়ে দুই স্তর এবং মেশিনের বদলে বেশির ভাগ জোড়া হাতে।",
    "ছবিতে জোড়ার সেলাই দেখা যায় না। আঠা, সুতা নাকি শুধু টান, জানা নেই। হাতের ফোঁড় আমাদের প্রস্তাব।",
    "মোড়ে দুই স্তর বলে কাপ বা টব একটু টলতে পারে। আগে খালি কাপ রেখে দেখুন।",
    JUTE_UNSURE.ten, JUTE_UNSURE.machine, JUTE_UNSURE.bend, JUTE_UNSURE.sums,
  ],
  steps: ["মাঝের কয়েল", "প্রথম দড়ির পথ", "ছয় দড়ির ফাঁস", "বলয়ের প্রথম দড়ি", "শেষ করা ম্যাট"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const latticeAdjust = adjustOf(6, null);
export const LOOPS = bn(8);
