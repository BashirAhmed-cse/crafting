import { cm } from "@/lib/bn";
import { baseCm, heightAt } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing, Palette } from "../types";
import { cordLine, dash, HEX, move, num, pin, text } from "./draw";
import { bend, stripPlan, stripRows, tallRegions, view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, curvedWall, drawing, rings, threadOf, wallPart, wallTable, widest } from "./spec";

/** Orb Lidded Basket: a round base, a wall that swells out and closes in, a flat lid and a cord loop. */
export const ROWS = 50;
export const lean = bend(48, -34, ROWS);
export const orbBase = base(0, [["ivory", 22]]);
export const orbWall = curvedWall(orbBase, [["ivory", ROWS]], lean);
export const lid = base(0, [["ivory", 31]]);
export const LID = 0.8 * lid.turns;
export const HIGH = heightAt(orbWall, ROWS);
export const MOUTH = orbWall.topW;
export const BELLY = widest(orbWall);
/** Cord ring under the lid. It drops into the mouth, so the lid cannot slide off. */
export const RING = Math.round((MOUTH - 0.8 - 1) * 10) / 10; // outer width: 1 cm less than the inside of the mouth
export const ringCm = Math.PI * (RING - 0.4);
/** The loop on the lid: a flat strip whose two ends are sewn down. */
export const LOOP = { len: 15, rows: 4, foot: 2.5, gap: 4 };
export const arch = (() => {
  // Arc of a circle: as long as the free part of the strip, standing on `gap`.
  const free = LOOP.len - 2 * LOOP.foot;
  let a = 0.1, b = Math.PI - 0.01;
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Math.sin(m) / m > LOOP.gap / free) a = m; else b = m; }
  const r = free / (2 * a);
  return { half: a, r, high: r * (1 - Math.cos(a)) };
})();
const loopCm = LOOP.len * LOOP.rows + 4;

const cord = cordTable([
  ["তলা", amounts.base(orbBase)],
  ["বডি (দেয়াল)", amounts.wall(orbWall)],
  ["ঢাকনা", amounts.base(lid)],
  ["ঢাকনার নিচের রিং", { ivory: ringCm / 100, mustard: 0, sky: 0 }],
  ["ঢাকনার লুপ", { ivory: 0, mustard: loopCm / 100, sky: 0 }],
  ["ফিনিশিং ও জোড়া", { ivory: 0.3, mustard: 0.1, sky: 0 }],
]);
const w = LOOP.rows * 0.4;
export const loopFlat = (upTo = LOOP.rows): Drawing => stripPlan(LOOP.len, LOOP.rows, "mustard", "ঢাকনার লুপ, সমতল অবস্থায়", upTo);
export const lidPart: Drawing = { ...basePart(lid, "ঢাকনা: ৩১ পাক"), caption: "ঢাকনা: ৩১ পাক" };
const seat = LOOP.gap / 2;
/** Where the two ends of the loop go, from above. */
export const loopPlan = (stage: 0 | 1 | 2 = 0): Drawing => {
  const foot = (k: number) => `<rect x="${k > 0 ? seat : -seat - LOOP.foot}" y="${-w / 2}" width="${LOOP.foot}" height="${w}" fill="${stage ? HEX.mustard : "none"}" stroke="#12303f" stroke-width="0.1" ${stage ? "" : 'stroke-dasharray="0.3 0.2"'}/>`;
  const box = (k: number) => { const a = k > 0 ? seat + 0.35 : -seat - LOOP.foot + 0.35, b = a + LOOP.foot - 0.7, h = w / 2 - 0.25; return `<path d="M${a} ${-h}H${b}V${h}H${a}ZL${b} ${h}M${b} ${-h}L${a} ${h}" fill="none" stroke="#12303f" stroke-width="0.12"/>`; };
  return drawing(stage === 2 ? "দুই মাথায় চারকোনা ঘর ও ক্রস" : stage ? "লুপের মাথা, দাগের ওপর" : "ঢাকনার মাঝখানে লুপের দুই মাথার জায়গা", [-9, -6, 18, 12],
    `<g opacity="0.75">${rings({ ...lid, turns: 11, segs: [{ cord: "ivory", from: 1, to: 11 }] })}</g>` + dash("M-8.6 0H8.6M0 -5.6V5.6", 0.07) + foot(1) + foot(-1) + (stage === 2 ? box(1) + box(-1) : "") + num(seat + LOOP.foot / 2, -1.8, 1, 0.9) + num(-seat - LOOP.foot / 2, -1.8, 2, 0.9), [
      { t: cm(LOOP.gap), h: [-seat, seat, 3.2], from: 0.8 },
      { t: cm(LOOP.gap + 2 * LOOP.foot), h: [-seat - LOOP.foot, seat + LOOP.foot, 5.2], from: 0.8 },
    ]);
};
/** The loop from the side, standing on the lid. */
export const loopSide: Drawing = drawing("পাশ থেকে: দুই মাথা সমতল, মাঝখান উঁচু", [-8, -arch.high - 1, 16, arch.high + 2],
  Array.from({ length: 19 }, (_, i) => `<circle cx="${-7.2 + 0.8 * i}" cy="0.4" r="0.38" fill="${HEX.ivory}" stroke="#12303f" stroke-width="0.09"/>`).join("") +
    cordLine(`M${-seat - LOOP.foot} -0.2H${-seat}A${arch.r} ${arch.r} 0 ${arch.half > Math.PI / 2 ? 1 : 0} 1 ${seat} -0.2H${seat + LOOP.foot}`, "mustard"), [
    { t: cm(arch.high), v: [-arch.high - 0.2, 0, 7.4], from: 1 },
  ]);
/** Underside of the lid with the ring that keeps it in place. */
export const ringPlan = (stitches = false): Drawing => {
  const r = RING / 2 - 0.2;
  let s = `<g opacity="0.75">${rings(lid)}</g><circle r="${r}" fill="none" stroke="#5b6f79" stroke-width="0.46"/><circle r="${r}" fill="none" stroke="${HEX.ivory}" stroke-width="0.34"/>`;
  if (stitches) for (let i = 0; i < 60; i++) { const a = (i * Math.PI) / 30; s += `<path d="M${(r - 0.35) * Math.cos(a)} ${(r - 0.35) * Math.sin(a)}L${(r + 0.35) * Math.cos(a + 0.02)} ${(r + 0.35) * Math.sin(a + 0.02)}" stroke="#12303f" stroke-width="0.14"/>`; }
  else for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; s += pin((r + 1.6) * Math.cos(a), (r + 1.6) * Math.sin(a), (r - 0.6) * Math.cos(a), (r - 0.6) * Math.sin(a), 1.1); }
  return drawing(stitches ? "রিং-এর চারপাশে হাতের ফোঁড়" : "ঢাকনার নিচের পিঠ: রিং ও আটটি পিন", [-LID / 2, -LID / 2, LID, LID], s, [
    { t: `রিং ${cm(RING)}`, h: [-RING / 2, RING / 2, LID / 2 + 2.3], from: 0 },
    { t: cm(LID), v: [-LID / 2, LID / 2, LID / 2 + 2], from: 0 },
  ]);
};
/** Section through the rim: lid on the mouth, ring inside. */
export const lidCut: Drawing = (() => {
  const dot = (x: number, y: number, c: Cord = "ivory") => `<circle cx="${x}" cy="${y}" r="0.42" fill="${HEX[c]}" stroke="#12303f" stroke-width="0.1"/>`;
  let s = "";
  for (let i = 0; i < 12; i++) s += dot(-6.2 + 0.86 * i, -0.44);
  for (let i = 0; i < 6; i++) s += dot(1.4 + 0.42 * i, 0.44 + 0.74 * i);
  s += dot(0.1, 0.42);
  return drawing("কাটা দৃশ্য: ঢাকনা মুখের ওপর, রিং ভেতরে", [-7, -3, 14, 8], s + text(-3, -1.5, "ঢাকনা", 0.9) + text(-1.7, 1.9, "রিং", 0.9) + text(5, 3.4, "দেয়াল", 0.9) + move("M-3 4.4V1.4", 0.14), []);
})();

const up = 0.4 + arch.high + 0.6;
const R = tallRegions(orbBase, orbWall, up);
const top = HIGH + 0.4 + arch.high;
const M = BELLY.width / 2;
const g = 2.6;
export const orbRegions = R;
export const TOP = top;
export const orb: HandbookProduct = {
  views: [
    view("orb", "front", "সামনে থেকে, ঢাকনাসহ", R.front, [{ t: `তলা ${cm(orbWall.bottomW)}`, h: [-orbWall.bottomW / 2, orbWall.bottomW / 2, g], from: 0 }, { t: `সবচেয়ে চওড়া ${cm(BELLY.width)}`, h: [-M, M, -top - g], from: -BELLY.height }, { t: `দেয়াল ${cm(HIGH)}`, v: [0, -HIGH, M + g], from: M - 2 }]),
    view("orb", "back", "পেছনে থেকে", R.back, [{ t: `লুপসহ ${cm(top)}`, v: [0, -top, M + g], from: M - 2 }]),
    view("orb", "side", "পাশে থেকে", R.side, [{ t: `ঢাকনা ${cm(LID)}`, h: [-LID / 2, LID / 2, -top - g], from: -HIGH }]),
    view("orb", "top", "উপরে থেকে", R.top, [{ t: `ঢাকনা ${cm(LID)}`, h: [-LID / 2, LID / 2, M + g], from: 0 }]),
    view("orb", "bottom", "নিচে থেকে", R.bottom, [{ t: `তলা ${cm(orbWall.bottomW)}`, h: [-orbWall.bottomW / 2, orbWall.bottomW / 2, M + g], from: 0 }]),
  ],
  parts: [basePart(orbBase, "তলা: ২২ পাক"), wallPart(orbBase, orbWall, "ফোলা দেয়াল: ৫০ সারি, এর মধ্যে নতুন ৪৯ সারি"), lidPart, { ...loopFlat(), caption: "ঢাকনার লুপ: ৪ সারি" }],
  rowTables: [baseTable(orbBase), wallTable(orbWall), { ...baseTable(lid, "ঢাকনার প্রতি পাক") }],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.7, true),
  unsure: [
    "এই ঝুড়ি এখনো একবারও বানানো হয়নি। ছবিতে কোনো মাপ লেখা ছিল না, তাই সব মাপ আমাদের প্রস্তাব।",
    "পেট ফোলা দেয়াল এই অ্যাপে নতুন। তলা ধরার কোণ প্রতি সারিতে বদলায়, আর তা হাতের আন্দাজে করতে হয়। আসল নিয়ন্ত্রণ চারপাশের মাপ।",
    "ঢাকনার নিচের রিং আমাদের যোগ করা। এটি ঢাকনাকে সরতে দেবে না বলে আশা করি, তবে পরীক্ষা হয়নি।",
    "লুপ ধরে শুধু ঢাকনা তুলবেন। ঝুড়ি তুলবেন না।",
    "১০ সারির চওড়া ৪.০ সেমি ধরা হয়েছে। আপনার মেশিনে অন্য রকম হলে পাক ও সারির সংখ্যা বদলাবে।",
    "সময়, কর্ড ও সুতা হিসাব করে বের করা, মেপে নয়।",
  ],
  steps: [
    { title: "তলার মাঝখান", fields: [], frame: 1 },
    { title: "গোল তলা, ২২ পাক", fields: [], frame: 2 },
    { title: "দেয়াল বাটির মতো বাইরে ওঠা", fields: [], frame: 3 },
    { title: "পেট সবচেয়ে চওড়া জায়গায়", fields: [], frame: 4 },
    { title: "মুখ ভেতরে এসে দেয়াল শেষ", fields: [], frame: 5 },
    { title: "আলাদা ঢাকনা, ৩১ পাক", fields: [], frame: 6 },
    { title: "ঢাকনায় মাস্টার্ড লুপ", fields: [], frame: 7 },
    { title: "শেষ করা ঝুড়ি, ঢাকনা পাশে", fields: [], frame: 8 },
  ],
};
export const orbAdjust = adjustOf(22, ROWS);
export const lidTurn = (n: number) => baseCm(1, n) / 100;

const sets: { name: string; note: string; body: Cord; loop: Cord }[] = [
  { name: "সাদা, মাস্টার্ড লুপ", note: "শান্ত ও উষ্ণ। ছবির সবচেয়ে কাছে, গাইডের মূল সাজ।", body: "ivory", loop: "mustard" },
  { name: "সাদা, নীল লুপ", note: "পরিষ্কার ও হালকা। বাথরুমে মানায়।", body: "ivory", loop: "sky" },
  { name: "নীল, সাদা লুপ", note: "ঘরের এক কোণে রঙ আনতে।", body: "sky", loop: "ivory" },
];
export const orbPalettes: Palette[] = sets.map((x) => {
  const one = (b: typeof lid) => ({ ...b, segs: [{ ...b.segs[0], cord: x.body }] });
  const W = { ...orbWall, segs: [{ ...orbWall.segs[0], cord: x.body }] };
  const none = { ivory: 0, mustard: 0, sky: 0 };
  const sum = cordTable([["তলা", amounts.base(one(orbBase))], ["দেয়াল", amounts.wall(W)], ["ঢাকনা", amounts.base(one(lid))], ["রিং", { ...none, [x.body]: ringCm / 100 }], ["লুপ", { ...none, [x.loop]: loopCm / 100 }]]).at(-1)!;
  const body = wallPart(orbBase, W, "").inner.replace(/<(path class="hb-|text)[\s\S]*$/, "");
  const lidSide = `<rect x="${-LID / 2}" y="${-HIGH - 0.8}" width="${LID}" height="0.8" rx="0.4" fill="${HEX[x.body]}" stroke="#12303f" stroke-width="0.08"/>`;
  const loop = cordLine(`M${-seat} ${-HIGH - 1}A${arch.r} ${arch.r} 0 1 1 ${seat} ${-HIGH - 1}`, x.loop, 1, 0.8);
  const y = -LID / 2 - 1.5;
  return { name: x.name, note: x.note, draw: drawing(x.name, [-M, y - HIGH - arch.high - 2, 2 * M, HIGH + arch.high + 3.5 + LID], `<g transform="translate(0 ${y})">${loop}${body}${lidSide}</g>${rings(one(lid))}<g transform="translate(0 0.8)">${stripRows(8, 4, x.loop)}</g>`, []), cords: { ivory: sum.ivory, mustard: sum.mustard, sky: sum.sky } };
});
