import { bn, cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { cordLine, dash, HEX, line, num, text, type Pt } from "./draw";
import { flip, lenOf, near } from "./free";
import { JUTE_UNSURE, juteThread, only } from "./jute-data";
import { band, close, drawBand, every, layOn, LINE, PAPER, roundRect, ticks, waves } from "./paths";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, rings, type Region } from "./spec";

/** Meander Oval Rug: four small coils in a row, an oval around them, a wavy band with open gaps, and a wide oval border. Drawn lying: the photo is this turned a quarter. */
export const DISC = base(0, [["jute", 9]]);
export const D = 7.2;
export const LINEUP = 3 * D; // from the middle of the first coil to the middle of the last
export const inner = base(LINEUP, [["jute", 20]], D / 2);
export const RI = D / 2 + 8;
export const WAVE = { n: 20, cords: 4, zone: 5.2 };
export const RO = RI + WAVE.zone;
export const BORDER = 22;
export const outer = base(LINEUP, [["jute", BORDER]], RO);
export const RAD = RO + 0.4 * BORDER;
export const LONG = LINEUP + 2 * RAD;
const high = WAVE.zone - WAVE.cords * 0.4;
const st = (r: number) => roundRect(LINEUP / 2 + r, r, r);
const mid = close(st(RI + WAVE.zone / 2).slice(0, -1));
const round = lenOf(mid);
export const PITCH = round / WAVE.n;
/** Middle line of the wavy band. Its outer bends touch the border, its inner bends the oval. */
export const wave: Pt[] = (() => { const p = layOn(waves(WAVE.n, PITCH, high).map(([x, y]) => [x, y - high / 2]), mid); p[p.length - 1] = p[0]; return p; })();
export const waveCm = band(wave, WAVE.cords, true).reduce((t, p) => t + lenOf(p), 0);
const cord = cordTable([
  ["চারটি ছোট কয়েল", only({ jute: (4 * amounts.base(DISC).jute) })],
  ["ভেতরের ওভাল", amounts.base(inner)],
  ["ঢেউয়ের ফিতা", only({ jute: waveCm / 100 })],
  ["বাইরের কিনারা", amounts.base(outer)],
  ["ফিনিশিং ও জোড়া", only({ jute: 1 })],
]);
export const G: Region = [-LONG / 2 - 0.6, -RAD - 0.6, LONG + 1.2, 2 * RAD + 1.2].map((v) => Math.round(v * 10) / 10) as Region;
const cut = (b: typeof inner, n: number) => ({ ...b, turns: n, segs: [{ cord: "jute" as const, from: 1, to: n }] });
export const discs = (n = 4) => Array.from({ length: n }, (_, i) => rings(DISC, -LINEUP / 2 + i * D)).join("");
export const plan = (o: { discs?: number; inner?: number; wave?: number; border?: number }): string =>
  (o.border ? rings(cut(outer, o.border)) : "") + (o.inner ? rings(cut(inner, o.inner)) : "") + (o.discs ? discs(o.discs) : "") + (o.wave ? band(wave, WAVE.cords, true).slice(0, o.wave).map((p) => cordLine(line(flip(p)), "jute")).join("") : "");
export const whole = (caption: string, s: string, dims: Parameters<typeof drawing>[3] = []): Drawing => drawing(caption, G, s, dims);
export const discRow: Drawing = drawing("চারটি কয়েল এক লাইনে, গায়ে গায়ে", [-LINEUP / 2 - 4, -4, LINEUP + 8, 8], discs() + dash(`M${-LINEUP / 2 - 4} 0H${LINEUP / 2 + 4}`, 0.1) + [-1, 0, 1].map((i) => ticks([{ p: [i * D, 0], u: [0, 1] }], 0.8, 0.25)).join(""), [{ t: cm(D), h: [-LINEUP / 2 - D / 2, -LINEUP / 2 + D / 2, 5.4], from: 0 }, { t: cm(LINEUP + D), h: [-LINEUP / 2 - D / 2, LINEUP / 2 + D / 2, 8], from: 0 }]);
const bends = (r: number) => every(close(st(r).slice(0, -1)), PITCH);
export const paper: Drawing = whole("কাগজের নকশা: দুই ওভাল দাগ, ২০টি ভাগ", PAPER(st(RO), 0.18) + LINE(st(RI), 0.18) + dash(`M${-LONG / 2} 0H${LONG / 2}M0 ${-RAD}V${RAD}`, 0.12) + bends(RO).map(({ p, u }) => `<path d="M${p[0]} ${-p[1]}L${p[0] + u[1] * WAVE.zone} ${-p[1] + u[0] * WAVE.zone}" stroke="#12303f" stroke-width="0.1"/>`).join("") + num(16, -6, 1, 3) + num(16, 6, 2, 3) + num(-16, 6, 3, 3) + num(-16, -6, 4, 3) + text(0, -4, "প্রতি ভাগে ৫টি ঢেউ", 2.6), [{ t: `ভেতরে ${cm(LINEUP + 2 * RI)} × ${cm(2 * RI)}`, h: [-LINEUP / 2 - RI, LINEUP / 2 + RI, RO + 5], from: 0 }, { t: `বাইরে ${cm(LINEUP + 2 * RO)} × ${cm(2 * RO)}`, h: [-LINEUP / 2 - RO, LINEUP / 2 + RO, RO + 12], from: 0 }]);
const Z: Region = [-9, -RAD - 0.4, 18, RAD - RI + 4];
export const zoom = (caption: string, s: string, dims: Parameters<typeof drawing>[3] = []) => near(caption, Z, s, "", dims);
/** Places where the band touches the oval or the border. */
export const touch = (where: "in" | "out") => { const r = where === "in" ? RI : RO; const list: { p: Pt; u: Pt }[] = []; const m = band(wave, WAVE.cords, true)[where === "in" ? 0 : WAVE.cords - 1]; const dist = (p: Pt) => { const x = Math.max(0, Math.abs(p[0]) - LINEUP / 2); return Math.abs(Math.hypot(x, p[1]) - r); }; const n = m.length - 1; for (let i = 0; i < n; i++) { const d = dist(m[i]); if (d < 0.5 && d <= dist(m[(i + 1) % n]) && d < dist(m[(i - 1 + n) % n]) && !list.some((q) => Math.hypot(q.p[0] - m[i][0], q.p[1] - m[i][1]) < 2)) { const a = m[(i - 1 + n) % n], b = m[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; list.push({ p: m[i], u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }); } } return list; };
export const meanderRegion = G;
export const wavePart: Drawing = whole("ঢেউয়ের ফিতা: চার দড়ি পাশাপাশি, ২০টি ঢেউ", plan({ wave: 4 }), [{ t: `চওড়া জায়গা ${cm(WAVE.zone)}`, v: [-RO, -RI, LONG / 2 + 2], from: 0 }]);
export const borderPart: Drawing = whole("বাইরের কিনারা: ২২ পাক", rings(outer), [{ t: cm(LONG), h: [-LONG / 2, LONG / 2, RAD + 5], from: 0 }, { t: cm(2 * RAD), v: [-RAD, RAD, LONG / 2 + 5], from: 0 }]);
export const oneWave: Drawing = drawing("একটি ঢেউ: গোল মাথা, চার দড়ি গায়ে গায়ে", [-1, -high - 1.4, 2 * PITCH + 2, high + 2.8], dash(`M-1 ${0.8}H${2 * PITCH + 1}M-1 ${-high - 0.8}H${2 * PITCH + 1}`, 0.1) + drawBand(waves(2, PITCH, high), 4, "jute"), [{ t: `ঢেউ থেকে ঢেউ ${cm(PITCH)}`, h: [PITCH / 4, PITCH * 1.25, 2.6], from: -high }, { t: cm(WAVE.zone), v: [-high - 0.8, 0.8, 2 * PITCH + 2.2], from: 2 * PITCH }]);
export const meander: HandbookProduct = {
  views: [
    whole("উপরে থেকে (আঁকা), শোয়ানো অবস্থায়", plan({ discs: 4, inner: 20, wave: 4, border: BORDER }), [{ t: cm(LONG), h: [-LONG / 2, LONG / 2, RAD + 5], from: 0 }, { t: cm(2 * RAD), v: [-RAD, RAD, LONG / 2 + 5], from: 0 }]),
    drawing("পাশে থেকে (আঁকা): এক দড়ি পুরু", [-LONG / 2, -0.6, LONG, 1.2], `<rect x="${-LONG / 2}" y="-0.4" width="${LONG}" height="0.6" rx="0.3" fill="${HEX.jute}" stroke="#12303f" stroke-width="0.12"/>`, [{ t: cm(LONG), h: [-LONG / 2, LONG / 2, 4], from: 0 }]),
  ],
  parts: [basePart(DISC, "একটি ছোট কয়েল: ৯ পাক"), basePart(inner, "ভেতরের ওভাল: ২০ পাক, মাঝে চার কয়েলের জায়গা"), wavePart, borderPart],
  rowTables: [baseTable(inner, "ভেতরের ওভালের প্রতি পাক"), baseTable(DISC, "ছোট কয়েলের প্রতি পাক"), baseTable(outer, "বাইরের কিনারার প্রতি পাক")],
  cordTable: cord, threadM: juteThread(cord),
  quality: commonChecks(1.5, false).map((q) => (q.title.startsWith("আলোতে") ? { title: "ওভাল, কয়েল ও কিনারায় ফাঁক নেই", detail: "ঢেউয়ের পাশের ও কয়েলের পাশের খোলা জায়গা নকশার অংশ" } : q)),
  unsure: [
    JUTE_UNSURE.first,
    "ছবির দড়ি মোটা মনে হয়: ভেতরের ওভালে ও কিনারায় প্রায় ১১ থেকে ১২ পাক গোনা যায়। ৪ মিমি দড়িতে একই অনুপাত রাখতে আমরা ২০ ও ২২ পাক ধরেছি।",
    "ছবিতে ঢেউ প্রায় ২০টি। কোণের দিকে ঠিক গোনা যায় না।",
    "ছবির শেষ কয়েলটি একটু বড় দেখায়। আমরা চারটিই সমান ধরেছি, যেন ওভাল দুই মাথায় সমান হয়।",
    "ঢেউয়ের ফিতা কীভাবে জোড়া, ছবিতে দেখা যায় না। বাঁকের মাথায় মেশিন বা হাতের সেলাই আমাদের প্রস্তাব।",
    "মেঝেতে পিছলে যেতে পারে। নিচে পিছল-রোধক মাদুর ছাড়া ব্যবহার করবেন না।",
    JUTE_UNSURE.ten, JUTE_UNSURE.machine, JUTE_UNSURE.bend, JUTE_UNSURE.sums,
  ],
  steps: ["একটি ছোট কয়েল", "চার কয়েলের চারপাশে প্রথম পাক", "ভেতরের ওভাল শেষ", "ঢেউয়ের ফিতা বসানো", "বাইরের কিনারার শুরু", "শেষ করা রাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const meanderAdjust = adjustOf(20, null);
export const WAVES = bn(WAVE.n);
