import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing } from "../types";
import { cordLine, dash, HEX, line, type Pt } from "./draw";
import { adjustOf, amounts, base, basePart, baseTable, basketViews, commonChecks, cordTable, drawing, leaningWall, rings, segsOf, threadOf, wallPart, wallTable } from "./spec";

/** Ripple Vanity Tray: a round tray with a separate S-shaped divider. Centre of the tray is 0, 0; y goes to the back. */
export const trayBase = base(0, [["ivory", 30]]);
export const trayWall = leaningWall(trayBase, [["ivory", 16], ["mustard", 18]], 0);
export const STRIP = 28; // length of the divider
export const stripSegs = segsOf([["mustard", 1], ["ivory", 12], ["mustard", 14]]);
export const ROWS = 14;
export const TALL = ROWS * 0.4;
export const INSIDE = 11.6; // from the middle to the inner face of the wall
const END = INSIDE - 0.2;

/** Two equal bends; their depth follows from the length of the strip. */
const bend = (h: number) => { const r = ((END / 2) ** 2 + h * h) / (2 * h); const g = Math.asin(END / 2 / r); return { r, g, len: 4 * r * g }; };
export const DEPTH = (() => { let a = 0.5, b = 5.5; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (bend(m).len < STRIP) a = m; else b = m; } return a; })();
/** Point of the S at `s` cm from its left end, with the direction of the strip. */
export function wave(s: number): { p: Pt; d: Pt } {
  const { r, g } = bend(DEPTH);
  const left = s <= STRIP / 2;
  const a = -g + ((left ? s : s - STRIP / 2) / (STRIP / 2)) * 2 * g;
  const k = left ? 1 : -1;
  return { p: [(-END / 2) * k + r * Math.sin(a), k * (r * Math.cos(a) - r + DEPTH)], d: [Math.cos(a), -k * Math.sin(a)] };
}
export const waveLine: Pt[] = Array.from({ length: 113 }, (_, i) => wave((i / 112) * STRIP).p);
const cordOf = (n: number, segs = stripSegs) => segs.find((s) => n >= s.from && n <= s.to)!.cord;

/** The strip lying flat, from its bottom edge up. `upTo` rows are laid. */
export function stripSvg(upTo = ROWS, from = 1, segs = stripSegs) {
  let s = "";
  for (let n = upTo; n >= 1; n--) {
    const c = cordOf(n, segs);
    const y = -0.4 * (n - 0.5);
    const turn = n > 1 && cordOf(n - 1, segs) === c;
    const x = STRIP / 2 - 0.2;
    // Every other row turns back at the right.
    const side = n % 2 ? 1 : -1;
    const d = `M${-x} ${y}H${x}${turn ? `M${side * x} ${y}A0.2 0.2 0 0 ${side > 0 ? 1 : 0} ${side * x} ${y + 0.4}` : ""}`;
    s += cordLine(d, c, n < from ? 0.4 : 1);
  }
  return s;
}
export const stripPart = (): Drawing =>
  drawing("ঢেউ দেয়াল, সমতল অবস্থায়: ১৪ সারি", [-STRIP / 2, -TALL, STRIP, TALL], stripSvg(), [
    { t: "২৮ সেমি", h: [-STRIP / 2, STRIP / 2, 2.4], from: 0 },
    { t: "৫.৬", v: [-TALL, 0, STRIP / 2 + 1.8], from: STRIP / 2 },
  ]);
/** The tray from above. */
export function topPlan(c: { floor: Cord; rim: Cord; edge: Cord } = { floor: "ivory", rim: "mustard", edge: "mustard" }, divider = 1, floor = 1) {
  const b = { ...trayBase, turns: 29, segs: [{ cord: c.floor, from: 1, to: 29 }] };
  return `<circle r="12" fill="${HEX[c.rim]}" stroke="#12303f" stroke-width="0.1"/><circle r="${INSIDE}" fill="#fff"/><g opacity="${floor}">${rings(b)}</g>${divider ? cordLine(line(waveLine.map(([x, y]) => [x, -y])), c.edge, divider) : ""}`;
}
const r1 = (v: number) => (Math.round(v * 10) / 10).toFixed(1).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);
export const template = (): Drawing => {
  const q = END / 2;
  return drawing("S-এর নকশা: গোল কাগজে তিনটি বিন্দু ও দুটি বাঁক", [-INSIDE, -INSIDE, 2 * INSIDE, 2 * INSIDE],
    `<circle r="${INSIDE}" fill="#fff" stroke="#12303f" stroke-width="0.14"/>${dash(`M${-INSIDE} 0H${INSIDE}M0 ${-INSIDE}V${INSIDE}`, 0.08)}<path d="${line(waveLine.map(([x, y]) => [x, -y]))}" fill="none" stroke="${HEX.mustard}" stroke-width="0.4"/>` +
      ([[0, 0], [-q, -DEPTH], [q, DEPTH]] as Pt[]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.45" fill="#12303f"/>`).join(""),
    [
      { t: `২৩.২ সেমি`, h: [-INSIDE, INSIDE, INSIDE + 2], from: 0 },
      { t: r1(q), h: [-q, 0, -DEPTH - 1.8], from: -DEPTH },
      { t: r1(DEPTH), v: [0, DEPTH, q + 2.6], from: q },
    ]);
};

export const stripCords = (segs = stripSegs) => { const a: Record<Cord, number> = { ivory: 0, mustard: 0, sky: 0 }; for (const s of segs) a[s.cord] += ((s.to - s.from + 1) * STRIP) / 100; return a; };
const cord = cordTable([
  ["তলা", amounts.base(trayBase)],
  ["বডি (দেয়াল)", amounts.wall(trayWall)],
  ["ঢেউ দেয়াল", stripCords()],
  ["ফিনিশিং ও জোড়া", { ivory: 0.2, mustard: 0.3, sky: 0 }],
]);
export const ripple: HandbookProduct = {
  views: basketViews("ripple", trayBase, trayWall),
  parts: [basePart(trayBase, "তলা: ৩০ পাক"), wallPart(trayBase, trayWall, "দেয়াল: ১৮ সারি, এর মধ্যে নতুন ১৭ সারি"), stripPart(), template()],
  rowTables: [baseTable(trayBase), wallTable(trayWall)],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.5, true),
  unsure: [
    "এই ট্রে এখনো একবারও বানানো হয়নি। ছবিতে মাপ লেখা ছিল না, সব মাপ আমাদের প্রস্তাব।",
    "ঢেউ দেয়াল হাতে সেলাই করে বসবে। এই জোড়া কতটা শক্ত থাকে, তা পরীক্ষা করতে হবে।",
    "ঢেউ দেয়াল নিজে নিজে সোজা দাঁড়ায় কি না, তা কর্ড ও সেলাই কতটা শক্ত তার ওপর নির্ভর করে।",
    "১০ সারির চওড়া ৪.০ সেমি ধরা। অন্য রকম হলে গোল কাগজের নকশা ট্রের ভেতরের আসল মাপে কাটতে হবে।",
    "তেল বা ক্রিম পড়লে কর্ডে দাগ বসে। পরিষ্কার করা পরীক্ষা হয়নি। সময়, কর্ড ও সুতা হিসাব করে বের করা।",
  ],
  steps: [
    { title: "মাঝখানের প্রথম কয়েক পাক", fields: [], frame: 1 },
    { title: "গোল তলা, ৩০ পাক", fields: [], frame: 2 },
    { title: "তলা থেকে দেয়াল ওঠা শুরু", fields: [], frame: 3 },
    { title: "পেছনে সাদা থেকে মাস্টার্ড", fields: [], frame: 4 },
    { title: "শেষ করা গোল ট্রে", fields: [], frame: 5 },
    { title: "সমতল ফালি", fields: [], frame: 6 },
    { title: "ফালি বাঁকিয়ে S", fields: [], frame: 7 },
    { title: "ট্রেতে ঢেউ দেয়াল", fields: [], frame: 8 },
  ],
};
export const rippleAdjust = adjustOf(30, 18);
