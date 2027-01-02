import { bn, cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Amount, Cord, Drawing } from "../types";
import { handCm, handPart, only, r1, times, UNSURE, type Hand } from "./cot";
import { HEX, move, num, text } from "./draw";
import { view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, rings, threadOf, wallPart, wallTable } from "./spec";

/** Cadence Basket Set: five upright round baskets in different sizes, with small ears and hanging tassels. */
const one = (turns: number, foot: Cord, bands: [Cord, number][]) => { const b = base(0, [[foot, turns]]); return { base: b, wall: leaningWall(b, bands, 0), wide: turns * 0.8, high: bands.at(-1)![1] * 0.4 }; };
export const A = one(32, "tan", [["tan", 25], ["ivory", 50]]);
export const B = one(27, "tan", [["tan", 9], ["denim", 13], ["rust", 19], ["mustard", 24], ["denim", 30], ["tan", 48]]);
export const C = one(24, "tan", [["tan", 12], ["denim", 17], ["mustard", 21], ["rust", 34]]);
export const D = one(22, "tan", [["tan", 15], ["ivory", 28]]);
export const E = one(17, "tan", [["tan", 20], ["ivory", 23], ["tan", 32]]);
export const sets = { A, B, C, D, E };
export const EAR: Hand = { span: 4, depth: 2.4, above: 2.8, rows: 3, cord: "ivory" };
/** Baskets with ears, and the colour of the ears. The low one in two colours has none. */
export const EARS: [keyof typeof sets, Cord][] = [["A", "ivory"], ["B", "tan"], ["C", "rust"], ["E", "ivory"]];
/** Tassels: on which basket, how many, how far below the rim. */
export const TASSELS: [keyof typeof sets, number, number][] = [["B", 2, 3], ["C", 8, 5.2], ["E", 4, 3.8]];
export const TASSEL = { count: 14, pieces: 3, cut: 14, tie: 10, long: 5.5 };
const ear = handCm(EAR) / 100, tasselM = (TASSEL.pieces * TASSEL.cut + TASSEL.tie) / 100;
const both = (...a: Amount[]): Amount => a.reduce((t, x) => { const o = { ...t }; for (const [c, v] of Object.entries(x)) o[c] = (o[c] ?? 0) + v; return o; }, only({}));
const cord = cordTable([
  ["তলা (১ নম্বর)", amounts.base(A.base)], ["দেয়াল (১ নম্বর)", amounts.wall(A.wall)], ["২ নম্বরের তলা", amounts.base(B.base)], ["২ নম্বরের দেয়াল", amounts.wall(B.wall)], ["৩ নম্বরের তলা", amounts.base(C.base)], ["৩ নম্বরের দেয়াল", amounts.wall(C.wall)],
  ["৪ নম্বরের তলা", amounts.base(D.base)], ["৪ নম্বরের দেয়াল", amounts.wall(D.wall)], ["৫ নম্বরের তলা", amounts.base(E.base)], ["৫ নম্বরের দেয়াল", amounts.wall(E.wall)],
  ["ছোট কান, ৮টি", both(...EARS.map(([, c]) => only({ [c]: 2 * ear })))], ["ঝালর, ১৪টি", times(only({ ivory: tasselM }), TASSEL.count)], ["ফিনিশিং ও জোড়া", only({ tan: 1.2, ivory: 0.8, denim: 0.6, mustard: 0.4, rust: 0.5 })],
]);
/** Where the baskets stand in the pictures. */
export const AT: Record<keyof typeof sets, [number, number]> = { A: [-17, 13], B: [15, 12], C: [13, -12], D: [-16, -12], E: [-1.5, -1] };
export const regions = { front: r1([-32, -24.5, 63, 25]), side: r1([-26, -24.5, 54, 25]), top: r1([-32, -28, 63, 53]), bottom: r1([-31, -28, 63, 53]) };
/** How a tassel is made, in four small pictures. */
export const tasselPlan = (stage: 1 | 2 | 3 | 4): Drawing => {
  const I = HEX.ivory, L = (d: string, w = 0.4) => `<path d="${d}" fill="none" stroke="#5b6f79" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${I}" stroke-width="${w * 0.8}" stroke-linecap="round"/>`;
  const strands = (n: number, y: number, spread: number) => Array.from({ length: n }, (_, i) => { const x = ((i / (n - 1)) * 2 - 1) * spread; return L(`M${x * 0.5} 1.3Q${x * 0.8} 3 ${x} ${y}`, n > 6 ? 0.16 : 0.4); }).join("");
  const s = stage === 1 ? [-0.5, 0, 0.5].map((y) => L(`M-7 ${y}H7`)).join("") + L("M0 -2.6V2.6", 0.4) : stage === 2 ? L("M0 -4V0") + strands(6, 7, 1.3) : stage === 3 ? L("M0 -4V0") + strands(6, 7, 1.3) + [0.8, 1.15, 1.5].map((y) => L(`M-1 ${y}H1`, 0.34)).join("") + move("M2.4 1.1Q3.4 0.2 1.4 -0.2", 0.14) : L("M0 -4V0") + strands(21, 5.3, 2.1) + [0.8, 1.15, 1.5].map((y) => L(`M-1 ${y}H1`, 0.34)).join("") + `<path d="M-3 5.5H3" stroke="#a02c2c" stroke-width="0.14" stroke-dasharray="0.4 0.3"/>`;
  return drawing(["৩ টুকরা পাশাপাশি, মাঝে বাঁধার কর্ড", "ভাঁজ করলে ৬টি মাথা নিচে", "গলায় সুতা পেঁচান", "পাক খুলে আঁচড়ে নিন, নিচ সমান কাটুন"][stage - 1], stage === 1 ? [-7.5, -3, 15, 6] : [-5, -4.4, 10, 12], s, stage === 1 ? [{ t: cm(TASSEL.cut), h: [-7, 7, 4], from: 0.6 }] : stage === 4 ? [{ t: cm(TASSEL.long), v: [0, 5.5, 4], from: 2 }] : []);
};
/** The five baskets side by side with their numbers. */
export const line: Drawing = (() => {
  let x = 0, s = ""; const dims: Parameters<typeof drawing>[3] = [];
  (["A", "B", "C", "D", "E"] as const).forEach((k, i) => {
    const q = sets[k], c = x + q.wide / 2;
    for (const g of q.wall.segs) s += `<rect x="${x}" y="${-0.4 * g.to}" width="${q.wide}" height="${0.4 * (g.to - g.from + 1)}" fill="${HEX[g.cord]}" stroke="#12303f" stroke-width="0.14"/>`;
    s += num(c, -q.high / 2, i + 1, 3); dims.push({ t: bn(q.wide.toFixed(1)), h: [x, x + q.wide, 3.6], from: 0 }); s += text(c, -q.high - 1.4, `উঁচু ${bn(q.high.toFixed(1))}`, 3); x += q.wide + 3.4;
  });
  return drawing("পাঁচ ঝুড়ির চওড়া ও উচ্চতা, সেমিতে", [-1, -24, x - 1.4, 25], s, dims);
})();
export const earPlace: Drawing = drawing("দুই কান মুখোমুখি, পাশের মাঝখানে", [-16, -16, 32, 32], `<g opacity="0.85">${rings(A.base)}</g><rect x="-14.2" y="-2.6" width="1.4" height="5.2" rx="0.5" fill="${HEX.ivory}" stroke="#12303f" stroke-width="0.2"/><rect x="12.8" y="-2.6" width="1.4" height="5.2" rx="0.5" fill="${HEX.ivory}" stroke="#12303f" stroke-width="0.2"/><path d="M0 -12.8V-15.4" stroke="#a02c2c" stroke-width="0.4"/>` + text(4.6, -14.2, "পেছনের দাগ", 1.7), [{ t: "পেছন থেকে সমান দূরে", h: [-13.5, 13.5, 16], from: 0 }]);
export const tasselPlace: Drawing = drawing("৩ নম্বর ঝুড়ির চারপাশে ৮টি ঝালর", [-13, -13, 26, 26], `<g opacity="0.85">${rings({ ...C.base, segs: [{ cord: "rust", from: 1, to: 24 }] })}</g>` + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return num(11.2 * Math.sin(a), -11.2 * Math.cos(a), i + 1, 1.5); }).join(""), []);
export const cadence: HandbookProduct = {
  views: [view("cadence", "front", "সামনে থেকে, পাঁচ ঝুড়ি একসাথে", regions.front, []), view("cadence", "side", "পাশে থেকে", regions.side, []), view("cadence", "top", "উপরে থেকে", regions.top, []), view("cadence", "bottom", "নিচে থেকে", regions.bottom, []), line],
  parts: [
    basePart(A.base, "১ নম্বরের তলা: ৩২ পাক"), wallPart(A.base, A.wall, "১ নম্বর: ৫০ সারি"), wallPart(B.base, B.wall, "২ নম্বর: ৪৮ সারি"), wallPart(C.base, C.wall, "৩ নম্বর: ৩৪ সারি"), wallPart(D.base, D.wall, "৪ নম্বর: ২৮ সারি"), wallPart(E.base, E.wall, "৫ নম্বর: ৩২ সারি"),
    handPart(EAR, "ছোট কান: ৩ সারি"), tasselPlan(4),
  ],
  rowTables: [baseTable(A.base, "১ নম্বরের তলা"), wallTable(A.wall, "১ নম্বরের দেয়াল"), wallTable(B.wall, "২ নম্বরের দেয়াল"), wallTable(C.wall, "৩ নম্বরের দেয়াল"), wallTable(D.wall, "৪ নম্বরের দেয়াল"), wallTable(E.wall, "৫ নম্বরের দেয়াল")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(0.5, true),
  unsure: [UNSURE.first, "ছবির ঝুড়ির দেয়াল মাঝখানে একটু ফোলা, আর কর্ড বেশি মোটা বলে মনে হয়। এখানে দেয়াল খাড়া, কর্ড ৪ মিমি, তাই সারি বেশি আর একটু মসৃণ দেখাবে।", "সব ৪ মিমি কর্ডের পাক খুলে আঁচড়ানো যায় না। আগে এক টুকরা খুলে দেখুন। না খুললে ঝালরের জন্য পাকানো কটন সুতা লাগবে।", "কান শুধু সরানোর জন্য। ভরা ঝুড়ি নিচ থেকে ধরবেন।", "৪ নম্বরের ওপর ছবিতে যে ঝালরওয়ালা কাপড় আছে, সেটি এই সেটের অংশ নয়।", UNSURE.ten, UNSURE.sums],
  steps: [{ title: "তলার মাঝখান", fields: [], frame: 1 }, { title: "গোল তলা, ৩২ পাক", fields: [], frame: 2 }, { title: "তলা থেকে দেয়াল ওঠা", fields: [], frame: 3 }, { title: "বালি-বাদামি থেকে সাদা", fields: [], frame: 4 }, { title: "১ নম্বর ঝুড়ি শেষ", fields: [], frame: 5 }, { title: "বাকি চার ঝুড়ির রঙের ভাগ", fields: [], frame: 6 }, { title: "ছোট কান, সমতল", fields: [], frame: 7 }, { title: "ঝালর বসানো", fields: [], frame: 8 }, { title: "পুরো সেট", fields: [], frame: 9 }],
};
export const cadenceAdjust = adjustOf(32, 50);
export const cadenceArt = { ...line, caption: "মূল ছবির রঙ" };
