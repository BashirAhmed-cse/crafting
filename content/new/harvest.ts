import { cm } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing, Palette, UShape } from "../types";
import { cordLine, dash, HEX, num, text } from "./draw";
import { bend, tallRegions, view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, curvedWall, drawing, rings, threadOf, wallPart, wallTable, widest } from "./spec";

/** Harvest Carry Basket: a wide rounded basket with two sewn handles and four coiled buttons over their ends. */
export const ROWS = 38;
export const lean = bend(50, -25, ROWS);
export const harvestBase = base(0, [["mustard", 26]]);
export const harvestWall = curvedWall(harvestBase, [["mustard", ROWS]], lean);
export const HIGH = heightAt(harvestWall, ROWS);
export const MOUTH = harvestWall.topW;
export const BELLY = widest(harvestWall);
export const DEPTH = 4;
export const SPAN = 12;
export const HANDLE_ROWS = 4;
const TALL = 17;
export const handle: UShape = { cord: "ivory", span: SPAN, height: TALL, lens: Array.from({ length: HANDLE_ROWS }, (_, i) => Math.round((2 * (TALL - SPAN / 2) + Math.PI * (SPAN / 2 + (i - 1.5) * 0.4)) * 10) / 10) };
export const ABOVE = TALL - DEPTH;
export const button = base(0, [["ivory", 5]]);
export const BUTTON = 4;
const none = { ivory: 0, mustard: 0, sky: 0 };
const handlesM = (2 * (handle.lens.reduce((a, b) => a + b, 0) + 6)) / 100;
const buttonsM = 4 * amounts.base(button).ivory;
const cord = cordTable([
  ["তলা", amounts.base(harvestBase)],
  ["বডি (দেয়াল)", amounts.wall(harvestWall)],
  ["হ্যান্ডেল, ২টি", { ...none, ivory: handlesM }],
  ["গোল বোতাম, ৪টি", { ...none, ivory: buttonsM }],
  ["ফিনিশিং ও জোড়া", { ivory: 0.2, mustard: 0.2, sky: 0 }],
]);
const w = HANDLE_ROWS * 0.4;
const leg = TALL - SPAN / 2;
/** One handle flat, middle of the span at 0, feet at y = 0. */
const uRows = (c: Cord, y0 = 0) => Array.from({ length: HANDLE_ROWS }, (_, i) => { const r = SPAN / 2 + (i - 1.5) * 0.4; return cordLine(`M${-r} ${y0}V${y0 - leg}A${r} ${r} 0 0 1 ${r} ${y0 - leg}V${y0}`, c); }).join("");
export const handlePart: Drawing = drawing("হ্যান্ডেল: ৪ সারি, মোট ২টি", [-SPAN / 2 - 1, -TALL - 0.8, SPAN + 2, TALL + 1], uRows("ivory"), [
  { t: cm(SPAN), h: [-SPAN / 2, SPAN / 2, 2], from: 0 },
  { t: cm(TALL), v: [-TALL, 0, SPAN / 2 + 3], from: 1 },
]);
export const buttonPart: Drawing = { ...basePart(button, "গোল বোতাম: ৫ পাক, মোট ৪টি"), caption: "গোল বোতাম: ৫ পাক, মোট ৪টি" };

/** A flat piece of the wall near the rim. `side` says which face we look at. */
const patch = (c: Cord, rows = 14, half = 9.5) => Array.from({ length: rows }, (_, i) => cordLine(`M${-half} ${0.2 + 0.4 * i}H${half}`, c)).join("");
const foot = (k: number, s: string) => `<g transform="translate(${(k * SPAN) / 2} 0)">${s}</g>`;
export const marks: Drawing = drawing("বাইরের পিঠ: মাঝখান থেকে দুই দিকে সমান মাপে দাগ", [-10, -2, 20, 8.5], patch("mustard") + dash("M0 -1.4V5.6", 0.09) + [-1, 1].map((k) => foot(k, `<rect x="${-w / 2}" y="0" width="${w}" height="${DEPTH}" fill="none" stroke="#12303f" stroke-width="0.14" stroke-dasharray="0.4 0.25"/>`)).join("") + text(0, -1.6, "মুখের মাঝখান", 0.95), [
  { t: cm(SPAN), h: [-SPAN / 2, SPAN / 2, 7.4], from: DEPTH },
  { t: cm(DEPTH), v: [0, DEPTH, 11], from: SPAN / 2 },
]);
const basting = `<path d="M0 0.5V${DEPTH - 0.4}" stroke="#6fb2dc" stroke-width="0.22" stroke-dasharray="0.55 0.35"/>`;
const legSvg = Array.from({ length: HANDLE_ROWS }, (_, i) => cordLine(`M${(i - 1.5) * 0.4} ${DEPTH - 0.1}V-4`, "ivory")).join("");
export const tacked: Drawing = drawing("বাইরের পিঠ: পা দাগের ওপর, নীল সুতায় বড় ফোঁড়", [-10, -4.4, 20, 10.6], patch("mustard") + [-1, 1].map((k) => foot(k, legSvg + basting)).join(""), []);
/** Seen from inside: the leg is behind the wall, only the coloured thread shows. */
export const inside = (stage: 0 | 1 | 2): Drawing => {
  const a = -w / 2 + 0.2, h = DEPTH - 0.45;
  const box = `<path d="M${a} 0.4H${-a}V${h}H${a}Z" fill="none" stroke="#fff" stroke-width="0.3"/><path d="M${a} 0.4H${-a}V${h}H${a}Z" fill="none" stroke="#12303f" stroke-width="0.15" stroke-dasharray="0.28 0.14"/>`;
  const x = `<path d="M${a} 0.4L${-a} ${h}M${-a} 0.4L${a} ${h}" fill="none" stroke="#fff" stroke-width="0.3"/><path d="M${a} 0.4L${-a} ${h}M${-a} 0.4L${a} ${h}" fill="none" stroke="#12303f" stroke-width="0.15" stroke-dasharray="0.28 0.14"/>`;
  const ghost = `<rect x="${-w / 2}" y="-4" width="${w}" height="${4 + DEPTH}" fill="${HEX.ivory}" fill-opacity="0.35" stroke="#12303f" stroke-width="0.08" stroke-dasharray="0.35 0.25"/>`;
  return drawing(stage === 0 ? "ভেতরের পিঠ: রঙিন সুতাই সেলাইয়ের জায়গা দেখায়" : stage === 1 ? "ভেতরের পিঠ: চারকোনা ঘর" : "ভেতরের পিঠ: ঘরের ভেতরে ক্রস", [-5, -4.4, 10, 10.6], patch("mustard", 14, 4.6) + ghost + basting + (stage ? box : "") + (stage === 2 ? x : "") + (stage ? num(a - 1, 0.6, 1, 0.8) : "") + (stage === 2 ? num(-a + 1, 2.2, 2, 0.8) : ""), stage ? [{ t: "৩.২", v: [0.4, h, 3.4], from: 0.8 }] : []);
};
const buttonAt = (k: number, stitches: boolean) => `<g transform="translate(${(k * SPAN) / 2} 2.2)">${rings(button).replace("<g ", "<g ")}${stitches ? Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<path d="M${1.75 * Math.cos(a)} ${1.75 * Math.sin(a)}L${2.35 * Math.cos(a)} ${2.35 * Math.sin(a)}" stroke="#12303f" stroke-width="0.13"/>`; }).join("") : ""}</g>`;
export const buttonsOn: Drawing = drawing("বাইরের পিঠ: বোতাম পায়ের কাটা মাথা ঢেকে দেয়", [-10, -4.4, 20, 10.6], patch("mustard") + [-1, 1].map((k) => foot(k, legSvg)).join("") + buttonAt(1, true) + buttonAt(-1, true), [{ t: cm(BUTTON), h: [SPAN / 2 - 2, SPAN / 2 + 2, 7], from: 2 }]);
/** Two flat samples, one on the other, seen from the side without the strip. */
export const blind: Drawing = drawing("ওপরে শুধু রঙিন সুতার দাগ দেখা যায়, ফালি নিচে", [-5, -3, 10, 7], patch("ivory", 6, 4) + `<rect x="-0.8" y="-2.4" width="1.6" height="4.6" fill="${HEX.mustard}" fill-opacity="0.35" stroke="#12303f" stroke-width="0.08" stroke-dasharray="0.35 0.25"/>` + `<path d="M0 0.3V2" stroke="#6fb2dc" stroke-width="0.22" stroke-dasharray="0.5 0.3"/><path d="M-0.55 0.3H0.55V2H-0.55Z" fill="none" stroke="#12303f" stroke-width="0.13" stroke-dasharray="0.28 0.14"/>`, []);

const R = tallRegions(harvestBase, harvestWall, ABOVE + 0.4, 0.6);
export const harvestRegions = R;
export const TOP = HIGH + ABOVE;
const M = BELLY.width / 2;
const g = 2.8;
export const harvest: HandbookProduct = {
  views: [
    view("harvest", "front", "সামনে থেকে", R.front, [{ t: `তলা ${cm(harvestWall.bottomW)}`, h: [-harvestWall.bottomW / 2, harvestWall.bottomW / 2, g], from: 0 }, { t: `দেয়াল ${cm(HIGH)}`, v: [0, -HIGH, M + g], from: M - 2 }, { t: `হ্যান্ডেল ${cm(ABOVE)}`, v: [-HIGH, -TOP, -M - 1.2], from: -SPAN / 2 }]),
    view("harvest", "back", "পেছনে থেকে", R.back, [{ t: `মোট ${cm(TOP)}`, v: [0, -TOP, M + g], from: SPAN / 2 }]),
    view("harvest", "side", "পাশে থেকে", R.side, [{ t: `সবচেয়ে চওড়া ${cm(BELLY.width)}`, h: [-M, M, g], from: -BELLY.height }]),
    view("harvest", "top", "উপরে থেকে", R.top, [{ t: `মুখ ${cm(MOUTH)}`, h: [-MOUTH / 2, MOUTH / 2, M + g], from: 0 }]),
    view("harvest", "bottom", "নিচে থেকে", R.bottom, [{ t: `তলা ${cm(harvestWall.bottomW)}`, h: [-harvestWall.bottomW / 2, harvestWall.bottomW / 2, M + g], from: 0 }]),
  ],
  parts: [basePart(harvestBase, "তলা: ২৬ পাক"), wallPart(harvestBase, harvestWall, "ফোলা দেয়াল: ৩৮ সারি, এর মধ্যে নতুন ৩৭ সারি"), handlePart, buttonPart],
  rowTables: [baseTable(harvestBase), wallTable(harvestWall)],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.7, true),
  unsure: [
    "এই ঝুড়ি এখনো একবারও বানানো হয়নি। ছবিতে কোনো মাপ লেখা ছিল না, তাই সব মাপ আমাদের প্রস্তাব।",
    "পেট ফোলা দেয়ালে তলা ধরার কোণ প্রতি সারিতে বদলায়। আসল নিয়ন্ত্রণ চারপাশের মাপ।",
    "হ্যান্ডেল ভেতর থেকে সেলাই করতে ফুটকে মুখের ভেতরে ঢুকতে হবে। আপনার মেশিনে হবে কি না, পরীক্ষা ছাড়া বলা যায় না।",
    "কত ওজন বহন করা যাবে তা জানা নেই। ওজন পরীক্ষা শেষ না করে ভারী কিছু রাখবেন না।",
    "১০ সারির চওড়া ৪.০ সেমি ধরা হয়েছে। আপনার মেশিনে অন্য রকম হলে পাক ও সারির সংখ্যা বদলাবে।",
    "সময়, কর্ড ও সুতা হিসাব করে বের করা, মেপে নয়।",
  ],
  steps: [
    { title: "তলার মাঝখান", fields: [], frame: 1 },
    { title: "গোল তলা, ২৬ পাক", fields: [], frame: 2 },
    { title: "দেয়াল বাইরে ছড়ানো শুরু", fields: [], frame: 3 },
    { title: "পেট সবচেয়ে চওড়া জায়গায়", fields: [], frame: 4 },
    { title: "দেয়াল শেষ, মুখ একটু ভেতরে", fields: [], frame: 5 },
    { title: "সাদা হ্যান্ডেল, আলাদা", fields: [], frame: 6 },
    { title: "হ্যান্ডেলের পা দেয়ালের বাইরে", fields: [], frame: 7 },
    { title: "শেষ করা ঝুড়ি, চারটি বোতামসহ", fields: [], frame: 8 },
  ],
};
export const harvestAdjust = adjustOf(26, ROWS);
export const bellyAround = aroundAt(harvestWall, 30);

const sets: { name: string; note: string; body: Cord; trim: Cord }[] = [
  { name: "মাস্টার্ড, সাদা হ্যান্ডেল", note: "উষ্ণ ও ঘরোয়া। গাইডের মূল সাজ।", body: "mustard", trim: "ivory" },
  { name: "সাদা, মাস্টার্ড হ্যান্ডেল", note: "হালকা ও শান্ত।", body: "ivory", trim: "mustard" },
  { name: "সাদা, নীল হ্যান্ডেল", note: "ঠান্ডা ও পরিষ্কার।", body: "ivory", trim: "sky" },
];
export const harvestPalettes: Palette[] = sets.map((x) => {
  const W = { ...harvestWall, segs: [{ ...harvestWall.segs[0], cord: x.body }] };
  const B = { ...harvestBase, segs: [{ ...harvestBase.segs[0], cord: x.body }] };
  const sum = cordTable([["তলা", amounts.base(B)], ["দেয়াল", amounts.wall(W)], ["হ্যান্ডেল", { ...none, [x.trim]: handlesM + buttonsM }]]).at(-1)!;
  const body = wallPart(harvestBase, W, "").inner.replace(/<(path class="hb-|text)[\s\S]*$/, "");
  const discs = [-1, 1].map((k) => rings({ ...button, segs: [{ ...button.segs[0], cord: x.trim }] }, (k * SPAN) / 2, -HIGH + 2.2)).join("");
  return { name: x.name, note: x.note, draw: drawing(x.name, [-M, -TOP - 1, 2 * M, TOP + 2], body + uRows(x.trim, -HIGH + DEPTH) + discs, []), cords: { ivory: sum.ivory, mustard: sum.mustard, sky: sum.sky } };
});
