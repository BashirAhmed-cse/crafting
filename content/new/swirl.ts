import { cm } from "@/lib/bn";
import { heightAt } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing } from "../types";
import { cordLine, dash, HEX, move, num, text, type Pt } from "./draw";
import { arc, cordOn, lenOf, near, NONE, seamOn, spiral, UNSURE } from "./free";
import { adjustOf, amounts, base, basePart, baseTable, basketRegions, commonChecks, cordTable, curvedWall, drawing, pic, rings, threadOf, wallPart, wallTable, widest, type Region } from "./spec";

/** Swirl Button Bowl: a rounded ivory bowl with four thin mustard lines. Its last rim cord comes down and coils into a disc on the front. */
export const ROWS = 32;
export const lean = (n: number) => (n <= 8 ? 58 - (n - 2) * 5 : n <= 22 ? 28 - (n - 8) * 2 : -(n - 22) * 1.5);
export const bowlBase = base(0, [["ivory", 16]]);
const bands: [Cord, number][] = [["ivory", 9], ["mustard", 10], ["ivory", 12], ["mustard", 13], ["ivory", 15], ["mustard", 16], ["ivory", 18], ["mustard", 19], ["ivory", ROWS]];
export const bowlWall = curvedWall(bowlBase, bands, lean);
export const WALL = heightAt(bowlWall, ROWS);
/** The last cord sits on top of the wall, by hand. */
export const HIGH = WALL + 0.4;
export const MOUTH = bowlWall.topW;
export const BELLY = widest(bowlWall);
export const disc = base(0, [["ivory", 10]]);
export const DISC = 8;
export const MID = 5.6;
/** Front of the bowl opened flat, x to the right and y up from the table: from the disc up to the rim and to the right. */
export const lift: Pt[] = (() => {
  const a: Pt = [-3.8, MID], b: Pt = [-3.8, MID + 3.4], c: Pt = [-2.6, HIGH - 0.2], d: Pt = [1.6, HIGH - 0.2];
  return Array.from({ length: 41 }, (_, i) => { const t = i / 40, u = 1 - t; return [0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]) as Pt; });
})();
export const rimCm = Math.PI * (MOUTH - 0.4);
export const tailCm = Math.ceil((lenOf(lift) + rimCm + 2) / 5) * 5;
const cord = cordTable([
  ["তলা", amounts.base(bowlBase)],
  ["দেয়াল", amounts.wall(bowlWall)],
  ["সামনের গোল চাকতি", amounts.base(disc)],
  ["চাকতি থেকে মুখের শেষ সারি", { ...NONE, ivory: tailCm / 100 }],
  ["ফিনিশিং ও জোড়া", { ...NONE, ivory: 0.4, mustard: 0.4 }],
]);

const colour = (n: number) => bowlWall.segs.find((s) => n >= s.from && n <= s.to)!.cord;
/** The front, a flat piece 22 cm wide. y is measured from the table along the height. */
export const front = (o: { disc?: boolean; tail?: number; ghost?: boolean }) => {
  let s = "";
  for (let n = 1; n <= ROWS; n++) s += cordLine(`M-11 ${-heightAt(bowlWall, n) + 0.2}H11`, colour(n));
  if (o.ghost) s += `<circle cx="0" cy="${-MID}" r="4" fill="#fff" fill-opacity="0.55" stroke="#12303f" stroke-width="0.14" stroke-dasharray="0.4 0.25"/>`;
  if (o.tail) { const p: Pt[] = [...lift, [11, HIGH - 0.2]]; s += (o.tail > 1 ? cordOn([[-11, HIGH - 0.2], [-2.9, HIGH - 0.2]], "ivory") : "") + cordOn(p, "ivory"); }
  if (o.disc) s += rings(disc, 0, -MID);
  return s;
};
const box: Region = [-11, -HIGH - 0.6, 22, HIGH + 1];
export const frontPlan = (caption: string, o: Parameters<typeof front>[0], extra = "", dims: Parameters<typeof drawing>[3] = []): Drawing => near(caption, box, front(o), extra, dims);
export const place: Drawing = frontPlan("সামনের মাঝখানে চাকতির জায়গা", { ghost: true }, dash(`M0 ${-HIGH}V0.3`, 0.1), [{ t: `চাকতির মাঝ ${cm(MID)}`, v: [-MID, 0, 12.6], from: 0 }, { t: cm(DISC), h: [-4, 4, 1.8], from: -MID }]);
const around = (upto = 360) => Array.from({ length: 24 }, (_, i) => i).filter((i) => i * 15 < upto).map((i) => { const g = ((90 - i * 15) * Math.PI) / 180; return `<path d="M${3.5 * Math.cos(g)} ${-MID - 3.5 * Math.sin(g)}L${4.25 * Math.cos(g)} ${-MID - 4.25 * Math.sin(g)}" stroke="#12303f" stroke-width="0.14"/>`; }).join("");
export const stitched: Drawing = frontPlan("চাকতির শেষ পাক ধরে প্রতি ১ সেমিতে একটি ফোঁড়", { disc: true, tail: 1 }, around() + num(0, -MID, 1, 1));
export const goingUp: Drawing = frontPlan("চাকতির বাঁ পাশ থেকে কর্ড উঠে মুখ ধরে ডানে যায়", { disc: true, tail: 1 }, move("M-5 -5.6V-8.6Q-4.8 -10.4 -2.8 -10.9", 0.16) + move("M4 -10.4H8.6", 0.16));
export const closing: Drawing = frontPlan("কর্ড পুরো মুখ ঘুরে চাকতির বাঁকের পেছনে শেষ হয়", { disc: true, tail: 2 }, num(-8, -HIGH + 1.6, 2, 0.9) + num(7, -HIGH + 1.6, 1, 0.9));
/** Hand stitch that joins the last cord to the wall, from the inside. */
export const hidden: Drawing = drawing("ভেতরের পিঠ থেকে: ফোঁড় দুই কর্ড ধরে, বাইরে দেখা যায় না", [-5, -2.4, 10, 4.4], [0, 1, 2, 3].map((i) => cordLine(`M-5 ${-0.9 + i * 0.8}H5`, "ivory", 1, 0.8)).join("") + Array.from({ length: 9 }, (_, i) => `<path d="M${-4.2 + i} -0.75L${-3.8 + i} -0.2" stroke="#12303f" stroke-width="0.14" stroke-linecap="round"/>`).join("") + text(0, -1.7, "মুখের শেষ কর্ড", 0.6), [{ t: "১ সেমি", h: [-1.2, -0.2, 2.8], from: 0 }]);
export const discPart: Drawing = drawing("চাকতি ১০ পাক, কর্ড কাটা হয়নি", [-6.6, -4.6, 15, 9.2], cordOn([...arc([0, 0], 3.8, 180, 180), [-4, 0.6], [-3.6, 2.6], [-2, 4.1], [1, 4.3], [8, 4.3]], "ivory") + rings(disc), [{ t: cm(DISC), h: [-4, 4, 6], from: 0 }]);
export const ringPart: Drawing = drawing("চাকতির কর্ড মুখের ওপর এক পাক ঘোরে", [-MOUTH / 2 - 1, -MOUTH / 2 - 1, MOUTH + 2, MOUTH + 4], `<circle r="${MOUTH / 2 - 0.2}" fill="none" stroke="#5b6f79" stroke-width="0.5"/><circle r="${MOUTH / 2 - 0.2}" fill="none" stroke="${HEX.ivory}" stroke-width="0.38"/><rect x="-4" y="${MOUTH / 2 - 0.1}" width="8" height="0.7" rx="0.3" fill="${HEX.ivory}" stroke="#12303f" stroke-width="0.1"/>` + text(0, MOUTH / 2 - 1.4, "সামনে, চাকতি", 1.1) + text(0, -MOUTH / 2 + 2, "পেছনে", 1.1), [{ t: `মুখ ${cm(MOUTH)}`, h: [-MOUTH / 2, MOUTH / 2, MOUTH / 2 + 3], from: 0 }]);
export const discSeam = seamOn;
export const spiralFront = spiral;

const Q = basketRegions(bowlBase, bowlWall);
const up = (r: Region): Region => [r[0] - 0.6, r[1] - 0.6, r[2] + 1.2, r[3] + 0.6];
const all = (r: Region): Region => [r[0] - 0.6, r[1] - 0.6, r[2] + 1.2, r[3] + 1.2];
export const swirlRegions = { front: up(Q.front), back: up(Q.back), side: up(Q.side), top: all(Q.top), bottom: all(Q.bottom) };
const R = swirlRegions, B = BELLY.width / 2, F = bowlWall.bottomW / 2;
export const swirl: HandbookProduct = {
  views: [
    drawing("সামনে থেকে", R.front, pic("swirl", "front", R.front), [{ t: `তলা ${cm(2 * F)}`, h: [-F, F, 2.4], from: 0 }, { t: `সবচেয়ে চওড়া ${cm(2 * B)}`, h: [-B, B, -HIGH - 2], from: -BELLY.height }, { t: `উচ্চতা ${cm(HIGH)}`, v: [-HIGH, 0, B + 2], from: 0 }]),
    drawing("পেছনে থেকে", R.back, pic("swirl", "back", R.back), []),
    drawing("পাশে থেকে: চাকতি সামনে একটু উঁচু", R.side, pic("swirl", "side", R.side), [{ t: `মুখ ${cm(MOUTH)}`, h: [-MOUTH / 2, MOUTH / 2, -HIGH - 2], from: -HIGH }]),
    drawing("উপরে থেকে", R.top, pic("swirl", "top", R.top), [{ t: `মুখ ${cm(MOUTH)}`, h: [-MOUTH / 2, MOUTH / 2, B + 2.4], from: 0 }]),
    drawing("নিচে থেকে", R.bottom, pic("swirl", "bottom", R.bottom), []),
  ],
  parts: [basePart(bowlBase, "তলা: ১৬ পাক"), wallPart(bowlBase, bowlWall, "দেয়াল: ৩২ সারি, মাঝে ৪টি মাস্টার্ড দাগ"), discPart, ringPart, place],
  rowTables: [baseTable(bowlBase), wallTable(bowlWall), baseTable(disc, "সামনের চাকতির প্রতি পাক")],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.7, true),
  unsure: [
    UNSURE.first,
    "ছবিতে তলা ও ভেতরের দিক দেখা যায় না। কয়েল করা গোল তলা ধরে নেওয়া হয়েছে।",
    "চাকতি আর মুখের শেষ কর্ড ছবিতে একটানা দেখায়, কিন্তু শেষ মাথা কোথায় লুকানো তা দেখা যায় না। আমরা চাকতির পেছনে লুকাচ্ছি।",
    "এই শেষ সারি উল্টো দিকে যায়, তাই মেশিনে নয়, হাতে লুকানো ফোঁড়ে বসানো আমাদের প্রস্তাব। পরীক্ষা হয়নি।",
    "দেয়াল প্রথমে অনেকটা বাইরে, পরে একটু ভেতরে ঘোরে। আকার হাতে ধরার কোণের ওপর নির্ভর করে, তাই প্রতি ৫ সারিতে মাপতে হবে।",
    "চারটি দাগের জন্য আটবার রঙ বদলাতে হয়। জোড়াগুলো পেছনে মোটা লাগে কি না, প্রথম দাগেই দেখুন।",
    UNSURE.ten, UNSURE.sums,
  ],
  steps: [
    { title: "তলার মাঝখান", fields: [], frame: 1 },
    { title: "গোল তলা, ১৬ পাক", fields: [], frame: 2 },
    { title: "দেয়াল বাইরে ছড়াচ্ছে", fields: [], frame: 3 },
    { title: "প্রথম মাস্টার্ড দাগ", fields: [], frame: 4 },
    { title: "গোল পেটের দেয়াল, ৩২ সারি", fields: [], frame: 5 },
    { title: "চাকতি, লম্বা কর্ডসহ", fields: [], frame: 6 },
    { title: "চাকতি সামনে বসানো", fields: [], frame: 7 },
    { title: "শেষ কর্ড মুখ ঘুরে এসেছে", fields: [], frame: 8 },
  ],
};
export const swirlAdjust = adjustOf(16, ROWS);
