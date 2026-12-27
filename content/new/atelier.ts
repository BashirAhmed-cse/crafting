import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing } from "../types";
import { cordLine, HEX, zig } from "./draw";
import { adjustOf, amounts, base, basePart, baseTable, basketRegions, commonChecks, cordTable, drawing, leaningWall, pic, threadOf, topSize, wallPart, wallTable, type Region } from "./spec";

/**
 * Atelier Strap Tote: an oval base, one tall wall that leans out, and two flat straps.
 * Each strap runs up the wall, over as a handle and down the wall again.
 */
export const LEAN = 8;
export const toteBase = base(13.6, [["ivory", 18]]);
export const toteWall = leaningWall(toteBase, [["ivory", 72]], LEAN);
export const top = topSize(toteBase, toteWall);
export const STRAP = 100; // length of a strap
export const STRAP_ROWS = 6;
export const WIDE = STRAP_ROWS * 0.4;
export const SIDE = 5.4; // from the middle of the front to the middle of a strap
export const ON_WALL = 28.4; // from row 2 to the rim, along the wall
/** Free leg between the rim and the round top of the handle. */
export const LEG = (STRAP - 2 * ON_WALL - Math.PI * SIDE) / 2;
export const ABOVE = LEG + SIDE;
/** Where the three rounds of sewing end, measured up the wall from the bottom of the strap. */
export const STAGES = [3, 15, ON_WALL] as const;
export const STAGE_ROWS = [10, 40, 72] as const;

const UP = toteWall.rise!;
const f = (v: number) => v.toFixed(2);
/** The bag from the front. `rows` of wall are up, `sewn` cm of the straps are sewn; the rest is not drawn unless `handle`. */
export function front(o: { rows?: number; sewn?: number; from?: number; handle?: boolean; strap?: Cord; body?: Cord; mark?: boolean; o?: number } = {}) {
  const { rows = 72, sewn = 0, from = 0, handle = false, strap = "mustard", body = "ivory", mark = false } = o;
  const half = (n: number) => (toteWall.bottomW + ((toteWall.topW - toteWall.bottomW) * n) / 72) / 2;
  let s = `<g opacity="${o.o ?? 1}">`;
  for (let n = 1; n <= rows; n++) s += `<path d="M${f(-half(n - 1))} ${f(-(n - 1) * UP)}L${f(-half(n))} ${f(-n * UP)}H${f(half(n))}L${f(half(n - 1))} ${f(-(n - 1) * UP)}Z" fill="${HEX[body]}" stroke="#12303f" stroke-opacity="0.35" stroke-width="0.05"/>`;
  s += "</g>";
  if (mark) for (const x of [-SIDE, 0, SIDE]) s += `<path d="M${x} ${f(-0.4)}V${f(-rows * UP)}" stroke="#12303f" stroke-width="0.16" stroke-dasharray="0.6 0.5"/>`;
  if (!sewn && !handle) return s;
  const y0 = -0.4;
  const y1 = handle ? -72 * UP : y0 - sewn * (UP / 0.4);
  const legs = handle ? y1 - LEG : y1;
  for (let i = 0; i < STRAP_ROWS; i++) {
    const u = (i - 2.5) * 0.4;
    if (handle) s += cordLine(`M${f(-SIDE + u)} ${f(y0)}V${f(legs)}A${f(SIDE - u)} ${f(SIDE - u)} 0 0 1 ${f(SIDE - u)} ${f(legs)}V${f(y0)}`, strap);
    else for (const x of [-SIDE, SIDE]) s += cordLine(`M${f(x + u)} ${f(y0)}V${f(y1)}`, strap);
  }
  if (sewn) for (const x of [-SIDE, SIDE]) s += seams(x, from, sewn);
  return s;
}
/** Seams of a strap on the wall between two heights, measured along the wall. */
export function seams(x: number, from: number, to: number) {
  const y = (v: number) => -0.4 - v * (UP / 0.4);
  const e = 0.8;
  let s = zig([[x - e, y(from) - 0.2], [x - e, y(to) + 0.1]], 0.2, 0.36) + zig([[x + e, y(from) - 0.2], [x + e, y(to) + 0.1]], 0.2, 0.36);
  if (!from) s += zig([[x - e, y(0.4)], [x + e, y(0.4)]], 0.2, 0.36);
  if (to >= ON_WALL) s += zig([[x - e, y(to - 0.4)], [x + e, y(to - 0.4)]], 0.2, 0.36) + zig([[x - e, y(to - 3)], [x + e, y(to - 3)]], 0.2, 0.36) + zig([[x - e, y(to - 3)], [x + e, y(to - 0.4)]], 0.16, 0.36) + zig([[x + e, y(to - 3)], [x - e, y(to - 0.4)]], 0.16, 0.36);
  return s;
}
export const FRONT: Region = [-top.length / 2, -top.height - ABOVE - 1.2, top.length, top.height + ABOVE + 1.2];

/** The strap lying flat; only its two ends are drawn, with a break between them. */
export function strapSvg(rows = STRAP_ROWS, c: Cord = "mustard") {
  let s = "";
  for (let n = 1; n <= rows; n++) {
    const y = -0.4 * (n - 0.5);
    const right = n % 2 === 1;
    s += cordLine(`M-9.8 ${f(y)}H-0.9M0.9 ${f(y)}H9.8`, c);
    if (n < rows) s += cordLine(`M${right ? 9.8 : -9.8} ${f(y)}A0.2 0.2 0 0 ${right ? 0 : 1} ${right ? 9.8 : -9.8} ${f(y - 0.4)}`, c);
  }
  return s + `<path d="M-0.7 0.5L-0.2 ${f(-0.4 * rows - 0.5)}M0.2 0.5L0.7 ${f(-0.4 * rows - 0.5)}" stroke="#12303f" stroke-width="0.14"/>`;
}
export const strapPart = (): Drawing =>
  drawing("স্ট্র্যাপ, সমতল অবস্থায়: ৬ সারি, ২টি", [-10, -WIDE, 20, WIDE], strapSvg(), [
    { t: "১০০ সেমি", h: [-10, 10, 2], from: 0 },
    { t: "২.৪", v: [-WIDE, 0, 11.6], from: 10 },
  ]);
const bn1 = (v: number) => (Math.round(v * 10) / 10).toString().replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);
export const places = (): Drawing =>
  drawing("স্ট্র্যাপের জায়গা, সামনে থেকে", FRONT, front({ handle: true }) + seams(-SIDE, 0, ON_WALL) + seams(SIDE, 0, ON_WALL), [
    { t: `${bn1(2 * SIDE)} সেমি`, h: [-SIDE, SIDE, 3], from: 0 },
    { t: bn1(ABOVE), v: [-top.height - ABOVE, -top.height, top.length / 2 + 2.6], from: SIDE },
    { t: bn1(top.height), v: [-top.height, 0, top.length / 2 + 2.6], from: top.length / 2 },
  ]);

const strapCords = (c: Cord) => { const a: Record<Cord, number> = { ivory: 0, mustard: 0, sky: 0 }; a[c] = (2 * STRAP_ROWS * STRAP) / 100; return a; };
export const cordsFor = (body: Cord, strap: Cord) => {
  const left: Record<Cord, number> = { ivory: 0, mustard: 0, sky: 0 };
  left[body] += 0.3;
  left[strap] += 0.2;
  return cordTable([
    ["তলা", amounts.base({ ...toteBase, segs: [{ cord: body, from: 1, to: 18 }] })],
    ["বডি (দেয়াল)", amounts.wall({ ...toteWall, segs: [{ cord: body, from: 1, to: 72 }] })],
    ["দুটি স্ট্র্যাপ", strapCords(strap)],
    ["ফিনিশিং ও জোড়া", left],
  ]);
};
const cord = cordsFor("ivory", "mustard");
const flat = basketRegions(toteBase, toteWall);
const tall = (x: number): Region => [-x / 2 - 0.5, -top.height - ABOVE - 1.6, x + 1, top.height + ABOVE + 1.9].map((v) => Math.round(v * 10) / 10) as Region;
export const regions = { front: tall(top.length), back: tall(top.length), side: tall(top.width + 1), top: [flat.top[0], flat.top[1] - 0.5, flat.top[2], flat.top[3] + 1] as Region, bottom: [flat.bottom[0], flat.bottom[1] - 0.5, flat.bottom[2], flat.bottom[3] + 1] as Region };
const H = top.height;
export const atelier: HandbookProduct = {
  views: [
    drawing("সামনে থেকে", regions.front, pic("atelier", "front", regions.front), [
      { t: "২৮ সেমি", h: [-14, 14, 3.4], from: 0 },
      { t: `${bn1(top.length)} সেমি`, h: [-top.length / 2, top.length / 2, 7.8], from: -H },
      { t: `${bn1(H)} সেমি`, v: [-H, 0, top.length / 2 + 3], from: top.length / 2 },
      { t: `${bn1(ABOVE)} সেমি`, v: [-H - ABOVE, -H, top.length / 2 + 3], from: SIDE },
    ]),
    drawing("পেছনে থেকে", regions.back, pic("atelier", "back", regions.back), []),
    drawing("পাশে থেকে", regions.side, pic("atelier", "side", regions.side), [
      { t: "১৪.৪", h: [-7.2, 7.2, 3.4], from: 0 },
      { t: `${bn1(top.width)} সেমি`, h: [-top.width / 2, top.width / 2, 7.8], from: -H },
    ]),
    drawing("উপরে থেকে", regions.top, pic("atelier", "top", regions.top), [{ t: `${bn1(top.length)} সেমি`, h: [-top.length / 2, top.length / 2, top.width / 2 + 3.6], from: 0 }]),
    drawing("নিচে থেকে", regions.bottom, pic("atelier", "bottom", regions.bottom), [{ t: "২৮ সেমি", h: [-14, 14, top.width / 2 + 3.6], from: 0 }]),
  ],
  parts: [basePart(toteBase, "তলা: ১৮ পাক"), wallPart(toteBase, toteWall, "দেয়াল: ৭২ সারি, এর মধ্যে নতুন ৭১ সারি"), strapPart(), places()],
  rowTables: [baseTable(toteBase), wallTable(toteWall)],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.7, true),
  unsure: [
    "এই ব্যাগ এখনো একবারও বানানো হয়নি। ছবিতে মাপ লেখা ছিল না, সব মাপ আমাদের প্রস্তাব।",
    "স্ট্র্যাপ তিন দফায় সেলাই করার পদ্ধতি আমাদের প্রস্তাব, পরীক্ষা করা নয়। আগে ছোট নমুনায় দেখুন।",
    "স্ট্র্যাপ ও দেয়াল মিলে দুই স্তর কর্ড, প্রায় ৮ মিমি মোটা। আপনার মেশিনে সেলাই ঠিক পড়ে কি না, নমুনায় দেখতে হবে।",
    "কত ওজন নেওয়া যাবে তা জানা নেই। পরীক্ষার আগে বিক্রি বা ভারী জিনিসের জন্য ব্যবহার করবেন না।",
    "৭২ সারির উঁচু দেয়াল। ওপরের দিকে কাজ ভারী হয়, মাপ বারবার মিলাতে হবে।",
    "সময়, কর্ড ও সুতা হিসাব করে বের করা, মেপে নয়।",
  ],
  steps: [
    { title: "সোজা কর্ড ঘুরিয়ে পাশে লাগানো", fields: [], frame: 1 },
    { title: "ওভাল তলা, ১৮ পাক", fields: [], frame: 2 },
    { title: "সমতল স্ট্র্যাপ", fields: [], frame: 3 },
    { title: "তলা থেকে দেয়াল ওঠা শুরু", fields: [], frame: 4 },
    { title: "প্রথম দফা: স্ট্র্যাপের গোড়া", fields: [], frame: 5 },
    { title: "দ্বিতীয় দফা: দেয়ালের মাঝ পর্যন্ত", fields: [], frame: 6 },
    { title: "তৃতীয় দফা: মুখের কাছে ক্রস সেলাই", fields: [], frame: 7 },
    { title: "শেষ করা ব্যাগ", fields: [], frame: 8 },
  ],
};
export const atelierAdjust = adjustOf(18, 72);
