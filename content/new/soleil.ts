import { bn, cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { dash, move, num, text, type Pt } from "./draw";
import { arc, cordOn, lenOf, near, NONE, polar, seamOn, straight, UNSURE, upTo } from "./free";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, pic, rings, threadOf, type Region } from "./spec";

/** Soleil Loop Placemat: a coiled middle, a ring of open loops from one cord, and a coiled border. */
export const middle = base(0, [["ivory", 25]]);
export const RIN = 10;
export const RING = 4.2;
export const ROUT = RIN + RING;
export const BORDER = 8;
export const border = base(0, [["ivory", BORDER]], ROUT);
export const RAD = ROUT + 0.4 * BORDER;
export const LOOPS = 48;
const STEP = 360 / LOOPS;
/** The loop cord, clockwise from the back. It touches the middle at every inner bend and the border at every outer bend. */
export const loops: Pt[] = (() => {
  const out: Pt[] = [], half = STEP / 4, rad = (d: number) => (d * Math.PI) / 180;
  const ro = (ROUT - 0.2) * Math.sin(rad(half)) / (1 + Math.sin(rad(half))), ri = (RIN + 0.2) * Math.sin(rad(half)) / (1 - Math.sin(rad(half)));
  const co = ROUT - 0.2 - ro, ci = RIN + 0.2 + ri;
  for (let k = 0; k < LOOPS; k++) {
    const g = 90 - k * STEP; // middle of the outer bend
    const c = polar(co, g), d = polar(ci, g - STEP / 2);
    out.push(...straight(polar(ci * Math.cos(rad(half)), g + half), polar(co * Math.cos(rad(half)), g + half)), ...arc(c, ro, g + 90 + half, g - 90 - half).slice(1), ...straight(polar(co * Math.cos(rad(half)), g - half), polar(ci * Math.cos(rad(half)), g - half)).slice(1), ...arc(d, ri, g - STEP / 2 + 90 + half - 0, g - STEP / 2 + 270 - half).slice(1, -1));
  }
  return out;
})();
export const loopsCm = lenOf(loops);
const cord = cordTable([
  ["মাঝখানের গোল", amounts.base(middle)],
  ["ফাঁকা লুপের বলয়", { ...NONE, ivory: loopsCm / 100 }],
  ["বাইরের ৮ পাক", amounts.base(border)],
  ["ফিনিশিং ও জোড়া", { ...NONE, ivory: 0.4 }],
]);
const G: Region = [-RAD - 0.4, -RAD - 0.4, 2 * RAD + 0.8, 2 * RAD + 0.8].map((v) => Math.round(v * 10) / 10) as Region;
export const soleilRegions = { top: G, bottom: G, side: [G[0], -1, G[2], 1.4] as Region };
const c = (r: number, w = 0.1, fill = "none") => `<circle r="${r}" fill="${fill}" stroke="#12303f" stroke-width="${w}"/>`;
export const plan = (o: { mid?: boolean; loops?: number; border?: number }, extra = ""): string =>
  (o.border ? rings({ ...border, turns: o.border, segs: [{ cord: "ivory", from: 1, to: o.border }] }) : "") + (o.mid !== false ? rings(middle) : "") + (o.loops ? cordOn(upTo(loops, o.loops), "ivory") : "") + extra;
export const whole = (caption: string, inner: string, dims: Parameters<typeof drawing>[3] = []): Drawing => drawing(caption, G, inner, dims);
/** The paper pattern: two circles and the marks for the loops. */
export const paper: Drawing = whole("কাগজের নকশা: দুই গোল দাগ, ৪৮টি ভাগ", c(ROUT, 0.12, "#fff") + c(RIN, 0.12) + Array.from({ length: LOOPS }, (_, k) => { const [a, b] = [polar(RIN, 90 - k * STEP), polar(ROUT, 90 - k * STEP)]; return `<path d="M${a[0]} ${-a[1]}L${b[0]} ${-b[1]}" stroke="#12303f" stroke-width="${k % 12 ? 0.05 : 0.2}"/>`; }).join("") + dash(`M0 ${-ROUT}V${ROUT}M${-ROUT} 0H${ROUT}`, 0.08) + [0, 1, 2, 3].map((i) => { const [x, y] = polar(6.5, 45 - 90 * i); return num(x, -y, i + 1, 1.7); }).join("") + text(0, -1.2, "প্রতি ভাগে ১২টি লুপ", 1.5), [
  { t: `ভেতরের গোল ${cm(2 * RIN)}`, h: [-RIN, RIN, ROUT + 2], from: 0 }, { t: `বাইরের গোল ${cm(2 * ROUT)}`, h: [-ROUT, ROUT, ROUT + 5], from: 0 },
]);
const Z: Region = [-4.2, -15.6, 8.4, 6.6];
const zoom = (caption: string, inner: string, extra = "", dims: Parameters<typeof drawing>[3] = []) => near(caption, Z, inner, extra, dims);
export const loopNear: Drawing = zoom("একটি লুপ: ভেতরের বাঁক গোলের গায়ে, বাইরের বাঁক বাইরের দাগে", plan({ loops: 1 }) + `<path d="M${-ROUT} 0A${ROUT} ${ROUT} 0 0 1 ${ROUT} 0" fill="none" stroke="#12303f" stroke-width="0.07" stroke-dasharray="0.3 0.2"/>`, "", [{ t: cm(RING), v: [-ROUT, -RIN, 5], from: 0 }]);
const touchIn = (k: number) => arc([0, 0], RIN, 90 - (k + 0.5) * STEP + 2, 90 - (k + 0.5) * STEP - 2);
const touchOut = (k: number) => arc([0, 0], ROUT, 90 - k * STEP + 2.2, 90 - k * STEP - 2.2);
const list = Array.from({ length: LOOPS }, (_, k) => k);
export const innerSeam: Drawing = zoom("ভেতরের প্রতিটি বাঁকে সেলাই গোলের কর্ড ও লুপ দুটোই ধরে", plan({ loops: 1 }) + list.map((k) => seamOn(touchIn(k), 0.24, 0.13)).join(""), move("M-3.4 -9.75Q0 -10.9 3.4 -9.75", 0.1));
export const outerSeam: Drawing = zoom("বাইরের প্রথম পাক প্রতিটি লুপের মাথা ধরে", plan({ loops: 1, border: 1 }) + list.map((k) => seamOn(touchOut(k), 0.24, 0.13)).join(""));
export const doneNear: Drawing = zoom("লুপের বাইরে ৮ পাক, গায়ে গায়ে", plan({ loops: 1, border: BORDER }), "", []);
export const quarters: Drawing = whole("চার ভাগে ১২টি করে লুপ", plan({ loops: 1 }) + dash(`M0 ${-ROUT}V${ROUT}M${-ROUT} 0H${ROUT}`, 0.14) + [0, 1, 2, 3].map((i) => { const [x, y] = polar(6, 45 - 90 * i); return num(x, -y, i + 1, 1.9); }).join(""));
export const loopsPart: Drawing = whole("লুপের বলয়: এক কর্ডে ৪৮টি লুপ", cordOn(loops, "ivory"), [{ t: `ভেতরে ${cm(2 * RIN)}`, h: [-RIN, RIN, 0] }, { t: `বাইরে ${cm(2 * ROUT)}`, h: [-ROUT, ROUT, ROUT + 2], from: 0 }]);
export const borderPart: Drawing = whole("বাইরের কিনারা: ৮ পাক", rings(border), [{ t: `ভেতরে ${cm(2 * ROUT)}`, h: [-ROUT, ROUT, 0] }, { t: cm(2 * RAD), h: [-RAD, RAD, RAD + 2.4], from: 0 }]);

export const soleil: HandbookProduct = {
  views: [
    drawing("উপরে থেকে", G, pic("soleil", "top", G), [{ t: cm(2 * RAD), h: [-RAD, RAD, RAD + 2.6], from: 0 }]),
    drawing("নিচে থেকে", G, pic("soleil", "bottom", G), []),
    drawing("পাশে থেকে: এক কর্ড পুরু, সামনে-পেছনেও একই", soleilRegions.side, pic("soleil", "side", soleilRegions.side), [{ t: cm(2 * RAD), h: [-RAD, RAD, 3], from: 0 }]),
  ],
  parts: [basePart(middle, "মাঝখানের গোল: ২৫ পাক"), loopsPart, borderPart, loopNear],
  rowTables: [baseTable(middle, "মাঝখানের গোলের প্রতি পাক"), baseTable(border, "বাইরের কিনারার প্রতি পাক")],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.7, false).map((q) => (q.title.startsWith("আলোতে") ? { title: "মাঝখান ও কিনারায় ফাঁক নেই", detail: "শুধু লুপের বলয়ে নকশার ফাঁক থাকবে" } : q)),
  unsure: [
    UNSURE.first,
    `ছবিতে আনুমানিক ৪৫ থেকে ৫০টি লুপ দেখা যায়। ঠিক সংখ্যা গোনা যায় না, তাই চার ভাগে সমান করতে ${bn(LOOPS)}টি ধরা হয়েছে।`,
    "লুপ শুধু ছোট ছোট জায়গায় দুই পাশ ছোঁয়। এই জোড়া কতটা শক্ত, তা নমুনায় টেনে দেখতে হবে।",
    "ছবিতে লুপ কীভাবে সেলাই করা, তা দেখা যায় না। কাগজের ওপর বসিয়ে সেলাই করা আমাদের প্রস্তাব।",
    "ছবির কর্ড আমাদেরটির চেয়ে মোটা মনে হয়। তাই একই চেহারায় আমাদের লুপের ভেতরের ফাঁক একটু বেশি দেখাতে পারে।",
    "গরম হাঁড়ি রাখার জন্য পরীক্ষা হয়নি। গরম পাত্রের নিচে আলাদা কিছু দিন।",
    UNSURE.ten, UNSURE.sums,
  ],
  steps: [
    { title: "মাঝখানের প্রথম পাক", fields: [], frame: 1 },
    { title: "মাঝখানের গোল, ২৫ পাক", fields: [], frame: 2 },
    { title: "কাগজে লুপ বসানো হচ্ছে", fields: [], frame: 3 },
    { title: "৪৮টি লুপের বলয়", fields: [], frame: 4 },
    { title: "লুপের মাথায় প্রথম পাক", fields: [], frame: 5 },
    { title: "শেষ করা প্লেসম্যাট", fields: [], frame: 6 },
  ],
};
export const soleilAdjust = adjustOf(25, null);
