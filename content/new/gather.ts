import { cm } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing, Palette } from "../types";
import { dash, HEX, move, num, text } from "./draw";
import { tallRegions, view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, threadOf, topSize, wallPart, wallTable } from "./spec";

/** Gather Bowl Tray Set: a low round tray with two hand-holes in the wall, and five small bowls that sit in it. */
export const TRAY_ROWS = 14;
export const TRAY_LEAN = 15;
export const trayBase = base(0, [["mustard", 36]]);
export const trayWall = leaningWall(trayBase, [["mustard", TRAY_ROWS]], TRAY_LEAN);
export const HIGH = heightAt(trayWall, TRAY_ROWS);
/** The rows above `from` jump over a gap on both sides, so a hand fits in. */
export const HOLE = { width: 12, high: 2.5, from: 10 };
/** Height of the arch `x` cm from the middle of the gap: 3 cm up, 6 cm level, 3 cm down. */
export const archAt = (x: number) => { const t = Math.max(0, Math.min(1, (HOLE.width / 2 - Math.abs(x)) / 3)); return HOLE.high * t * t * (3 - 2 * t); };
export const quarter = aroundAt(trayWall, HOLE.from) / 4;
/** Extra cord for one row over one gap: the arch is longer than the straight way. */
export const archCm = (() => { let l = 0; for (let i = 0, p = 0; i < 400; i++) { const y = archAt((HOLE.width * (i + 1)) / 400 - HOLE.width / 2); l += Math.hypot(HOLE.width / 400, y - p); p = y; } return l; })();
export const EXTRA = archCm - HOLE.width;
export const BOWLS = 5;
export const BOWL_ROWS = 11;
export const BOWL_LEAN = 28;
export const bowlBase = base(0, [["ivory", 8]]);
export const bowlWall = leaningWall(bowlBase, [["ivory", 9], ["mustard", BOWL_ROWS]], BOWL_LEAN);
export const bowlTop = topSize(bowlBase, bowlWall);
export const trayTop = topSize(trayBase, trayWall);
/** The bowls stand in a ring, just touching at the rim. */
export const RING_R = Math.round((bowlTop.length / (2 * Math.sin(Math.PI / 5)) + 0.1) * 100) / 100;
/** Room between the bowls and the inside of the tray, at the height of the bowl rims. */
export const SPARE = trayWall.bottomW / 2 + Math.tan((TRAY_LEAN * Math.PI) / 180) * (0.4 + bowlTop.height) - 0.4 - (RING_R + bowlTop.length / 2);
const times = (o: Record<Cord, number>, n: number) => ({ ivory: o.ivory * n, mustard: o.mustard * n, sky: o.sky * n });
const trayWallM = amounts.wall(trayWall);
const extraM = (2 * (TRAY_ROWS - HOLE.from) * EXTRA) / 100;
const cord = cordTable([
  ["তলা (ট্রে)", amounts.base(trayBase)],
  ["দেয়াল (ট্রে)", { ...trayWallM, mustard: trayWallM.mustard + extraM }],
  ["বাটির তলা, ৫টি", times(amounts.base(bowlBase), BOWLS)],
  ["বাটির দেয়াল, ৫টি", times(amounts.wall(bowlWall), BOWLS)],
  ["ফিনিশিং ও জোড়া", { ivory: 0.4, mustard: 0.4, sky: 0 }],
]);

/** A flat piece of the tray wall around one hand-hole, seen from outside, up to row `upTo`. */
export const hole = (upTo: number, caption: string, mark = false): Drawing => {
  let s = "";
  for (let n = 5; n <= upTo; n++) {
    const y = 0.4 * (TRAY_ROWS - n) + 0.2;
    let d = `M-10 ${y}`;
    if (n <= HOLE.from) d += "H10";
    else for (let x = -9.8; x <= 10.01; x += 0.2) d += `L${x.toFixed(1)} ${(y - archAt(x)).toFixed(2)}`;
    s += `<path d="${d}" fill="none" stroke="#5b4a12" stroke-width="0.4"/><path d="${d}" fill="none" stroke="${HEX.mustard}" stroke-width="0.3"/>`;
  }
  const top = 0.4 * (TRAY_ROWS - HOLE.from);
  const W = HOLE.width / 2;
  if (mark) s += dash(`M${-W} ${top - 2.6}V${top + 2.2}M${W} ${top - 2.6}V${top + 2.2}`, 0.12) + num(-W, top - 3.4, 1, 0.9) + num(W, top - 3.4, 2, 0.9);
  else s += text(0, top - 0.55, "ফাঁকা", 0.9);
  return drawing(caption, [-10, -3.1, 20, 7.5], s, [
    { t: cm(HOLE.width), h: [-W, W, 5.8], from: top },
    ...(mark ? [] : [{ t: cm(HOLE.high), v: [top - HOLE.high, top, 11.2] as [number, number, number], from: 0 }]),
  ]);
};
/** Where the two hand-holes go, from above. Back is on top. */
export const holePlan: Drawing = (() => {
  const r = trayWall.bottomW / 2 + 0.9;
  const a = HOLE.width / 2 / r;
  const arc = (k: number) => `<path d="M${k * r * Math.cos(a)} ${-r * Math.sin(a)}A${r} ${r} 0 0 ${k > 0 ? 1 : 0} ${k * r * Math.cos(a)} ${r * Math.sin(a)}" fill="none" stroke="${HEX.sky}" stroke-width="1.5"/>`;
  return drawing("উপর থেকে: পেছনের দাগ থেকে সমান দূরে দুই পাশে হাতের ফাঁক", [-r - 1, -r - 3, 2 * r + 2, 2 * r + 4],
    `<circle r="${r}" fill="${HEX.mustard}" stroke="#12303f" stroke-width="0.14"/><circle r="${r - 1.2}" fill="#fff" fill-opacity="0.75"/>` + arc(1) + arc(-1) + dash(`M0 ${-r}V${r}M${-r} 0H${r}`, 0.1) + text(0, -r - 1, "পেছনের দাগ", 1.4) + text(0, r - 2, "সামনে", 1.3) + num(r - 3.4, 0, 1, 1.3) + num(-r + 3.4, 0, 2, 1.3), [
      { t: `সোজা ${cm(2 * r)}`, h: [-r, r, r + 3], from: 0 },
    ]);
})();
const ringAt = (i: number): [number, number] => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / BOWLS; return [RING_R * Math.cos(a), RING_R * Math.sin(a)]; };
/** Five bowls in the tray, from above. */
export const nest = (upTo = BOWLS, tray: Cord = "mustard", body: Cord = "ivory", rim: Cord = "mustard"): string => {
  const T = trayTop.length / 2, B = bowlTop.length / 2, b = bowlWall.bottomW / 2;
  const c = (x: number, y: number, r: number, fill: string, w = 0.1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#12303f" stroke-width="${w}"/>`;
  let s = c(0, 0, T, HEX[tray], 0.16);
  for (let r = T - 0.45; r > 0.5; r -= 0.9) s += `<circle r="${r}" fill="none" stroke="#12303f" stroke-opacity="0.25" stroke-width="0.08"/>`;
  s += `<circle r="${trayWall.bottomW / 2}" fill="none" stroke="#12303f" stroke-width="0.12"/>`;
  for (let i = 0; i < upTo; i++) {
    const [x, y] = ringAt(i);
    s += c(x, y, B, HEX[rim]) + c(x, y, B - 0.45, HEX[body], 0.07) + c(x, y, b, HEX[body], 0.07) + c(x, y, b * 0.6, "none", 0.05) + c(x, y, b * 0.25, "none", 0.05);
  }
  return s;
};
export const nestPlan = (upTo: number, caption: string): Drawing => {
  const T = trayTop.length / 2;
  const nums = Array.from({ length: upTo }, (_, i) => num(ringAt(i)[0], ringAt(i)[1], i + 1, 1.4)).join("");
  return drawing(caption, [-T, -T, 2 * T, 2 * T], nest(upTo) + nums, [{ t: `ট্রের মুখ ${cm(2 * T)}`, h: [-T, T, T + 2.4], from: 0 }]);
};
/** Section through the tray and one bowl. */
export const nestCut: Drawing = (() => {
  const T = trayWall.bottomW / 2, tt = trayTop.length / 2, b = bowlWall.bottomW / 2, B = bowlTop.length / 2, h = bowlTop.height;
  const cup = (x: number) => `<path d="M${x - B} ${-0.4 - h}L${x - b} -0.6H${x + b}L${x + B} ${-0.4 - h}" fill="none" stroke="#12303f" stroke-width="0.6" stroke-linejoin="round"/><path d="M${x - B} ${-0.4 - h}L${x - b} -0.6H${x + b}L${x + B} ${-0.4 - h}" fill="none" stroke="${HEX.ivory}" stroke-width="0.42" stroke-linejoin="round"/>`;
  return drawing("কাটা দৃশ্য: বাটির কিনারা ট্রের কিনারার নিচে থাকে", [-tt, -HIGH - 1, 2 * tt, HIGH + 2],
    `<path d="M${-tt} ${-HIGH}L${-T} -0.2H${T}L${tt} ${-HIGH}" fill="none" stroke="#12303f" stroke-width="0.62" stroke-linejoin="round"/><path d="M${-tt} ${-HIGH}L${-T} -0.2H${T}L${tt} ${-HIGH}" fill="none" stroke="${HEX.mustard}" stroke-width="0.44" stroke-linejoin="round"/>` + cup(-RING_R) + cup(RING_R * Math.cos(Math.PI / 5)) + move("M0 -8.6V-6", 0.18), [
      { t: `ট্রে ${cm(HIGH)}`, v: [-HIGH, 0, tt + 2.4], from: tt },
      { t: `বাটি ${cm(h)}`, v: [-0.4 - h, -0.4, -tt - 1.4], from: -RING_R - B },
    ]);
})();
export const bowlPart: Drawing = wallPart(bowlBase, bowlWall, "ছোট বাটি: ১১ সারি, মোট ৫টি");

const R = tallRegions(trayBase, trayWall, HOLE.high + 0.3);
export const gatherRegions = R;
const M = trayTop.length / 2;
const g = 2.8;
export const gather: HandbookProduct = {
  views: [
    view("gather", "front", "সামনে থেকে", R.front, [{ t: `তলা ${cm(trayWall.bottomW)}`, h: [-trayWall.bottomW / 2, trayWall.bottomW / 2, g], from: 0 }, { t: `দেয়াল ${cm(HIGH)}`, v: [0, -HIGH, M + g], from: 0 }]),
    view("gather", "back", "পেছনে থেকে", R.back, [{ t: `মুখ ${cm(trayTop.length)}`, h: [-M, M, g], from: -HIGH }]),
    view("gather", "side", "পাশে থেকে: হাতের ফাঁক", R.side, [{ t: `ফাঁক ${cm(HOLE.width)}`, h: [-HOLE.width / 2, HOLE.width / 2, g], from: -heightAt(trayWall, HOLE.from) }, { t: `ফাঁকের ওপরে ${cm(HIGH + HOLE.high)}`, v: [0, -HIGH - HOLE.high, M + g], from: 2 }]),
    view("gather", "top", "উপরে থেকে, পাঁচ বাটিসহ", R.top, [{ t: `মুখ ${cm(trayTop.length)}`, h: [-M, M, M + g], from: 0 }]),
    view("gather", "bottom", "নিচে থেকে", R.bottom, [{ t: `তলা ${cm(trayWall.bottomW)}`, h: [-trayWall.bottomW / 2, trayWall.bottomW / 2, M + g], from: 0 }]),
  ],
  parts: [basePart(trayBase, "ট্রের তলা: ৩৬ পাক"), wallPart(trayBase, trayWall, "ট্রের দেয়াল: ১৪ সারি, এর মধ্যে নতুন ১৩ সারি"), hole(TRAY_ROWS, "হাতের ফাঁক: দুই পাশে একটি করে"), basePart(bowlBase, "বাটির তলা: ৮ পাক, মোট ৫টি"), bowlPart],
  rowTables: [baseTable(trayBase, "ট্রের তলার প্রতি পাক"), wallTable(trayWall, "ট্রের দেয়াল: মাপ মিলানোর টেবিল"), baseTable(bowlBase, "বাটির তলার প্রতি পাক"), wallTable(bowlWall, "বাটির দেয়াল: মাপ মিলানোর টেবিল")],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.7, true),
  unsure: [
    "এই সেট এখনো একবারও বানানো হয়নি। ছবিতে কোনো মাপ লেখা ছিল না, তাই সব মাপ আমাদের প্রস্তাব।",
    `পাঁচ বাটি ট্রেতে বসার পর চারপাশে হিসাবে মাত্র ${cm(SPARE)} ফাঁকা থাকে। তাই ট্রে আগে বানিয়ে মাপুন, তারপর বাটি।`,
    "হাতের ফাঁকের ওপরের চার সারি বাঁকা পথে যায়। এই সেলাই পরীক্ষা হয়নি, তাই আগে নমুনা বানাতে হবে।",
    "বাটি খুব ছোট। ফুটের পাশে ছোট গোল ঘোরানো যায় কি না, প্রথম বাটিতেই বোঝা যাবে।",
    "কাপড়ের কর্ড খাবারের জন্য পরীক্ষিত নয়। মোড়ানো খাবার রাখুন, না হলে ভেতরে কাগজ বা ছোট পাত্র দিন।",
    "১০ সারির চওড়া ৪.০ সেমি ধরা হয়েছে। আপনার মেশিনে অন্য রকম হলে পাক ও সারির সংখ্যা বদলাবে।",
    "সময়, কর্ড ও সুতা হিসাব করে বের করা, মেপে নয়।",
  ],
  steps: [
    { title: "ট্রের তলার মাঝখান", fields: [], frame: 1 },
    { title: "ট্রের তলা, ৩৬ পাক", fields: [], frame: 2 },
    { title: "ট্রের দেয়াল, প্রথম ১০ সারি", fields: [], frame: 3 },
    { title: "দুই পাশে হাতের ফাঁক", fields: [], frame: 4 },
    { title: "ছোট বাটির তলা, ৮ পাক", fields: [], frame: 5 },
    { title: "প্রথম বাটি, মাস্টার্ড কিনারাসহ", fields: [], frame: 6 },
    { title: "একই মাপের পাঁচটি বাটি", fields: [], frame: 7 },
    { title: "ট্রেতে পাঁচ বাটি বসানো", fields: [], frame: 8 },
  ],
};
export const gatherAdjust = adjustOf(36, TRAY_ROWS);

const sets: { name: string; note: string; tray: Cord; body: Cord; rim: Cord }[] = [
  { name: "মাস্টার্ড ট্রে, সাদা বাটি", note: "উষ্ণ ও উৎসবের মতো। গাইডের মূল সাজ।", tray: "mustard", body: "ivory", rim: "mustard" },
  { name: "সাদা ট্রে, নীল কিনারা", note: "শান্ত ও পরিষ্কার।", tray: "ivory", body: "ivory", rim: "sky" },
  { name: "নীল ট্রে, সাদা বাটি", note: "হালকা টেবিলে সুন্দর নজর কাড়ে।", tray: "sky", body: "ivory", rim: "sky" },
];
export const gatherPalettes: Palette[] = sets.map((x) => {
  const none = { ivory: 0, mustard: 0, sky: 0 };
  const swap = (o: Record<Cord, number>, m: Partial<Record<Cord, Cord>>) => { const r = { ...none }; for (const k of ["ivory", "mustard", "sky"] as Cord[]) r[m[k] ?? k] += o[k]; return r; };
  const T = { mustard: x.tray }, B = { ivory: x.body, mustard: x.rim };
  const sum = cordTable([["তলা", swap(amounts.base(trayBase), T)], ["দেয়াল", swap({ ...none, mustard: trayWallM.mustard + extraM }, T)], ["বাটির তলা", swap(times(amounts.base(bowlBase), BOWLS), B)], ["বাটির দেয়াল", swap(times(amounts.wall(bowlWall), BOWLS), B)]]).at(-1)!;
  return { name: x.name, note: x.note, draw: drawing(x.name, [-M - 0.5, -M - 0.5, 2 * M + 1, 2 * M + 1], nest(BOWLS, x.tray, x.body, x.rim), []), cords: { ivory: sum.ivory, mustard: sum.mustard, sky: sum.sky } };
});
