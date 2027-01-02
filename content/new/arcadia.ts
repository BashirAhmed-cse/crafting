import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { archHigh, archMeters, archPlan, archSvg, archWide, handCm, handPart, handSvg, only, r1, times, UNSURE, type Arch, type Hand } from "./cot";
import { dash, HEX } from "./draw";
import { edgeLine, flatPlan, halfArch, halfOval, quarterAt, red, splitAt, topOf, type Shell } from "./shell";
import { view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, rings, threadOf, wallPart, wallTable } from "./spec";

/** Arcadia Arch Tote: two big arch panels and two standing oval side panels round an oval floor with a low inner wall. */
export const arcadiaBase = base(24, [["white", 12]]), BAND = 10;
export const band = leaningWall(arcadiaBase, [["white", BAND]], 14);
export const PANEL: Arch = { leg: 16, segs: [{ cord: "white", from: 1, to: 20 }, { cord: "caramel", from: 21, to: 23 }, { cord: "white", from: 24, to: 42 }] };
export const side = base(10, [["white", 19], ["caramel", 22], ["white", 30]]), SIDE = { high: 34, wide: 24 };
export const shell: Shell = { straight: 24, turns: 12, rows: 85, lean: (n) => (n <= 40 ? 14 : 4) };
export const HAND: Hand = { span: 23, depth: 13, above: 11.6, rows: 5, cord: "white" };
/** The handle feet end this far above the floor. */
export const FOOT = shell.rows * 0.4 - HAND.depth;
export const TOP = topOf(shell), ARCH = { wide: archWide(PANEL), high: archHigh(PANEL) };
/** The neighbouring panels are sewn together up to here. */
export const SPLIT = splitAt(shell, (y) => halfArch(PANEL, y), (y) => halfOval(10, 30, y));
export const LAP = halfArch(PANEL, 15) + halfOval(10, 30, 15) - quarterAt(shell, 15);
const cord = cordTable([["তলা", amounts.base(arcadiaBase)], ["দেয়াল (ভেতরের নিচু ঘের)", amounts.wall(band)], ["সামনে ও পেছনের ধনুক প্যানেল, ২টি", archMeters(PANEL, 2)], ["পাশের ওভাল প্যানেল, ২টি", times(amounts.base(side), 2)], ["দুই হ্যান্ডেল", only({ white: (2 * handCm(HAND)) / 100 })], ["ফিনিশিং ও জোড়া", only({ white: 1.5, caramel: 0.3 })]]);
const H = Math.max(TOP.height + HAND.above, ARCH.high), X = TOP.length / 2 + 1.4, D = TOP.width / 2 + 1.6;
export const regions = { front: r1([-X, -H - 1.4, 2 * X, H + 1.8]), back: r1([-X, -H - 1.4, 2 * X, H + 1.8]), side: r1([-D, -H - 1.4, 2 * D, H + 1.8]), top: r1([-X, -D, 2 * X, 2 * D]), bottom: r1([-X, -D, 2 * X, 2 * D]) };
const standing = (x: number) => `<g transform="translate(${x.toFixed(2)} ${-SIDE.high / 2}) rotate(90)">${rings(side)}</g>`;
const Q = quarterAt(shell, 15), HALF = Q + 12.4;
/** The front and both sides rolled out flat. */
export const wrap = (stage: 0 | 1 | 2 | 3): Drawing => flatPlan(["ঘেরের গায়ে মাঝখানের দাগ", "দুই পাশের ওভাল আগে", "সামনের প্যানেল পাশের ওভালের ওপরে", "লাল দাগ: কিনারার জোড়া"][stage], HALF, 34.6, `<rect x="${-HALF}" y="-4" width="${2 * HALF}" height="4" fill="${HEX.white}" stroke="#12303f" stroke-width="0.12"/>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<path d="M${-HALF} ${-0.4 * i}H${HALF}" stroke="#12303f" stroke-opacity="0.3" stroke-width="0.05"/>`).join("")}` + (stage ? standing(-Q) + standing(Q) : "") + (stage > 1 ? archSvg(PANEL) : "") + (stage === 3 ? red(edgeLine(PANEL, SPLIT, 0, 1)) + red(edgeLine(PANEL, SPLIT, 0, -1)) : "") + (stage === 0 ? dash(`M0 0V-8M${-Q} 0V-8M${Q} 0V-8`, 0.2) : "") + (stage === 1 ? red(`M${-Q - 8} -3.4H${-Q + 8}M${-Q - 7} -1.6H${-Q + 7}M${Q - 8} -3.4H${Q + 8}M${Q - 7} -1.6H${Q + 7}`) : "") + (stage === 2 ? red("M-16.4 -3.4H16.4M-16.4 -0.9H16.4") : ""), stage === 0 ? [{ t: `সামনে থেকে পাশ ${cm(quarterAt(shell, 0))}`, h: [0, Q, 2.6], from: 0 }] : stage === 1 ? [{ t: cm(SIDE.high), v: [-SIDE.high, 0, HALF + 2], from: Q }] : stage === 3 ? [{ t: `জোড়া ${cm(SPLIT)} পর্যন্ত`, v: [-SPLIT, 0, HALF + 2], from: 12 }] : [{ t: cm(ARCH.wide), h: [-ARCH.wide / 2, ARCH.wide / 2, 2.6], from: 0 }], `arc${stage}`);
/** Inner face of a flat arch panel with the handle on it. */
export const handleOn = (stage: 0 | 1 | 2): Drawing => {
  const rim = -(FOOT + HAND.depth), top = rim - HAND.above - 1.2, a = HAND.span / 2, free = 26, box = (x: number) => `M${x - 0.8} ${-FOOT - 0.3}V${-free}H${x + 0.8}V${-FOOT - 0.3}ZL${x + 0.8} ${-free}M${x - 0.8} ${-free}L${x + 0.8} ${-FOOT - 0.3}`;
  return drawing(["ভেতরের পিঠে দুই পায়ের দাগ", "হ্যান্ডেলের দুই পা ভেতরের পিঠে", "প্রতি পায়ে ঘর ও ক্রস সেলাই"][stage], [-17, top, 34, -top + 0.3], archSvg(PANEL) + (stage ? `<g transform="translate(0 ${rim})">${handSvg(HAND)}</g>` : dash(`M${-a} ${-FOOT}V${-free - 2}M${a} ${-FOOT}V${-free - 2}M${-a - 2} ${-FOOT}H${-a + 2}M${a - 2} ${-FOOT}H${a + 2}M0 0V-33`, 0.24)) + (stage === 2 ? `<path d="${box(-a)}${box(a)}" fill="none" stroke="#a02c2c" stroke-width="0.26"/>` : ""), [{ t: cm(HAND.span), h: [-a, a, 3.4], from: -FOOT }, { t: cm(FOOT), v: [-FOOT, 0, 19.4], from: a }]);
};
export const arcadia: HandbookProduct = {
  views: [
    view("arcadia", "front", "সামনে থেকে", regions.front, [{ t: `তলা ${cm(33.6)}`, h: [-16.8, 16.8, 4], from: 0 }, { t: `মুখ প্রায় ${cm(TOP.length)}`, h: [-TOP.length / 2, TOP.length / 2, -H - 5], from: -TOP.height }, { t: cm(ARCH.high), v: [-ARCH.high, 0, X + 3], from: 2 }]),
    view("arcadia", "back", "পেছনে থেকে", regions.back, [{ t: `মোট প্রায় ${cm(H)}`, v: [-H, 0, X + 3], from: 2 }]),
    view("arcadia", "side", "পাশে থেকে", regions.side, [{ t: `তলা ${cm(9.6)}`, h: [-4.8, 4.8, 4], from: 0 }]),
    view("arcadia", "top", "উপরে থেকে", regions.top, [{ t: cm(TOP.length), h: [-TOP.length / 2, TOP.length / 2, D + 3.4], from: 0 }, { t: cm(TOP.width), v: [-TOP.width / 2, TOP.width / 2, X + 2.6], from: 0 }]),
    view("arcadia", "bottom", "নিচে থেকে", regions.bottom, [{ t: cm(33.6), h: [-16.8, 16.8, D + 3.4], from: 0 }]),
  ],
  parts: [basePart(arcadiaBase, "তলা: ১২ পাক"), wallPart(arcadiaBase, band, "ভেতরের নিচু ঘের: ১০ সারি"), archPlan(PANEL, "ধনুক প্যানেল: ৪২টি U"), basePart(side, "পাশের ওভাল প্যানেল: ৩০ পাক"), handPart(HAND, "হ্যান্ডেল: ৫ সারি"), wrap(3)],
  rowTables: [baseTable(arcadiaBase), wallTable(band, "দেয়াল (ভেতরের নিচু ঘের)"), baseTable(side, "পাশের ওভালের প্রতি পাক")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(0.5, true),
  unsure: [UNSURE.first, "ছবিতে টুকরাগুলো ভেতরে কীভাবে জোড়া, দেখা যায় না। ভেতরের নিচু ঘের আর একটির ওপর আরেকটি কিনারা আমাদের প্রস্তাব, আগে কাগজে মিলিয়ে নিন।", "ছবির ক্যারামেল দাগ বিনুনির মতো। এখানে পাশাপাশি তিন সারি ক্যারামেল কর্ড, চওড়া একই রকম কিন্তু বিনুনি নয়।", "পাশের জোড়ায় দুই স্তর, ঘেরের কাছে তিন স্তর। মেশিনের ফুটে না ঢুকলে সেখানে হাতে সেলাই করতে হবে।", "সাদা কর্ড সহজে ময়লা হয়। হাত ও টেবিল পরিষ্কার রাখুন।", UNSURE.ten, UNSURE.load, UNSURE.sums],
  steps: ["ওভাল তলার শুরু", "তলা ও ভেতরের নিচু ঘের", "ধনুক প্যানেল, সমতল", "পাশের ওভাল প্যানেল", "হ্যান্ডেল, সমতল অবস্থায়", "প্যানেলের ভেতর পিঠে হ্যান্ডেল", "দুই পাশের ওভাল ঘেরে বসানো", "সামনের প্যানেল বসানো", "শেষ করা ব্যাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const arcadiaAdjust = adjustOf(12, BAND);
export const arcadiaArt: Drawing = { ...wrap(2), caption: "মূল ছবির রঙ", inner: wrap(2).inner.replace(/<path d="M-16\.4[^>]*>/, "").replaceAll("arc2", "arcArt") };
