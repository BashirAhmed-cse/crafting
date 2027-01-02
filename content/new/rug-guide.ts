import { bn, cm, CORD_NAME } from "@/lib/bn";
import { baseCm, cordStraight } from "@/lib/geometry";
import { asPart, growSteps, roundBase, scene, sym } from "../builders";
import type { BaseSpec, Component, Cord, Diagram, NewId, Step } from "../types";
import type { HandbookProduct } from "../handbook";
import { closeDisc, coilCard, cordsOf, sizeOf } from "./cot-guide";
import { CLOCK, upTo, words } from "./exact";
import { S } from "./jute";

/** Steps for rugs laid out on paper: discs, a border sewn on to open pieces, loops. Each rug gives its own sizes, counts and drawings. */
type P = { product: NewId; part: string; what: string };
const asm = (s: Step): Step => ({ ...s, stage: "assembly" });
/** Steps of an open part that is sewn on as it is made. */
export const onSteps = (p: P, list: Parameters<typeof asPart>[1]): Step[] => asPart(p, list).map(asm);
export const turnsM = (b: BaseSpec, from: number, to: number) => upTo(baseCm(from, to, cordStraight(b)) / 100);
/** Small equal discs. `copies` of one colour. */
export const discSteps = (p: P, b: BaseSpec, o: { source: number; copies: number; first?: boolean }): Step[] => [
  ...roundBase({ ...p, base: b, frames: false, src: { start: o.source, first: o.source, grow: o.source } }).map(words([["তলা শেষ", "চাকতি শেষ"], ["তলার ", "চাকতির "], ["তলা ", "চাকতি "]])),
  ...closeDisc(p, { cord: b.segs.at(-1)!.cord, source: o.source, size: sizeOf(b), done: "সমতল গোল চাকতি, কিনারায় ধাপ নেই।", copies: o.copies, each: baseCm(1, b.turns, 0) / 100 }),
];
/** A solid ring of turns whose first turn is sewn to the heads of open pieces. */
export const ringSteps = (p: P, b: BaseSpec, o: { source: number; later: number; heads: string; count: number; first: Diagram; frame: Diagram; seam: string; size?: number; note?: string }): Step[] => {
  const c = CORD_NAME[b.segs[0].cord];
  return [
    ...asPart(p, [S("first", `প্রথম পাক ${o.heads} আটকান`, b.straight ? "এক লম্বা পাশের মাঝখান থেকে।" : "পেছনের দাগ থেকে।", [`${c} কর্ডের মাথা ৩ সেমি তেরছা কেটে কাগজের দাগে রাখুন।`, "দাগ ধরে ঘুরুন, প্রতিটি মাথা ছুঁয়ে।", `প্রতি ছোঁয়ার জায়গায় ${o.seam} জিগজ্যাগ দিন, তিনবার।`], "কর্ড ফাঁকের ভেতরে ঢুকে গেছে কি না।", `${bn(o.count)}টি মাথা এক পাক কর্ডে ঘেরা।`, [o.first], { source: o.source, topic: "joining", needs: [{ cord: b.segs[0].cord, text: `${c} কর্ড, এই পাকে ${turnsM(b, 1, 1)}` }], dims: [`১ পাক শেষে ${sizeOf(b, 1)}`, `প্রতি জোড়া ${o.seam}`], cord: "মাথাগুলোর বাইরের গায়ে, দাগ ধরে।", needle: "একবার মাথার কর্ডে, একবার নতুন কর্ডে।", direction: CLOCK, hold: "কর্ড টানবেন না। টানলে ভেতরের অংশ কুঁচকে যাবে।", count: `${bn(o.count)}টি জোড়া, ১ পাক`, ...(o.note ? { warning: o.note } : {}), mistakes: ["weak", "miss"] })]),
    ...asPart(p, growSteps({ base: b, startAt: 2, size: o.size ?? 5, source: o.source, frame: o.frame, fullFirst: false })).map((s, i, all) => (i === all.length - 1 ? { ...s, source: o.later } : s)),
  ].map(words([["তলা শেষ", `${p.what} শেষ`], ["তলার ", `${p.what}র `], ["তলা ", `${p.what} `]])).map(asm);
};
export const ringEnd = (p: P, b: BaseSpec, source: number, done: string): Step[] => closeDisc(p, { cord: b.segs.at(-1)!.cord, source, size: sizeOf(b), done }).map(asm);
/** Lay a part out on paper and sew it: the words that are the same whatever the pieces are. */
export const paperStep = (o: { source: number; sheet: string; draw: string[]; divide: string; dims: string[]; diagram: Diagram; result: string }) => S("paper", "কাগজে পুরো নকশা আঁকুন", "কাগজের ঠিক মাঝখানের যোগ চিহ্ন থেকে।", [...o.draw, o.divide], "সব দাগের মাঝের দূরত্ব চার দিকে সমান কি না।", o.result, [o.diagram], { source: o.source, topic: "round", needs: [{ text: `${o.sheet} কাগজ, জোড়া দিয়ে নিলেও হবে` }, { text: "ফিতা, সুতা, পেনসিল" }], dims: o.dims, mistakes: ["oneside", "count"] });
export const ringCard = (h: HandbookProduct, o: { id: string; name: string; nameBn: string; base: BaseSpec; row: RegExp; index: number; product: NewId; heads: string; inspect: string[] }): Component => ({
  ...coilCard(h, { id: o.id, name: o.name, nameBn: o.nameBn, base: o.base, row: o.row, inspect: o.inspect, start: o.base.straight ? "এক লম্বা পাশের মাঝখান থেকে।" : "পেছনের দাগ থেকে।", position: `প্রথম পাক ${o.heads}, পরের পাক আগের পাকের গায়ে।`, note: "এই অংশের ধাপ জোড়া দেওয়ার পর্বে, কারণ এটি সরাসরি ভেতরের অংশের গায়ে সেলাই হয়।" }),
  preview: { k: "part", product: o.product, index: o.index }, dims: [`${bn(o.base.turns)} পাক, চওড়া ${cm(o.base.turns * 0.4)}`, `বাইরে ${sizeOf(o.base)}`], mistakes: ["bowl", "wave", "miss"],
});
/** Loops from one cord. `free`: the outer heads stay open. */
export const loopSteps = (p: P, o: { cord: Cord; n: number; meters: number; long: string; step: string; source: number; picture: Diagram; one: Diagram; quarter: Diagram; seam: Diagram; body: string; rest?: string; warn?: string; mid?: boolean }): Step[] => {
  const c = CORD_NAME[o.cord], more = { source: o.source, topic: "curves" as const }, q = o.n / 4;
  return asPart(p, [
    S("one", "কাগজের দাগে প্রথম লুপ বসান", "পেছনের খাড়া দাগ থেকে।", [`${c} কর্ডের মাথা ${o.body} গায়ে রাখুন।`, `দাগ ধরে বাইরে যান, ${o.long} গিয়ে গোল করে ঘুরে ভেতরে ফিরুন।`, "ভেতরে আবার ছোট করে ঘোরান। এক যাওয়া আর এক ফেরায় একটি লুপ।"], "ভেতরের বাঁক গা ছুঁয়েছে, বাইরের মাথা দাগ ছুঁয়েছে।", `একটি লুপ, ${o.long} লম্বা।`, [o.one], { ...more, needs: [{ cord: o.cord, text: `${c} কর্ড, পুরো বলয়ে একটানা ${upTo(o.meters)}` }, { text: "ছোট পিন, কাগজের টেপ" }], dims: [`লুপের লম্বা ${o.long}`, `একটি লুপে প্রায় ${cm((o.meters * 100) / o.n)} কর্ড`], cord: "দুই পা পাশাপাশি, একটির ওপর আরেকটি নয়।", direction: CLOCK, hold: "আঙুলে গোল করে ঘোরান, চেপে ভাঁজ করবেন না।", count: "১টি", mistakes: ["ends"] }),
    S("quarter", `চার ভাগের এক ভাগে ${bn(q)}টি লুপ বসান`, "প্রথম লুপের পাশ থেকে।", ["প্রতি দাগে একটি লুপ, একই লম্বা।", "প্রতি ৩টি লুপ পর পিন দিন বা টেপ লাগান।", `ভাগ শেষে ${bn(q)}টি গুনুন।`], "ফাঁক সমান কি না, কোনো লুপ হেলে গেছে কি না।", "এক ভাগ ভরা, সব লুপ সোজা বাইরে মুখ করা।", [o.quarter], { ...more, needs: [{ cord: o.cord, text: "একই কর্ড, না কেটে" }], dims: [`লুপ থেকে লুপ ${o.step}`], direction: CLOCK, hold: "কাগজ টেবিলে সমতল রাখুন, তুলবেন না।", count: `${bn(q)}টি`, mistakes: ["count", "oneside"] }),
    S("all", `বাকি তিন ভাগ শেষ করুন, মোট ${bn(o.n)}টি`, "প্রথম ভাগের শেষ লুপ থেকে।", ["একইভাবে বাকি তিন ভাগ ভরুন।", "শুরুতে ফিরে কর্ড সোজা কাটুন।", "দুই মাথা একটি ভেতরের বাঁকে মুখোমুখি রাখুন।"], "শেষ ও প্রথম লুপের মাঝের ফাঁক অন্যগুলোর মতো কি না।", `${bn(o.n)}টি লুপের পুরো বলয়।`, [o.quarter], { ...more, needs: [{ text: "কাঁচি, পিন, টেপ" }], direction: CLOCK, count: `মোট ${bn(o.n)}টি`, mistakes: ["count", "bulky"] }),
    S("sew", `${bn(o.n)}টি ভেতরের বাঁক ${o.body} সাথে সেলাই করুন`, "পেছনের দাগের বাঁক থেকে।", ["কাগজসহ কাজ ফুটের নিচে দিন।", "প্রতি বাঁকে প্রায় ০.৭ সেমি জিগজ্যাগ দিন: সামনে, পেছনে, আবার সামনে।", "সুচ তুলে পরের বাঁকে যান।"], "উল্টো পিঠে সেলাই দুই কর্ডই ধরেছে কি না।", o.rest ?? "সব লুপ ভেতরের দিকে আটকানো।", [o.seam, o.picture], { ...more, topic: "joining", needs: [{ text: "মেলানো সেলাই সুতা" }], dims: ["প্রতি বাঁকে ০.৭ সেমি, তিনবার"], needle: "একবার শেষ পাকের কর্ডে, একবার লুপের বাঁকে।", direction: CLOCK, hold: "কাগজ ধরে কাজ ঘোরান, লুপ ধরে নয়।", count: `${bn(o.n)}টি জায়গা`, ...(o.warn ? { warning: o.warn } : {}), mistakes: ["miss", "weak"] }),
  ]).map(asm);
};
export const tearStep = (source: number, view: Diagram, extra: string) => S("tear", "কাগজ ছিঁড়ে তুলে সব জোড়া টেনে দেখুন", "উল্টো পিঠের মাঝখান থেকে।", ["কাজ উল্টে রাখুন, এক হাতে সেলাই চেপে কাগজ ছোট ছোট করে ছিঁড়ুন।", extra, "ঢিলা জোড়ায় মোটা সুচে পাঁচটি ফোঁড় দিন।"], "কোথাও সেলাই ছুটেছে কি না।", "কাগজ নেই, সব জোড়া শক্ত।", [view, scene("handNeedle")], { source, topic: "quality", needs: [{ text: "চিমটা, ছোট কাঁচি, মোটা সুচ, শক্ত সুতা" }], mistakes: ["weak", "miss"] });
export const openCard = (h: HandbookProduct, o: Omit<Component, "cords"> & { row: RegExp }): Component => { const { row, ...c } = o; return { ...c, cords: cordsOf(h, row) }; };
export const PAPER_TOOLS = (size: string, pins: string) => [{ id: "paper", title: `পাতলা কাগজ, ${size}`, detail: "নকশা আঁকার জন্য, শেষে ছিঁড়ে ফেলা হবে" }, { id: "pins", title: `${pins} পিন ও কাগজের টেপ`, detail: "টুকরা ধরে রাখতে" }, { id: "under", title: "পিছল-রোধক মাদুর", detail: "ব্যবহারের সময় নিচে দেওয়ার জন্য" }];
export { sym };
