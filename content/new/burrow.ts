import { bn, cm } from "@/lib/bn";
import { heightAt } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { cordLine, dash, HEX, move, num, text } from "./draw";
import { JUTE_UNSURE, juteThread, only } from "./jute-data";
import { tallRegions, view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, topSize, wallPart, wallTable } from "./spec";

/** Burrow Pet Basket: ivory floor and lower wall, olive upper wall, two raised ear handles in the rim, a cord with a knotted ball. */
export const LEAN = 5;
export const burrowBase = base(0, [["cream", 50]]);
export const burrowWall = leaningWall(burrowBase, [["cream", 16], ["olive", 28]], LEAN);
export const HIGH = heightAt(burrowWall, 28);
export const TOP = topSize(burrowBase, burrowWall);
export const AROUND = Math.PI * TOP.width;
/** Rows of the ears. They run on from the wall and lift off it at two places. */
export const EAR = { rows: 3, wide: 13, high: 5 };
/** Height of the lifted cord above the rim, x from -1 to 1 across the ear. */
export const earAt = (x: number) => (Math.abs(x) >= 1 ? 0 : EAR.high * (1 - Math.abs(x) ** 2.6));
const pts = Array.from({ length: 41 }, (_, i) => [(-1 + i / 20) * (EAR.wide / 2), earAt(-1 + i / 20)] as [number, number]);
export const earCord = pts.slice(1).reduce((t, p, i) => t + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
export const earsCm = EAR.rows * (AROUND + 2 * (earCord - EAR.wide));
export const TOY = { hang: 24, ball: 4, knot: 170 };
const toyCm = TOY.hang + TOY.knot + 6;
const cord = cordTable([
  ["তলা", amounts.base(burrowBase)],
  ["দেয়াল", amounts.wall(burrowWall)],
  ["কান আকারের হ্যান্ডেল ও মুখের কিনারা", only({ olive: earsCm / 100 })],
  ["ঝোলানো বল", only({ olive: toyCm / 100 })],
  ["ফিনিশিং ও জোড়া", only({ cream: 0.4, olive: 0.4 })],
]);
export const burrowRegions = tallRegions(burrowBase, burrowWall, EAR.high + 1.6);
const R = burrowRegions, W = TOP.width / 2, g = 4;
const earPath = (up: number, w = EAR.wide) => pts.map(([x, y], i) => `${i ? "L" : "M"}${((x * w) / EAR.wide).toFixed(2)} ${(-y - up).toFixed(2)}`).join("");
/** One ear from the front, `rows` rows lifted. */
export const earPlan = (rows: number, caption: string, marks = false): Drawing => {
  let s = "";
  for (let i = 0; i < 5; i++) s += cordLine(`M-11 ${0.2 + 0.4 * i}H11`, "olive");
  for (let i = 0; i < rows; i++) s += cordLine(`M-11 ${-0.2 - 0.4 * i}H${-EAR.wide / 2}${earPath(0.2 + 0.4 * i).replace("M", "L")}L11 ${-0.2 - 0.4 * i}`, "olive");
  return drawing(caption, [-11, -EAR.high - 2, 22, EAR.high + 4.4], s + (marks ? dash(`M${-EAR.wide / 2} -4V2M${EAR.wide / 2} -4V2`, 0.14) + num(-EAR.wide / 2 - 1.3, -3, 1, 1.2) + num(EAR.wide / 2 + 1.3, -3, 2, 1.2) : ""), [
    { t: cm(EAR.wide), h: [-EAR.wide / 2, EAR.wide / 2, 4], from: 2 }, ...(rows ? [{ t: cm(EAR.high), v: [-EAR.high - 0.2, 0, 12.4] as [number, number, number], from: 0 }] : []),
  ]);
};
/** Rim from above, with the places of the ears and the ball. */
export const earPlaces: Drawing = drawing("উপর থেকে: দুই কান পেছনের দুই পাশে, বল ডান পাশে", [-W - 1, -W - 1, 2 * W + 2, 2 * W + 2], `<circle r="${W}" fill="${HEX.olive}" stroke="#12303f" stroke-width="0.15"/><circle r="${W - 1.4}" fill="${HEX.cream}" stroke="#12303f" stroke-width="0.12"/>` + [-1, 1].map((k) => { const a0 = 45 - 180 / Math.PI * (EAR.wide / 2 / W), a1 = 45 + 180 / Math.PI * (EAR.wide / 2 / W), p = (a: number, r: number) => `${(k * r * Math.sin((a * Math.PI) / 180)).toFixed(2)} ${(-r * Math.cos((a * Math.PI) / 180)).toFixed(2)}`; return `<path d="M${p(a0, W - 0.7)}A${W - 0.7} ${W - 0.7} 0 0 ${k > 0 ? 1 : 0} ${p(a1, W - 0.7)}" fill="none" stroke="#fff" stroke-width="1.1"/><path d="M${p(a0, W - 0.7)}A${W - 0.7} ${W - 0.7} 0 0 ${k > 0 ? 1 : 0} ${p(a1, W - 0.7)}" fill="none" stroke="#a02c2c" stroke-width="0.4"/>`; }).join("") + dash(`M0 ${-W}V${W}`, 0.14) + text(0, -W + 5.5, "পেছনের মাঝখান", 2.2) + text(0, W - 3.6, "সামনে", 2.2) + num(-14.2, -9.5, 1, 2.2) + num(14.2, -9.5, 2, 2.2) + `<circle cx="${W - 2.6}" cy="3" r="1.3" fill="${HEX.olive}" stroke="#12303f" stroke-width="0.14"/>` + num(W - 6, 3, 3, 2.2), []);
/** Three sets of five turns around a small core. */
export const ballPlan = (n: 1 | 2 | 3, caption: string): Drawing => {
  const o = [-0.8, -0.4, 0, 0.4, 0.8], b = (x: number) => x * 1.12, end = (x: number) => Math.sqrt(Math.max(0, 3.6 - x * x));
  let s = `<circle r="1.6" fill="#fff" stroke="#12303f" stroke-width="0.06"/>` + (n < 3 ? text(1.5, -1.7, "গোলা", 0.5) : "");
  if (n >= 1) for (const x of o) s += cordLine(`M${x} ${-end(x)}Q${b(x) * 1.1} 0 ${x} ${end(x)}`, "olive");
  if (n >= 2) for (const y of o) s += cordLine(`M${-end(y)} ${y}Q0 ${b(y) * 1.1} ${end(y)} ${y}`, "olive");
  if (n >= 3) for (const x of o) s += cordLine(`M${x} ${-end(x)}L${x * 1.05} -1.05M${x} ${end(x)}L${x * 1.05} 1.05`, "olive");
  return drawing(caption, [-2.4, -2.4, 4.8, 4.8], s, n === 3 ? [{ t: `প্রায় ${cm(TOY.ball)}`, h: [-2, 2, 3.2], from: 1 }] : []);
};
export const toyPlan: Drawing = drawing("ঝোলানো বল: দড়ি ও গিঁটের বল", [-4, -2, 8, 32], cordLine(`M0 0C2.4 8 -1.6 16 0 ${TOY.hang}`, "olive", 1, 0.55) + `<g transform="translate(0 ${TOY.hang + 2.2})">${ballPlan(3, "").inner.split("<path class")[0]}</g>`, [{ t: `দড়ি ${cm(TOY.hang)}`, v: [0, TOY.hang, 5], from: 0 }]);

export const burrow: HandbookProduct = {
  views: [
    view("burrow", "front", "সামনে থেকে", R.front, [{ t: cm(burrowWall.bottomW), h: [-20, 20, g], from: 0 }, { t: cm(TOP.width), h: [-W, W, -HIGH - EAR.high - g - 1.6], from: -HIGH }, { t: cm(HIGH), v: [0, -HIGH, W + g], from: W }]),
    view("burrow", "back", "পেছনে থেকে: দুই কান", R.back, [{ t: `কানসহ ${cm(HIGH + EAR.high + 1.2)}`, v: [0, -HIGH - EAR.high - 1.2, W + g], from: 8 }]),
    view("burrow", "side", "পাশে থেকে", R.side, []),
    view("burrow", "top", "উপরে থেকে", R.top, [{ t: cm(TOP.width), h: [-W, W, W + g], from: 0 }]),
    view("burrow", "bottom", "নিচে থেকে", R.bottom, [{ t: cm(40), h: [-20, 20, W + g], from: 0 }]),
  ],
  parts: [basePart(burrowBase, "তলা: ৫০ পাক"), wallPart(burrowBase, burrowWall, "দেয়াল: নিচে আইভরি, ওপরে জলপাই সবুজ"), earPlan(3, "একটি কান: তিন সারি দেয়াল ছেড়ে ওপরে ওঠে"), toyPlan, earPlaces],
  rowTables: [baseTable(burrowBase), wallTable(burrowWall)],
  cordTable: cord, threadM: juteThread(cord),
  quality: commonChecks(1, true),
  unsure: [
    JUTE_UNSURE.first,
    "ছবিতে কানের ভেতরে তার বা শক্ত কিছু আছে কি না, দেখা যায় না। আমরা শুধু তিন সারি দড়ি ধরেছি। নরম হলে কান হেলে যেতে পারে।",
    "কান কীভাবে কিনারায় সেলাই করা, ছবিতে বোঝা যায় না। কিনারার দড়িই তুলে কান বানানো আমাদের প্রস্তাব।",
    "বলের ভেতরে কী আছে এবং গিঁট কীভাবে বাঁধা, দেখা যায় না। তিন দিকে পাঁচ পাক দিয়ে গিঁট বাঁধা আমাদের প্রস্তাব।",
    "ছবির নিচের পিঠ দেখা যায় না।",
    "পোষা প্রাণী কামড়ালে পাটের আঁশ খুলতে পারে। নিরাপদ কি না, পরীক্ষা হয়নি।",
    JUTE_UNSURE.ten, JUTE_UNSURE.machine, JUTE_UNSURE.bend, JUTE_UNSURE.sums,
  ],
  steps: ["তলার প্রথম পাক", "তলা, ৫০ পাক", "আইভরি দেয়াল", "জলপাই সবুজ দেয়াল", "প্রথম কান তোলা হচ্ছে", "দুই কান শেষ", "বলসহ শেষ করা ঝুড়ি"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const burrowAdjust = adjustOf(50, 28);
export const earArrow = move("M-8 -1.6C-6 -6.6 -3 -7.4 0 -7.4", 0.2);
export const ballCount = bn(15);
