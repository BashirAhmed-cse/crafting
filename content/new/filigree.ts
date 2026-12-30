import { bn, cm } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { cordLine, dash, HEX, line, move, num, text, type Pt } from "./draw";
import { arc, flip, lenOf, straight, stripPlanOf } from "./free";
import { JUTE_UNSURE, juteThread, only } from "./jute-data";
import { every, LINE, PAPER, ticks } from "./paths";
import { tallRegions, view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, topSize, wallPart, wallTable } from "./spec";

/** Filigree Storage Basket: brown lower wall, an open band of ivory loops, an ivory upper wall that dips at the front, long ivory straps. */
export const LEAN = 10;
const S = Math.sin((LEAN * Math.PI) / 180), C = Math.cos((LEAN * Math.PI) / 180);
export const filigreeBase = base(15, [["brown", 17]]);
export const LOWER = 26;
export const filigreeWall = leaningWall(filigreeBase, [["brown", LOWER]], LEAN);
export const LOW = heightAt(filigreeWall, LOWER);
export const BAND = 4.2;
export const LOOPS = 30;
export const A1 = aroundAt(filigreeWall, LOWER);
export const A2 = A1 + 2 * Math.PI * S * BAND;
export const FULL = 20;
export const SHORT = 10;
export const UPPER = FULL + SHORT + 1;
/** Way round at upper row k, and the width left open at the front on the short rows. */
export const aroundUp = (k: number) => A2 + 2 * Math.PI * S * 0.4 * k;
export const gapAt = (k: number) => 5 + 1.7 * (k - 1); // k = 1 to SHORT
export const upperHigh = (k: number) => LOW + BAND * C + 0.4 * C * k;
export const HIGH = upperHigh(UPPER);
export const DIP = upperHigh(FULL + 1);
export const PITCH = (A1 + A2) / 2 / LOOPS;
const R = 0.92, H = BAND - 0.4;
/** Round loops with narrow necks, one cord, `n` of them along a straight line. */
export const loops = (n: number, pitch = PITCH): Pt[] => {
  const dx = pitch / 2, dy = H - 2 * R, D = Math.hypot(dx, dy), e = -(Math.atan2(dy, dx) * 180) / Math.PI + (Math.acos((2 * R) / D) * 180) / Math.PI;
  const out: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const t: Pt = [pitch * (k + 0.25), H - R], b: Pt = [pitch * (k + 0.75), R];
    const up = arc(t, R, 180 - e, e), dn = arc(b, R, 180 + e, 360 - e);
    if (k) out.push(...straight(out[out.length - 1], up[0]).slice(1));
    out.push(...up, ...straight(up[up.length - 1], dn[0]).slice(1, -1), ...dn);
  }
  return out;
};
export const loopsCm = lenOf(loops(LOOPS)) + 2;
export const shortCm = Array.from({ length: SHORT }, (_, i) => aroundUp(FULL + i + 1) - gapAt(i + 1)).reduce((a, b) => a + b, 0);
export const fullCm = Array.from({ length: FULL }, (_, i) => aroundUp(i + 1)).reduce((a, b) => a + b, 0);
const slope = Math.hypot((gapAt(SHORT) - gapAt(1)) / 2, SHORT * 0.4);
export const edgeCm = aroundUp(UPPER) - gapAt(SHORT) + 2 * slope + gapAt(1);
export const STRAP = { len: 82, rows: 4, sewn: 9 };
const cord = cordTable([
  ["তলা", amounts.base(filigreeBase)], ["নিচের দেয়াল", amounts.wall(filigreeWall)], ["ফাঁকা লুপের সারি", only({ cream: loopsCm / 100 })], ["ওপরের অংশ", only({ cream: (fullCm + shortCm + edgeCm) / 100 })],
  ["দুই লম্বা স্ট্র্যাপ", only({ cream: (2 * STRAP.len * STRAP.rows + 8) / 100 })], ["ফিনিশিং ও জোড়া", only({ brown: 0.4, cream: 0.8 })],
]);
export const TOP = { length: 15 + (aroundUp(UPPER) - 30) / Math.PI, width: (aroundUp(UPPER) - 30) / Math.PI };
const t0 = topSize(filigreeBase, filigreeWall), grow = (TOP.length - t0.length) / 2;
const reg = tallRegions(filigreeBase, filigreeWall, HIGH - LOW + 30, grow + 0.5);
export const filigreeRegions = reg;
const W = TOP.length / 2, g = 4;
export const loopStrip = (n: number, caption: string, o: { paper?: boolean; top?: boolean; seams?: boolean } = {}): Drawing => {
  const L = 5 * PITCH, y = H + 0.2;
  const tick = (yy: number, off: number) => ticks(Array.from({ length: 5 }, (_, i) => ({ p: [PITCH * (i + off), yy] as Pt, u: [1, 0] as Pt })), 0.6, 0.16);
  return drawing(caption, [-0.6, -y - 1.2, L + 1.2, y + 2.4], (o.paper ? PAPER([[-0.6, -0.9], [L + 0.6, -0.9], [L + 0.6, y + 0.9], [-0.6, y + 0.9]], 0.06) + LINE([[-0.6, -0.2], [L + 0.6, -0.2]], 0.06) + LINE([[-0.6, y], [L + 0.6, y]], 0.06) + Array.from({ length: 6 }, (_, i) => dash(`M${i * PITCH} 0.9V${-y - 0.9}`, 0.05)).join("") : "") + (o.top ? cordLine(`M-0.6 ${-y - 0.2}H${L + 0.6}`, "cream") : "") + (n ? cordLine(line(flip(loops(n))), "cream") : "") + (o.seams ? tick(y + 0.02, 0.25) : ""), [
    { t: cm(BAND), v: [-y, 0.2, L + 1.6], from: L }, { t: cm(PITCH), h: [0, PITCH, 1.9], from: 0 },
  ]);
};
/** Upper wall unrolled, front in the middle. */
export const upperFlat = (rows: number, caption: string, edge = false, marks = false): Drawing => {
  const w = 22, y = (k: number) => 0.4 * k;
  let s = "";
  for (let k = 1; k <= Math.min(rows, FULL); k++) s += cordLine(`M${-w} ${-y(k) + 0.2}H${w}`, "cream");
  for (let k = FULL + 1; k <= Math.min(rows, FULL + SHORT); k++) { const q = gapAt(k - FULL) / 2; s += cordLine(`M${-w} ${-y(k) + 0.2}H${-q}M${q} ${-y(k) + 0.2}H${w}`, "cream"); }
  if (edge) { const a = gapAt(1) / 2, b = gapAt(SHORT) / 2, t = y(FULL + SHORT); s += cordLine(`M${-w} ${-t - 0.2}H${-b}L${-a} ${-y(FULL) - 0.2}H${a}L${b} ${-t - 0.2}H${w}`, "cream", 1, 0.5); }
  return drawing(caption, [-w, -y(UPPER) - 0.6, 2 * w, y(UPPER) + 1.2], s + dash(`M0 0.6V${-y(UPPER)}`, 0.14) + (marks ? num(-gapAt(1) / 2 - 1.6, -y(FULL) - 1.4, 1, 1.5) + num(gapAt(1) / 2 + 1.6, -y(FULL) - 1.4, 2, 1.5) + move("M4 -10.6H12", 0.22) : "") + text(0, 2.4, "সামনের মাঝখান", 1.5), rows > FULL ? [{ t: cm(gapAt(SHORT)), h: [-gapAt(SHORT) / 2, gapAt(SHORT) / 2, -y(UPPER) - 1.6], from: -y(UPPER) }, { t: cm(gapAt(1)), h: [-gapAt(1) / 2, gapAt(1) / 2, -4.4] }] : [{ t: cm(y(Math.min(rows, FULL))), v: [-y(Math.min(rows, FULL)), 0, w + 1.4], from: w }]);
};
export const wallSection: Drawing = drawing("সামনের দেয়ালের তিন ভাগ, মাঝখান বরাবর", [-9, -HIGH - 0.5, 18, HIGH + 1], `<rect x="-7" y="${-LOW}" width="14" height="${LOW}" fill="${HEX.brown}" stroke="#12303f" stroke-width="0.12"/><g transform="translate(${-2.5 * PITCH + 0.0} ${-LOW - 0.2})">${cordLine(line(flip(loops(5))), "cream")}</g><rect x="-7" y="${-DIP}" width="14" height="${DIP - LOW - BAND * C}" fill="${HEX.cream}" stroke="#12303f" stroke-width="0.12"/>`, [{ t: cm(LOW), v: [-LOW, 0, 8.4], from: 7 }, { t: `লুপ ${cm(BAND)}`, v: [-LOW - BAND * C, -LOW, 12.4], from: 7 }, { t: cm(DIP - LOW - BAND * C), v: [-DIP, -LOW - BAND * C, 8.4], from: 7 }]);
export const strapPlan = stripPlanOf(STRAP.len, STRAP.rows, "cream", "একটি স্ট্র্যাপ: চার দড়ি পাশাপাশি (বড় করে আঁকা)");
export const strapInside: Drawing = drawing("ভেতর দিক: স্ট্র্যাপের দুই মাথা ঢালুর দুই পাশে", [-20, -13.4, 40, 15], upperFlat(FULL + SHORT, "", true).inner.split("<path class=\"hb")[0].replace(/<text[\s\S]*$/, "") + [-12, 12].map((x) => `<rect x="${x - 0.8}" y="-13.4" width="1.6" height="${STRAP.sewn + 1.4}" fill="${HEX.cream}" stroke="#12303f" stroke-width="0.16"/>` + ticks([11, 8.6, 6.2, 4.6].map((y) => ({ p: [x, y] as Pt, u: [0, 1] as Pt })), 1.1, 0.24)).join(""), [{ t: cm(24), h: [-12, 12, 2], from: 0 }, { t: cm(STRAP.sewn), v: [-12.4, -3.4, 21], from: 13 }]);
export const seamRow = every;
export const filigree: HandbookProduct = {
  views: [
    view("filigree", "front", "সামনে থেকে", reg.front, [{ t: cm(filigreeWall.bottomW), h: [-filigreeWall.bottomW / 2, filigreeWall.bottomW / 2, g], from: 0 }, { t: cm(TOP.length), h: [-W, W, g + 5], from: -HIGH }, { t: cm(HIGH), v: [0, -HIGH, W + g], from: W }, { t: `মাঝে ${cm(DIP)}`, v: [0, -DIP, -W - g - 3], from: 0 }]),
    view("filigree", "back", "পেছনে থেকে", reg.back, []),
    view("filigree", "side", "পাশে থেকে", reg.side, []),
    view("filigree", "top", "উপরে থেকে", reg.top, [{ t: cm(TOP.length), h: [-W, W, TOP.width / 2 + g], from: 0 }]),
    view("filigree", "bottom", "নিচে থেকে", reg.bottom, [{ t: `তলা ${cm(filigreeWall.bottomW)}`, h: [-filigreeWall.bottomW / 2, filigreeWall.bottomW / 2, TOP.width / 2 + g], from: 0 }]),
  ],
  parts: [basePart(filigreeBase, "তলা: ১৭ পাক"), wallPart(filigreeBase, filigreeWall, "নিচের বাদামি দেয়াল"), loopStrip(5, "ফাঁকা লুপের সারির একটি অংশ"), upperFlat(FULL + SHORT, "ওপরের অংশ খুলে সমতল করা: সামনে ঢালু", true), strapPlan, wallSection],
  rowTables: [baseTable(filigreeBase), wallTable(filigreeWall, "নিচের দেয়ালের মাপ মিলানোর টেবিল")],
  cordTable: cord, threadM: juteThread(cord),
  quality: commonChecks(1, true).map((q) => (q.title.startsWith("আলোতে") ? { title: "তলা ও দুই দেয়ালে ফাঁক নেই", detail: "শুধু লুপের সারিতে নকশার ফাঁক থাকবে" } : q)),
  unsure: [
    JUTE_UNSURE.first,
    `ছবির সামনে ১৪ থেকে ১৫টি লুপ দেখা যায়। পুরো চারপাশে ${bn(LOOPS)}টি ধরা হয়েছে।`,
    "লুপগুলো শুধু ছোট ছোট জায়গায় ওপর ও নিচের দেয়াল ছোঁয়। ওপরের অংশের ভার ও স্ট্র্যাপের টান এই জোড়ায় পড়ে। এটাই সবচেয়ে বড় পরীক্ষা।",
    "মুখের ঢালু শুধু সামনে পরিষ্কার দেখা যায়। পেছন সমান ধরা হয়েছে।",
    "স্ট্র্যাপের মাথা ব্যাগের ভেতরে ঢাকা। ভেতরে সেলাই আমাদের প্রস্তাব।",
    "কতটা ওজন নিতে পারবে, পরীক্ষা হয়নি। আগে হালকা জিনিস রাখুন।",
    JUTE_UNSURE.ten, JUTE_UNSURE.machine, JUTE_UNSURE.bend, JUTE_UNSURE.sums,
  ],
  steps: ["তলার প্রথম দুই সারি", "ওভাল তলা", "নিচের বাদামি দেয়াল", "লুপের সারি বসানো", "ওপরের আইভরি অংশ", "সামনের ঢালু", "স্ট্র্যাপসহ শেষ করা ঝুড়ি"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const filigreeAdjust = adjustOf(17, LOWER);
