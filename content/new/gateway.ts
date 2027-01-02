import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { matViews, only, UNSURE } from "./cot";
import { num } from "./draw";
import { cordOn, lenOf, near, polar } from "./free";
import { inBends, outBends, part, pattern, radial, sewn, sheetOf } from "./rug";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, rings, threadOf } from "./spec";

/** Gateway Doormat: a coiled middle, a narrow ring of loops, a solid ring, and a fringe of free loops. */
export const middle = base(0, [["tan", 50]]), R1 = 20, R2 = 22.6;
export const ring = base(0, [["tan", 11]], R2), R3 = 27, RAD = 32, TOTAL = 64;
export const IN = 60, OUT = 84;
export const loops = radial(IN, R1, R2), fringe = radial(OUT, R3, RAD);
export const loopsCm = lenOf(loops), fringeCm = lenOf(fringe);
export const marks = { a: inBends(IN, R1), b: outBends(IN, R2), c: inBends(OUT, R3) };
const cord = cordTable([["মাঝের গোল", amounts.base(middle)], ["ছোট লুপের বলয়", only({ tan: loopsCm / 100 })], ["ভরাট বেড়", amounts.base(ring)], ["ঝালর লুপ", only({ tan: fringeCm / 100 })], ["ফিনিশিং ও জোড়া", only({ tan: 1.2 })]]);
const { whole } = sheetOf(TOTAL, TOTAL);
const share = (p: typeof loops, s: number) => p.slice(0, Math.round(p.length * s));
export const plan = (o: { mid?: boolean; loops?: number; ring?: number; fringe?: number }) => (o.ring ? rings(part(ring, o.ring)) : "") + (o.mid ? rings(middle) : "") + (o.loops ? cordOn(o.loops === 1 ? [...loops, loops[0]] : share(loops, o.loops), "tan") : "") + (o.fringe ? cordOn(o.fringe === 1 ? [...fringe, fringe[0]] : share(fringe, o.fringe), "tan") : "");
const quarter = [0, 1, 2, 3].map((i) => { const [x, y] = polar(12, 45 - 90 * i); return num(x, -y, i + 1, 3); }).join("");
export const paper: Drawing = whole("কাগজের নকশা: চার গোল, ভেতরে ৬০ ও বাইরে ৮৪ ভাগ", pattern(0, [R1, R2, R3, RAD], [{ n: IN, from: R1, to: R2 }, { n: OUT, from: R3, to: RAD }]) + quarter, [{ t: `মাঝের গোল ${cm(2 * R1)}`, h: [-R1, R1, RAD + 3.4], from: 0 }, { t: `ভরাট বেড় ${cm(2 * R3)}`, h: [-R3, R3, RAD + 8], from: 0 }, { t: `পুরো ${cm(TOTAL)}`, h: [-RAD, RAD, RAD + 12.6], from: 0 }]);
const zoom = (caption: string, s: string) => near(caption, [-9, -RAD - 0.6, 18, 15], s);
export const loopOne: Drawing = zoom("ছোট লুপ: ভেতরে গোল ছোঁয়, বাইরে দ্বিতীয় দাগ", plan({ mid: true, loops: 1 }));
export const loopQuarter: Drawing = whole("চার ভাগের এক ভাগে ১৫টি ছোট লুপ", plan({ mid: true, loops: 0.25 }) + quarter);
export const loopSeam: Drawing = zoom("লাল দাগ: ছোট লুপের ভেতরের জোড়া", plan({ mid: true, loops: 1 }) + sewn(marks.a, 0.36));
export const ringFirst: Drawing = zoom("ভরাট বেড়ের প্রথম পাক ছোট লুপের মাথা ধরে", plan({ mid: true, loops: 1, ring: 1 }) + sewn(marks.b, 0.36));
export const fringeOne: Drawing = zoom("ঝালর লুপ: শুধু ভেতরের বাঁক আটকানো, বাইরের মাথা খোলা", plan({ mid: true, loops: 1, ring: 11, fringe: 1 }));
export const fringeQuarter: Drawing = whole("চার ভাগের এক ভাগে ২১টি ঝালর লুপ", plan({ mid: true, loops: 1, ring: 11, fringe: 0.25 }) + quarter);
export const fringeSeam: Drawing = zoom("লাল দাগ: ঝালরের প্রতিটি ভেতরের বাঁকে জোড়া", plan({ mid: true, loops: 1, ring: 11, fringe: 1 }) + sewn(marks.c, 0.36));
export const loopsPart: Drawing = whole("ছোট লুপের বলয়: ৬০টি", plan({ loops: 1 }), [{ t: `চওড়া ${cm(R2 - R1)}`, v: [-R2, -R1, RAD + 2], from: 0 }]);
export const ringPart: Drawing = whole("ভরাট বেড়: ১১ পাক", rings(ring), [{ t: cm(2 * R3), h: [-R3, R3, RAD + 3.4], from: 0 }]);
export const fringePart: Drawing = whole("ঝালর: ৮৪টি লুপ", plan({ fringe: 1 }), [{ t: `লম্বা ${cm(RAD - R3)}`, v: [-RAD, -R3, RAD + 2], from: 0 }]);
export const all: Drawing = whole("মূল ছবির রঙ", plan({ mid: true, loops: 1, ring: 11, fringe: 1 }));
export const gateway: HandbookProduct = {
  views: matViews("gateway", TOTAL), parts: [basePart(middle, "মাঝের গোল: ৫০ পাক"), loopsPart, ringPart, fringePart],
  rowTables: [baseTable(middle, "মাঝের গোলের প্রতি পাক"), baseTable(ring, "ভরাট বেড়ের প্রতি পাক")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(1, false).map((q) => (q.title.startsWith("আলোতে") ? { title: "মাঝের গোল ও বেড়ে ফাঁক নেই", detail: "লুপের ভেতরের ফাঁক নকশার অংশ" } : q)),
  unsure: [UNSURE.first, "বাইরের ৮৪টি লুপের মাথা খোলা। জুতা বা চেয়ারের পা আটকে যেতে পারে। বয়স্ক মানুষ বা ছোট শিশু থাকলে দরজায় ব্যবহারের আগে ভালো করে পরীক্ষা করুন।", "কটন কর্ড পানি টানে ও দেরিতে শুকায়। বৃষ্টি লাগে এমন খোলা জায়গার জন্য নয়, দরজার ভেতরের দিকে রাখুন।", "লুপের সংখ্যা ছবি দেখে অনুমান। বাঁক ছোট, কর্ড ভেঙে যায় কি না নমুনায় দেখতে হবে।", UNSURE.slip, UNSURE.ten, UNSURE.sums],
  steps: ["মাঝের গোলের শুরু", "মাঝের গোল শেষ", "ছোট লুপের বলয়", "ভরাট বেড়", "ঝালর লুপ বসানো", "শেষ করা ডোরম্যাট"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const gatewayAdjust = adjustOf(50, null);
