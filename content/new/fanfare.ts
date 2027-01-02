import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { archHigh, archMeters, archPlan, archSvg, archWide, handCm, handPart, handSvg, only, r1, UNSURE, type Arch, type Hand } from "./cot";
import { dash, HEX } from "./draw";
import { view } from "./round";
import { edgeLine, flatPlan, halfArch, quarterAt, red, splitAt, topOf, type Shell } from "./shell";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, leaningWall, threadOf, wallPart, wallTable } from "./spec";

/** Fanfare V-Panel Tote: two striped arch panels, each bent round one end of the bag, crossing in the middle of the front and back. */
export const fanfareBase = base(22, [["coffee", 14]]), BAND = 10;
export const band = leaningWall(fanfareBase, [["coffee", BAND]], 0);
export const PANEL: Arch = { leg: 5, segs: [{ cord: "coffee", from: 1, to: 9 }, { cord: "white", from: 10, to: 20 }, { cord: "caramel", from: 21, to: 29 }, { cord: "white", from: 30, to: 41 }, { cord: "tan", from: 42, to: 51 }, { cord: "coffee", from: 52, to: 62 }] };
/** The panels stand inside the band, so their way round is a little shorter than the floor. */
export const shell: Shell = { straight: 22, turns: 12, rows: 74, lean: () => 2 };
export const HAND: Hand = { span: 15, depth: 9.6, above: 23, rows: 5, cord: "coffee" };
export const ARCH = { wide: archWide(PANEL), high: archHigh(PANEL) }, TOP = topOf(shell), FOOT = shell.rows * 0.4 - HAND.depth;
const half = (y: number) => halfArch(PANEL, y);
/** Height of the V in the middle of the front, and how far a panel goes past the middle at the floor. */
export const SPLIT = splitAt(shell, half, half), PAST = half(0) - quarterAt(shell, 0);
const cord = cordTable([["তলা", amounts.base(fanfareBase)], ["দেয়াল (নিচের ঘের)", amounts.wall(band)], ["ডোরা প্যানেল, ২টি", archMeters(PANEL, 2)], ["দুই হ্যান্ডেল", only({ coffee: (2 * handCm(HAND)) / 100 })], ["ফিনিশিং ও জোড়া", only({ coffee: 1, white: 0.4, caramel: 0.2, tan: 0.2 })]]);
const H = TOP.height + 0.4 + HAND.above, X = Math.max(TOP.length, 33.2) / 2 + 1.4, D = Math.max(TOP.width, 11.2) / 2 + 1.6, up = (x: number) => r1([-x, -H - 1.4, 2 * x, H + 1.8]);
export const regions = { front: up(X), back: up(X), side: up(D), top: r1([-X, -D, 2 * X, 2 * D]), bottom: r1([-X, -D, 2 * X, 2 * D]) };
const Q = quarterAt(shell, 12), at = (x: number, s: string) => `<g transform="translate(${x.toFixed(2)} 0)">${s}</g>`;
const bandSvg = `<rect x="${-Q}" y="-4" width="${2 * Q}" height="4" fill="${HEX.coffee}" stroke="#12303f" stroke-width="0.12"/>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<path d="M${-Q} ${-0.4 * i}H${Q}" stroke="#fff" stroke-opacity="0.35" stroke-width="0.06"/>`).join("")}`;
/** The front rolled out flat, from the middle of one side to the middle of the other. */
export const wrap = (stage: 0 | 1 | 2 | 3): Drawing => flatPlan(["বাঁ প্যানেল আগে, মাথা মাঝখান পেরিয়ে যায়", "ডান প্যানেল তার ওপরে", "লাল দাগ: সামনের কিনারার জোড়া", "নিচের ঘের প্যানেলের বাইরে"][stage], Q, ARCH.high + 0.4, at(-Q, archSvg(PANEL)) + (stage ? at(Q, archSvg(PANEL)) : "") + (stage === 2 ? red(edgeLine(PANEL, SPLIT, Q, -1), 0.4) : "") + (stage === 3 ? bandSvg + `<path d="M${-Q + 0.3} -3.7H${Q - 0.3}M${-Q + 0.3} -0.5H${Q - 0.3}" stroke="#ffb3a8" stroke-width="0.3" stroke-dasharray="0.9 0.5"/>` : "") + (stage === 0 ? dash(`M0 0V${-ARCH.high}`, 0.24) : ""), stage === 0 ? [{ t: `মাঝখান পেরিয়ে ${cm(PAST)}`, h: [0, half(0) - Q, 2.8], from: 0 }] : stage === 2 ? [{ t: `V পর্যন্ত ${cm(SPLIT)}`, v: [-SPLIT, 0, Q + 2], from: 0 }] : stage === 3 ? [{ t: cm(4), v: [-4, 0, Q + 2], from: Q }] : [{ t: `পাশ থেকে পাশ ${cm(2 * Q)}`, h: [-Q, Q, 2.8], from: 0 }], `fan${stage}`);
/** Inside of the front with the handle. */
export const handleOn = (stage: 0 | 1): Drawing => {
  const rim = -(FOOT + HAND.depth), a = HAND.span / 2, free = FOOT + 6, t = wrap(1), box = (x: number) => `M${x - 0.8} ${-FOOT - 0.3}V${-free}H${x + 0.8}V${-FOOT - 0.3}ZL${x + 0.8} ${-free}M${x - 0.8} ${-free}L${x + 0.8} ${-FOOT - 0.3}`;
  return { ...flatPlan(stage ? "ভেতর থেকে: দুই পায়ে ঘর ও ক্রস" : "ভেতর থেকে: দুই পায়ের দাগ", Q, -rim + HAND.above + 1, t.inner.replaceAll("fan1", `fan1h${stage}`).replace(/<g class="hb-[\s\S]*$/, "") + (stage ? `<g transform="translate(0 ${rim})">${handSvg(HAND)}</g><path d="${box(-a)}${box(a)}" fill="none" stroke="#ffb3a8" stroke-width="0.26"/>` : `<path d="M${-a - 2} ${-FOOT}H${-a + 2}M${a - 2} ${-FOOT}H${a + 2}M${-a} ${-FOOT}V${-free}M${a} ${-FOOT}V${-free}" stroke="#a02c2c" stroke-width="0.34"/>`), [{ t: cm(HAND.span), h: [-a, a, 3], from: -FOOT }, { t: cm(FOOT), v: [-FOOT, 0, Q + 2], from: a }], `fanh${stage}`) };
};
export const fanfare: HandbookProduct = {
  views: [
    view("fanfare", "front", "সামনে থেকে", regions.front, [{ t: `তলা ${cm(33.2)}`, h: [-16.6, 16.6, 4], from: 0 }, { t: `V ${cm(SPLIT)}`, v: [-SPLIT, 0, -X - 2.4], from: 0 }, { t: cm(ARCH.high), v: [-ARCH.high, 0, X + 3], from: TOP.length / 2 }]),
    view("fanfare", "back", "পেছনে থেকে", regions.back, [{ t: `মোট প্রায় ${cm(H)}`, v: [-H, 0, X + 3], from: 2 }]),
    view("fanfare", "side", "পাশে থেকে", regions.side, [{ t: `তলা ${cm(11.2)}`, h: [-5.6, 5.6, 4], from: 0 }]),
    view("fanfare", "top", "উপরে থেকে", regions.top, [{ t: cm(TOP.length), h: [-TOP.length / 2, TOP.length / 2, D + 3.4], from: 0 }]),
    view("fanfare", "bottom", "নিচে থেকে", regions.bottom, [{ t: cm(33.2), h: [-16.6, 16.6, D + 3.4], from: 0 }]),
  ],
  parts: [basePart(fanfareBase, "তলা: ১৪ পাক"), wallPart(fanfareBase, band, "নিচের ঘের: ১০ সারি"), archPlan(PANEL, "ডোরা প্যানেল: ৬২টি U"), handPart(HAND, "হ্যান্ডেল: ৫ সারি"), wrap(3)],
  rowTables: [baseTable(fanfareBase), wallTable(band, "দেয়াল (নিচের ঘের)")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(0.5, true),
  unsure: [UNSURE.first, "ছবিতে শুধু সামনেটা দেখা যায়। প্রতিটি প্যানেল পাশ ঘুরে পেছনে যায়, এটি ডোরার বাঁক দেখে আমাদের ধারণা। আগে কাগজে মিলিয়ে নিন।", "সামনে ও পেছনের মাঝখানে দুই স্তর, ঘেরের কাছে তিন স্তর। সেখানে মেশিনের ফুট নামবে কি না জানা নেই, দরকার হলে হাতে সেলাই।", "প্যানেল পাশে গোল হয়ে ঘোরে। বেশি শক্ত সেলাই হলে বাঁকানো কঠিন হবে।", UNSURE.ten, UNSURE.load, UNSURE.sums],
  steps: ["ওভাল তলার শুরু", "তলা ও নিচের ঘের", "ডোরা প্যানেলের শুরু", "পুরো ডোরা প্যানেল", "লম্বা হ্যান্ডেল, সমতল", "বাঁ প্যানেল পাশ ঘুরিয়ে বসানো", "ডান প্যানেল তার ওপরে", "শেষ করা ব্যাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const fanfareAdjust = adjustOf(14, BAND);
export const fanfareArt: Drawing = (() => { const w = wrap(3); return { ...w, caption: "মূল ছবির রঙ", inner: w.inner.replaceAll("fan3", "fanArt") }; })();
