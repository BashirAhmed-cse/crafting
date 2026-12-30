import { bn, cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing } from "../types";
import { cordLine, dash, HEX, num, pointer, text, type Pt } from "./draw";
import { lenOf, near } from "./free";
import { JUTE_UNSURE, juteThread, only } from "./jute-data";
import { hole, nest, PAPER, roundRect, ticks } from "./paths";
import { stripPlanOf } from "./free";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, rings, type Region } from "./spec";

/** Meadow Square Tray: a round sage coil inside a rounded-square sage frame with an ivory edge. Flat, as the photo shows. */
export const CENTRE = base(0, [["sage", 18]]);
export const HALF = 7.2;
export const CORNER = 3;
export const SAGE = 13;
export const CREAM = 4;
export const ROWS = SAGE + CREAM;
export const EDGE = HALF + 0.4 * ROWS;
export const colour = (n: number): Cord => (n <= SAGE ? "sage" : "cream");
/** Outer edge of frame row n. */
export const ring = (n: number): Pt[] => roundRect(HALF + 0.4 * n, HALF + 0.4 * n, CORNER + 0.4 * n);
export const rowCm = (n: number) => lenOf(roundRect(HALF + 0.4 * n - 0.2, HALF + 0.4 * n - 0.2, CORNER + 0.4 * n - 0.2));
export const sideAt = (n: number) => 2 * (HALF + 0.4 * n);
const frameCm = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => rowCm(a + i)).reduce((x, y) => x + y, 0);
export const metresOf = (a: number, b: number) => frameCm(a, b) / 100;
export const TAB = { len: 9, rows: 5, seat: 2.5 };
const cord = cordTable([
  ["মাঝের গোল", amounts.base(CENTRE)],
  ["চারকোনা ফ্রেম", only({ sage: metresOf(1, SAGE), cream: metresOf(SAGE + 1, ROWS) })],
  ["ঝোলানোর ফিতা", only({ brown: (TAB.len * TAB.rows + 4) / 100 })],
  ["ফিনিশিং ও জোড়া", only({ sage: 0.4, cream: 0.2, brown: 0.1 })],
]);
export const G: Region = [-EDGE - 0.5, -EDGE - 1.3, 2 * EDGE + 1, 2 * EDGE + 1.8];
export const meadowRegion = G;
export const frame = (to = ROWS) => nest(Array.from({ length: to }, (_, i) => ({ p: ring(i + 1), c: colour(i + 1) }))) + hole(roundRect(HALF, HALF, CORNER));
export const TOUCH: { p: Pt; u: Pt }[] = [[0, HALF, 0, 1], [HALF, 0, 1, 0], [0, -HALF, 0, 1], [-HALF, 0, 1, 0]].map(([x, y, a, b]) => ({ p: [x, y] as Pt, u: [b, a] as Pt }));
export const tab = `<g transform="translate(0 ${-EDGE - 0.6})"><rect x="-1" y="0" width="2" height="3.6" rx="0.3" fill="${HEX.brown}" stroke="#12303f" stroke-width="0.1"/>${[-0.6, -0.2, 0.2, 0.6].map((x) => `<path d="M${x} 0.1V3.5" stroke="#12303f" stroke-opacity="0.5" stroke-width="0.06"/>`).join("")}<path d="M-0.6 2.2L0.6 3.2M0.6 2.2L-0.6 3.2" stroke="#12303f" stroke-width="0.18"/></g>`;
export const whole = (caption: string, s: string, dims: Parameters<typeof drawing>[3] = []): Drawing => drawing(caption, G, s, dims);
export const all = () => frame() + rings(CENTRE) + tab;
export const card: Drawing = drawing("শক্ত কাগজের ছাঁচ: কোণা গোল", [-HALF - 1, -HALF - 1, 2 * HALF + 2, 2 * HALF + 2], PAPER(roundRect(HALF, HALF, CORNER), 0.16, "#efe7d6") + dash(`M${-HALF} 0H${HALF}M0 ${-HALF}V${HALF}`, 0.1) + dash(`M${-HALF} ${-HALF + CORNER}H${-HALF + CORNER}V${-HALF}`, 0.08) + text(-HALF + 5.2, -HALF + 4.6, "কোণার গোল ৩ সেমি", 0.85) + pointer(`M${-HALF + 3.4} ${-HALF + 3.8}L${-HALF + 1.4} ${-HALF + 1.4}`) + [[0, -5.6], [5.6, 0], [0, 5.9], [-5.6, 0]].map(([x, y], i) => num(x, y, i + 1, 1.1)).join(""), [{ t: cm(2 * HALF), h: [-HALF, HALF, HALF + 1.6], from: 0 }, { t: cm(2 * HALF), v: [-HALF, HALF, HALF + 1.4], from: 0 }]);
export const firstRow: Drawing = whole("ছাঁচের চারপাশে প্রথম দুই সারি", PAPER(roundRect(HALF, HALF, CORNER), 0.12, "#efe7d6") + [2, 1].map((n) => { const q = HALF + 0.4 * n - 0.2; return cordLine("M" + roundRect(q, q, CORNER + 0.4 * n - 0.2).map(([x, y]) => `${x.toFixed(2)} ${(-y).toFixed(2)}`).join("L") + "Z", "sage"); }).join("") + text(0, 0.6, "ছাঁচ", 2.2));
export const upTo = (n: number, caption: string) => whole(caption, frame(n), [{ t: cm(sideAt(n)), h: [-sideAt(n) / 2, sideAt(n) / 2, EDGE + 2.6], from: 0 }]);
const Z: Region = [-1, -EDGE - 0.4, EDGE + 1.6, EDGE + 1.4];
export const corner = (n: number): Drawing => near("কোণা: বাইরের সারি একটু বড় বাঁকে ঘোরে", Z, frame(n), "", []);
export const touchPlan: Drawing = whole("গোলটি চার জায়গায় ফ্রেম ছোঁয়, চার কোণা খোলা", frame() + rings(CENTRE) + ticks(TOUCH, 0.9, 0.35) + [[0, -4.8], [4.8, 0], [0, 5.2], [-4.8, 0]].map(([x, y], i) => num(x, y, i + 1, 1.8)).join(""));
export const tabFold: Drawing = drawing("ফিতা কিনারার ওপর দিয়ে ভাঁজ: সামনে ও পেছনে সমান", [-4, -4, 8, 9], `<g>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="0" cy="${0.4 + i * 0.8}" r="0.4" fill="${HEX[i < 4 ? "cream" : "sage"]}" stroke="#12303f" stroke-width="0.09"/>`).join("")}</g>` + cordLine("M-0.75 3.4V-0.2A0.75 0.75 0 0 1 0.75 -0.2V3.4", "brown", 1, 0.45) + ticks([{ p: [0, -2.9], u: [0, 1] }], 1.2, 0.16) + text(-2.6, 1.6, "পেছন", 0.7) + text(2.3, 1.6, "সামনে", 0.7), [{ t: cm(TAB.len / 2 - 0.6), v: [-0.6, 3.4, 4], from: 0.9 }]);
export const tabPlan = stripPlanOf(TAB.len, TAB.rows, "brown", "ঝোলানোর ফিতা, সোজা অবস্থায়");
export const meadow: HandbookProduct = {
  views: [
    whole("সামনে থেকে (আঁকা)", all(), [{ t: cm(2 * EDGE), h: [-EDGE, EDGE, EDGE + 2.6], from: 0 }, { t: cm(2 * EDGE), v: [-EDGE, EDGE, EDGE + 2.2], from: 0 }]),
    drawing("পাশে থেকে (আঁকা): সমতল, খাড়া দেয়াল নেই", [-EDGE, -0.8, 2 * EDGE, 1.4], Array.from({ length: 35 }, (_, i) => `<circle cx="${(-17 + i) * 0.8}" cy="0" r="0.38" fill="${HEX[Math.abs(i - 17) > 15 ? "cream" : "sage"]}" stroke="#12303f" stroke-width="0.08"/>`).join(""), [{ t: cm(2 * EDGE), h: [-EDGE, EDGE, 2.4], from: 0 }]),
  ],
  parts: [basePart(CENTRE, "মাঝের গোল: ১৮ পাক"), whole("চারকোনা ফ্রেম: ১৩ সারি সবুজ, ৪ সারি আইভরি", frame(), [{ t: `ভেতরে ${cm(2 * HALF)}`, h: [-HALF, HALF, 0] }, { t: `বাইরে ${cm(2 * EDGE)}`, h: [-EDGE, EDGE, EDGE + 2.6], from: 0 }]), tabPlan, card],
  rowTables: [baseTable(CENTRE, "মাঝের গোলের প্রতি পাক")],
  cordTable: cord, threadM: juteThread(cord),
  quality: commonChecks(0.6, false).map((q) => (q.title.startsWith("আলোতে") ? { title: "গোল ও ফ্রেমের সারির মাঝে ফাঁক নেই", detail: "শুধু চার কোণার খোলা জায়গা নকশার অংশ" } : q)),
  unsure: [
    JUTE_UNSURE.first,
    "আপনি এটিকে ট্রে বলেছেন, কিন্তু ছবিতে কোনো খাড়া দেয়াল দেখা যায় না, পুরোটা সমতল। তাই গাইডও সমতল। দেয়াল চাইলে তা আলাদা নকশা হবে।",
    "ছবিতে গোলে প্রায় ১০ থেকে ১১ পাক ও ফ্রেমে ৭ থেকে ৮ সারি সবুজ গোনা যায়, দড়িও মোটা। ৪ মিমি দড়িতে একই অনুপাত রাখতে পাক ও সারি বেশি ধরা হয়েছে।",
    "ছবির ঝোলানোর ফিতাটি চামড়ার, বোতামসহ। পাটের দড়ি ছাড়া কিছু ব্যবহার না করতে আমরা বাদামি পাটের ফিতা প্রস্তাব করছি।",
    "উল্টো পিঠ ও গোলটি ফ্রেমে কীভাবে আটকানো, ছবিতে দেখা যায় না।",
    "গরম পাত্র রাখার জন্য পরীক্ষা হয়নি।",
    JUTE_UNSURE.ten, JUTE_UNSURE.machine, JUTE_UNSURE.sums,
  ],
  steps: ["মাঝের গোল", "ছাঁচের চারপাশে ফ্রেমের শুরু", "সবুজ ফ্রেম", "আইভরি কিনারা", "শেষ করা ট্রে"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const meadowAdjust = adjustOf(18, null);
export const FRAME_ROWS = bn(ROWS);
