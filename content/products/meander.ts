import { bn, cm } from "@/lib/bn";
import { baseSize, cordStraight, baseCm } from "@/lib/geometry";
import { asPart, frame, growSteps, roundBase, sym } from "../builders";
import { M, measures } from "../common";
import { draw } from "../new/draw";
import { CLOCK, upTo, words } from "../new/exact";
import { assembly, juteCord, juteFinish, juteMachine, juteTechnique, pressStep, S } from "../new/jute";
import { cordsIn, discEnd, juteFacts, juteSteps, juteTools } from "../new/jute-guide";
import { BORDER, D, DISC, discRow, inner, LINEUP, LONG, meander as data, oneWave, paper, PITCH, plan, RAD, RO, touch, WAVE, waveCm, wavePart, WAVES, whole, zoom } from "../new/meander";
import { ticks } from "../new/paths";
import { outer } from "../new/meander";
import type { Product, Step } from "../types";

const { photo, ...facts } = juteFacts("meander", data, { w: 1200, h: 1600 }, [4, 8], "প্রাকৃতিক পাটের রঙ");
const size = (b: typeof inner, n: number) => { const o = baseSize(b, n); return `${cm(o.length)} × ${cm(o.width)}`; };
const per = (b: typeof inner, from: number, to: number) => upTo(baseCm(from, to, cordStraight(b)) / 100);
const total = `${cm(LONG)} × ${cm(2 * RAD)}`;
const four = [M.dia("disc", "ছোট কয়েলের ব্যাস", D, 9, "প্রতিটি কয়েলের মাঝখান দিয়ে।")];
const base = asPart({ product: "meander", part: "base", what: "ভেতরের ওভাল" }, [
  S("line", "চার কয়েল এক লাইনে রেখে জোড়া দিন", "প্রথম কয়েলের মাঝখান থেকে টানা সোজা দাগে।", ["কাগজে একটি সোজা দাগ টানুন, চার কয়েলের মাঝখান সেই দাগে রাখুন।", "কয়েলগুলো গায়ে গায়ে ছোঁবে, ফাঁক থাকবে না।", "তিন ছোঁয়ার জায়গায় ১ সেমি জিগজ্যাগ দিন, তিনবার।"], "চার কয়েলের মাঝখান এক লাইনে কি না।", `চার গোলের সোজা সারি, লম্বা ${cm(LINEUP + D)}।`, [draw(discRow)], { source: 2, topic: "joining", needs: [{ text: "চারটি কয়েল, কাগজ, স্কেল, পিন" }], dims: [`পুরো লম্বা ${cm(LINEUP + D)}`, `চওড়া ${cm(D)}`], cord: "শেষ মাথাগুলো ভেতরের দিকে, বাইরে নয়।", needle: "দুই কয়েলের ছোঁয়ার জায়গায়, একবার এটিতে একবার ওটিতে।", direction: "সামনে, পেছনে, আবার সামনে।", count: "৩টি জোড়া", mistakes: ["oneside", "weak"] }),
  S("first", "চার কয়েল ঘিরে প্রথম পাক দিন", "এক লম্বা পাশের মাঝখান থেকে।", ["দড়ির তেরছা মাথা মাঝের কয়েল দুটির ছোঁয়ার জায়গায় রাখুন।", "দড়ি সোজা চলবে, শুধু প্রতিটি কয়েলের গা ছোঁবে। কয়েলের মাঝের তিন কোনা ফাঁক খোলা থাকবে।", "যেখানে কয়েল ছোঁয় সেখানে ১ সেমি সেলাই দিন। দুই মাথায় কয়েলের গা ধরে গোল ঘুরুন।"], "দুই লম্বা পাশ সোজা কি না, দড়ি ফাঁকে ঢুকে যায়নি।", "চার কয়েল ঘিরে এক পাকের ওভাল।", [frame("meander", 2), draw(discRow)], { source: 2, topic: "oval", needs: [{ cord: "jute", text: `পাটের দড়ি, এই পাকে ${per(inner, 1, 1)}` }], dims: [`১ পাক শেষে ${size(inner, 1)}`], cord: "কয়েলের বাইরের গায়ে, পাশে সোজা।", needle: "দড়ি আর কয়েলের শেষ পাকের মাঝের খাঁজে, শুধু ছোঁয়ার জায়গায়।", direction: CLOCK, hold: "কাগজে টানা দুটি সমান্তরাল দাগ ধরে সোজা রাখুন।", count: "১ পাক", mistakes: ["ends", "weak"] }),
  ...growSteps({ base: inner, startAt: 2, size: 5, source: 3, frame: frame("meander", 3), fullFirst: false }),
]).map(words([["তলা শেষ", "ভেতরের ওভাল শেষ"]]));
const v = { source: 4, topic: "curves" as const };
const waves = asPart({ product: "meander", part: "waves", what: "ঢেউয়ের ফিতা" }, [
  S("paper", "মেঝেতে কাগজ বিছিয়ে দুই ওভাল আঁকুন", "ভেতরের ওভাল কাগজের মাঝখানে রেখে।", ["৮০ × ৬০ সেমি কাগজ জোড়া দিয়ে মেঝেতে আটকান।", "ভেতরের ওভাল মাঝখানে রেখে চারপাশে দাগ দিন।", `তার ${cm(WAVE.zone)} বাইরে আরেকটি সমান দূরের ওভাল আঁকুন।`], "দুই দাগের মাঝের ফাঁক সব দিকে সমান কি না।", "দুই ওভাল, মাঝে ঢেউয়ের জায়গা।", [draw(paper)], { ...v, needs: [{ text: "বড় কাগজ ৮০ × ৬০ সেমি, পেনসিল, স্কেল" }], dims: [`ফাঁক ${cm(WAVE.zone)}`, `বাইরের দাগ ${cm(LINEUP + 2 * RO)} × ${cm(2 * RO)}`], mistakes: ["oneside"] }),
  S("divide", `ফাঁকটি সমান ${WAVES} ভাগ করুন`, "দুই মাথার মাঝখানের দাগ থেকে।", ["লম্বা ও আড়াআড়ি দাগ টেনে চার ভাগ করুন।", "প্রতি ভাগে পাঁচটি সমান ভাগ করুন।", "প্রতি ভাগে একটি ঢেউ বসবে।"], "চার ভাগেই পাঁচটি করে কি না।", `${WAVES}টি ভাগ, প্রতিটি প্রায় ${cm(PITCH)}।`, [draw(paper)], { ...v, needs: [{ text: "ফিতা, পেনসিল" }], dims: [`মাঝের দাগ বরাবর এক ভাগ ${cm(PITCH)}`], direction: CLOCK, count: `${WAVES}টি ভাগ`, mistakes: ["count"] }),
  S("one", "প্রথম দড়িতে সব ঢেউ বসান", "এক লম্বা পাশের মাঝখানের দাগ থেকে।", ["দড়ি একবার বাইরের দাগের দিকে, একবার ভেতরের ওভালের দিকে গোল করে ঘোরান।", "প্রতি বাঁকে একটি পিন দিন।", `মোট ${WAVES}টি ঢেউ দিয়ে শুরুতে ফিরুন।`], "সব ঢেউ একই উঁচু ও একই চওড়া কি না।", "ভেতরের ওভালের চারপাশে এক দড়ির ঢেউ।", [draw(whole("প্রথম দড়ি", plan({ discs: 4, inner: 20, wave: 1 }))), draw(oneWave)], { ...v, needs: [{ cord: "jute", text: `পাটের দড়ি, চার ঘোরায় ${upTo(waveCm / 100)}` }, { text: "৪০টি পিন" }], dims: [`ঢেউ থেকে ঢেউ ${cm(PITCH)}`], cord: "গোল মাথা, কোনা নয়।", direction: CLOCK, hold: "দড়ি আঙুলে গোল করুন, চেপে ভাঁজ করবেন না।", count: `${WAVES}টি ঢেউ`, mistakes: ["count", "oneside", "ends"] }),
  S("four", "একই ঢেউয়ে মোট চার দড়ি পুরো করুন", "প্রথম দড়ির পাশ থেকে একটানা।", ["দ্বিতীয় দড়ি প্রথমটির গায়ে রেখে একই ঢেউ ধরে ঘুরুন।", "দুই দড়ির মাঝের খাঁজে জিগজ্যাগ দিন। বাঁকে প্রতি ২ সেলাই পর ঘোরান।", "এভাবে মোট চার দড়ি।"], "বাঁকের ভেতরের দড়ি কুঁচকে গেছে কি না।", `চার দড়ির ঢেউ, ফিতা ${cm(WAVE.cords * 0.4)} চওড়া।`, [draw(wavePart), sym("curve")], { ...v, needs: [{ cord: "jute", text: "একই পাটের দড়ি" }], dims: [`ফিতা ${cm(WAVE.cords * 0.4)} চওড়া`, `ঢেউয়ের পুরো উচ্চতা ${cm(WAVE.zone)}`], cord: "আগের দড়ির গায়ে, এক স্তরে।", needle: "পাশের দুই দড়ির মাঝের খাঁজে।", direction: CLOCK, hold: "বাঁক সরু। মেশিনে না হলে হাতে প্রতি ১ সেমিতে একটি ফোঁড় দিন।", count: "৪ দড়ি", mistakes: ["miss", "gap", "bulky"] }),
]);
const inTicks = ticks(touch("in"), 0.7, 0.28), outTicks = ticks(touch("out"), 0.7, 0.28);
const j = { source: 4, topic: "joining" as const };
const attach = assembly("meander", "ঢেউ ও দুই ওভালের জোড়া", [
  S("inner", "ভেতরের বাঁকগুলো ওভালে আটকান", "এক লম্বা পাশের মাঝখানের বাঁক থেকে।", ["ঢেউ কাগজের দাগে বসিয়ে রাখুন।", "প্রতি ভেতরের বাঁক যেখানে ওভাল ছোঁয় সেখানে ১ সেমি জিগজ্যাগ দিন, তিনবার।", "সুচ তুলে পরের বাঁকে যান।"], "কোনো বাঁক ওভাল থেকে দূরে কি না।", "সব ভেতরের বাঁক ওভালে আটকানো।", [draw(zoom("লাল দাগ: ভেতরের বাঁকের জোড়া", plan({ inner: 20, wave: 4 }) + inTicks)), frame("meander", 4)], { ...j, needs: [{ text: "শক্ত সুতা, মোটা হাতের সুচ" }], dims: ["প্রতি জোড়া ১ সেমি"], cord: "বাঁকের মাথা ওভালের শেষ দড়ির গায়ে।", needle: "একবার ওভালের শেষ দড়িতে, একবার বাঁকের দড়িতে।", direction: CLOCK, hold: "রাগ বড়, বাঁ পাশে টেবিলে ভর দিয়ে রাখুন।", count: `${WAVES}টি জোড়া`, warning: "মেশিনের ভেতরে জায়গা না হলে সব জোড়া হাতে দিন, প্রতিটিতে ৫টি ফোঁড়।", mistakes: ["weak", "miss"] }),
]);
const borderStage = (s: Step): Step => ({ ...s, stage: "assembly" });
const border = asPart({ product: "meander", part: "border", what: "বাইরের কিনারা" }, [
  S("first", "প্রথম পাক ঢেউয়ের মাথায় আটকান", "এক লম্বা পাশের মাঝখান থেকে।", ["দড়ির তেরছা মাথা বাইরের দাগের ঠিক বাইরে রাখুন।", "দাগ ধরে ওভাল হয়ে ঘুরুন, প্রতি ঢেউয়ের মাথা ছুঁয়ে।", "প্রতি মাথায় ১ সেমি জিগজ্যাগ দিন, তিনবার।"], "দড়ি ঢেউয়ের ফাঁকে ভেতরে ঢুকে গেছে কি না।", "সব ঢেউ এক পাক দড়িতে ঘেরা।", [draw(zoom("লাল দাগ: বাইরের বাঁকের জোড়া", plan({ inner: 20, wave: 4, border: 1 }) + outTicks))], { source: 5, topic: "joining", needs: [{ cord: "jute", text: `পাটের দড়ি, এই পাকে ${per(outer, 1, 1)}` }], dims: [`১ পাক শেষে ${size(outer, 1)}`], cord: "ঢেউয়ের মাথার বাইরের গায়ে, দাগ ধরে।", needle: "একবার ঢেউয়ের মাথায়, একবার নতুন দড়িতে।", direction: CLOCK, hold: "দুই লম্বা পাশে সোজা, দুই মাথায় ধীরে গোল।", count: `${WAVES}টি জোড়া, ১ পাক`, mistakes: ["weak", "ends"] }),
  ...growSteps({ base: outer, startAt: 2, size: 5, source: 5, frame: frame("meander", 6), fullFirst: false }).map((s, i, all) => (i === all.length - 1 ? { ...s, source: 6 } : s)),
]).map(words([["তলা শেষ", "বাইরের কিনারা শেষ"]])).map(borderStage);
const end = discEnd({ product: "meander", part: "border", what: "বাইরের কিনারা" }, { cord: "jute", source: 6, size: `পুরো রাগ ${total}`, done: "কিনারা একটানা, কোনো ধাপ নেই।" }).map(borderStage);
const after = assembly("meander", "কাগজ খোলা", [
  S("lift", "কাগজ খুলে সব জোড়া টেনে দেখুন", "রাগের উল্টো পিঠে, এক মাথা থেকে।", ["রাগ উল্টে কাগজ ছিঁড়ে তুলুন।", "প্রতি ঢেউয়ে আঙুল দিয়ে চাপ দিন।", "ঢিলা জায়গায় উল্টো পিঠ থেকে পাঁচটি ফোঁড় দিন।"], "কোন ঢেউ নড়ে।", "ঢেউয়ের দুই পাশের সব জোড়া শক্ত।", [draw(whole("দুই পাশের সব জোড়া", plan({ discs: 4, inner: 20, wave: 4, border: BORDER }) + inTicks + outTicks)), frame("meander", 6)], { source: 6, topic: "quality", needs: [{ text: "ছোট কাঁচি, মোটা সুচ, শক্ত সুতা" }], count: `ভেতরে ${WAVES}, বাইরে ${WAVES}`, mistakes: ["weak", "miss"] }),
]);

export const meander: Product = {
  ...facts, name: "Meander Oval Rug", kind: "ওভাল রাগ", groups: ["decor"], levels: ["advanced"], difficulty: "কঠিন", short: "মাঝে চারটি ছোট কয়েল, চারপাশে ঢেউয়ের ফাঁকা সারি ও চওড়া কিনারার প্রাকৃতিক পাটের রাগ।", size: total,
  feasible: "সম্ভব মনে হয়, তবে রাগ বড় ও ভারী। মেশিনের ভেতরে জায়গা না হলে শেষের পাকগুলো কঠিন হবে।",
  explain: ["চারটি ছোট কয়েল এক লাইনে জোড়া।", "তাদের ঘিরে ওভাল পাক, তাতে মাঝের অংশ হয়।", "তার বাইরে চার দড়ির ঢেউ, ফাঁকা জায়গাসহ।", "সবার বাইরে চওড়া ওভাল কিনারা ঢেউগুলো ধরে রাখে।"],
  features: ["এক রঙ, প্রাকৃতিক পাট", `৪টি কয়েল, প্রতিটি ${cm(D)}`, `ভেতরের ওভাল ${bn(20)} পাক, ${size(inner, 20)}`, `${WAVES}টি ঢেউ, ৪ দড়ির ফিতা`, `বাইরের কিনারা ${bn(BORDER)} পাক, ${cm(BORDER * 0.4)} চওড়া`],
  closeUps: [{ step: 3, label: "চার কয়েল ও ওভাল" }, { step: 4, label: "ঢেউয়ের ফিতা" }, { step: 6, label: "পুরো রাগ" }],
  measures: measures([
    { id: "long", label: "পুরো লম্বা", value: cm(LONG), what: "রাগের এক গোল মাথা থেকে অন্য গোল মাথা।", where: "মাঝখান বরাবর, লম্বালম্বি।", tool: "ফিতা", mark: "মেঝেতে সমতল রেখে, টান ছাড়া।", check: "দুই লম্বা পাশ সমান লম্বা।" },
    { id: "wide", label: "পুরো চওড়া", value: cm(2 * RAD), what: "এক লম্বা পাশ থেকে অন্য পাশ।", where: "ঠিক মাঝখানে, আড়াআড়ি।", tool: "ফিতা", mark: "তিন জায়গায় মাপুন।", check: "তিন মাপের পার্থক্য ১.৫ সেমির কম।" },
    ...four,
    { id: "baseL", label: "ভেতরের ওভাল", value: size(inner, 20), what: "ঢেউ শুরু হওয়ার আগের ওভালের লম্বা ও চওড়া।", where: "মাঝখান দিয়ে দুই দিকে।", tool: "ফিতা", mark: "২০ পাক, প্রতি পাকে ০.৮ সেমি বাড়ে।", check: "ঢেউ বসানোর আগে মিলান।" },
    { id: "zone", label: "ঢেউয়ের জায়গা", value: cm(WAVE.zone), what: "ভেতরের ওভাল থেকে বাইরের কিনারা পর্যন্ত ফাঁক।", where: "আট জায়গায়।", tool: "স্কেল", mark: "কাগজের দুই দাগের দূরত্ব।", check: "সব জায়গায় পার্থক্য ০.৫ সেমির কম।" },
    { id: "pitch", label: "ঢেউ থেকে ঢেউ", value: cm(PITCH), what: "পাশাপাশি দুই ঢেউয়ের মাথার দূরত্ব।", where: "ঢেউয়ের মাঝ বরাবর।", tool: "স্কেল", mark: "কাগজের ২০ ভাগ।", check: "প্রতি চার ভাগে পাঁচটি ঢেউ।" },
    { id: "border", label: "বাইরের কিনারার চওড়া", value: cm(BORDER * 0.4), what: "ঢেউয়ের মাথা থেকে রাগের শেষ।", where: "চার দিকে।", tool: "স্কেল", mark: `${bn(BORDER)} পাক × ০.৪ সেমি।`, check: "চারদিকে সমান।" },
  ]),
  base: inner, walls: [], baseName: "ভেতরের ওভাল", cordOrder: ["প্রথমে চারটি ছোট কয়েল।", "তারপর ভেতরের ওভাল, একটানা।", "আলাদা দড়িতে ঢেউ।", `শেষে বাইরের কিনারা, সবচেয়ে বেশি দড়ি লাগে।`],
  components: [
    { id: "disc", name: "Four small coils", nameBn: "চারটি ছোট কয়েল", count: "৪টি", disc: DISC, preview: { k: "coil", base: DISC, from: 1, to: 9 }, dims: [`প্রতিটির ব্যাস ${cm(D)}`, "৯ পাক"], cords: cordsIn(data, /^চারটি/), start: "ঠিক মাঝখান থেকে।", position: "গায়ে গায়ে, সমতল।", direction: CLOCK, checkpoints: [3, 6, 9].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "notround"], inspect: ["চারটি একই মাপের", "টেবিলে সমতল"] },
    { id: "base", name: "Inner oval", nameBn: "ভেতরের ওভাল", preview: { k: "part", product: "meander", index: 1 }, dims: [size(inner, 20), "২০ পাক"], cords: cordsIn(data, /^ভেতরের/), start: "এক লম্বা পাশের মাঝখান থেকে।", position: "প্রথম পাক কয়েলের গায়ে, পরের পাক আগের পাকের গায়ে।", direction: CLOCK, checkpoints: [1, 5, 10, 15, 20].map((n) => `${bn(n)} পাক: ${size(inner, n)}`), mistakes: ["ends", "bowl", "wave", "gap"], inspect: ["দুই লম্বা পাশ সোজা", "দুই মাথা সমান গোল"] },
    { id: "waves", name: "Wavy band", nameBn: "ঢেউয়ের ফিতা", preview: { k: "part", product: "meander", index: 2 }, dims: [`${WAVES}টি ঢেউ`, `ফিতা ${cm(WAVE.cords * 0.4)} চওড়া`, `ঢেউয়ের উচ্চতা ${cm(WAVE.zone)}`], cords: cordsIn(data, /^ঢেউয়ের/), start: "এক লম্বা পাশের মাঝখানের দাগ থেকে।", position: "ভেতরের বাঁক ওভালে, বাইরের বাঁক বাইরের দাগে।", direction: CLOCK, checkpoints: ["প্রতি চার ভাগে ৫টি ঢেউ", "৪ দড়ি পাশাপাশি"], mistakes: ["count", "oneside", "gap"], inspect: ["সব ঢেউ একই মাপের", "গোল বাঁক, কোনা নেই"] },
    { id: "border", name: "Outer oval border", nameBn: "বাইরের কিনারা", preview: { k: "part", product: "meander", index: 3 }, dims: [`${bn(BORDER)} পাক, চওড়া ${cm(BORDER * 0.4)}`, total], cords: cordsIn(data, /^বাইরের/), cordNote: "এই অংশের ধাপ জোড়া দেওয়ার পর্বে, কারণ এটি সরাসরি ঢেউয়ের মাথায় সেলাই হয়।", start: "এক লম্বা পাশের মাঝখান থেকে।", position: "প্রথম পাক ঢেউয়ের মাথায়, পরের পাক আগের পাকের গায়ে।", direction: CLOCK, checkpoints: [1, 6, 11, 16, 22].map((n) => `${bn(n)} পাক: ${size(outer, n)}`), mistakes: ["bowl", "wave", "ends", "miss"], inspect: ["কিনারা মেঝেতে লেগে থাকে", "চওড়া চারদিকে সমান"] },
  ],
  assemblyNote: "ঢেউ শুধু বাঁকের মাথায় আটকানো। তাই কাগজের ওপর রেখেই দুই পাশ সেলাই করুন। বাইরের কিনারার পাঁচ পাক না হওয়া পর্যন্ত কাগজ খুলবেন না।",
  tools: [...juteTools, { id: "paper", title: "বড় কাগজ, ৮০ × ৬০ সেমি", detail: "খবরের কাগজ জোড়া দিয়েও হবে" }, { id: "pins", title: "৪০টি পিন", detail: "ঢেউ ধরে রাখতে" }, { id: "under", title: "পিছল-রোধক মাদুর", detail: "রাগের নিচে দেওয়ার জন্য" }],
  origin: { photo, seen: ["এক রঙের পাটের ওভাল রাগ।", "মাঝে এক লাইনে চারটি কয়েল।", "ওভালের চারপাশে ঢেউয়ের ফাঁকা সারি।", "সবার বাইরে চওড়া কিনারা।", "এক কোণে পাতা ও ফুলের সাজ।"], changed: ["ছবির দড়ি মোটা মনে হয়। ৪ মিমি দড়িতে একই অনুপাত রাখতে পাক বেশি।", "পাতা ও ফুল পাটের নয়, তাই গাইডে নেই। মেঝেতে ব্যবহার করলে না দেওয়াই ভালো।"], unknown: ["আসল মাপ ও দড়ির মোটা।", "ঢেউয়ের ঠিক সংখ্যা।", "ঢেউ কীভাবে জোড়া।", "উল্টো পিঠ।"] },
  steps: juteSteps([
    ...juteCord("meander", ["jute"], "পুরো রাগ এক রঙের। একই বান্ডিলের দড়ি আগে গুনে নিন, পরে রঙ একটু আলাদা হতে পারে।", { jute: "চার কয়েল, ওভাল, ঢেউ ও কিনারা।" }),
    ...juteMachine({ double: false, big: `রাগ ${cm(2 * RAD)} চওড়া হবে। সব সময় বড় অংশ মেশিনের বাঁ পাশে রাখুন, ডান পাশে শুধু নতুন দড়ি।` }),
    ...juteTechnique("jute", null, [{ id: "wave", title: "দুটি ঢেউয়ের ছোট নমুনা বানান", making: "ঢেউয়ের নমুনা", start: "ছয় সারির নমুনার লম্বা পাশ থেকে।", action: ["নমুনার পাশে চার দড়িতে দুটি ঢেউ বসান।", "ভেতরের বাঁক সেলাই করুন, বাইরে দুটি সোজা সারি দিন।", "টেনে দেখুন ঢেউ খুলে যায় কি না।"], needs: [{ cord: "jute", text: "পাটের দড়ি প্রায় ১.৮ মিটার" }, { text: "কাগজ, পিন" }], dims: [`ঢেউ থেকে ঢেউ ${cm(PITCH)}`], needle: "বাঁকের মাথা আর সোজা সারির মাঝে।", direction: "বাঁ থেকে ডানে।", hold: "কাগজসহ ধরে।", count: "২টি ঢেউ", look: "সরু বাঁকে দড়ির আঁশ ভাঙে কি না।", result: "ঢেউ দুই পাশে শক্ত, টানলে খোলে না।", mistakes: ["weak", "bulky"], diagrams: [draw(oneWave)], topic: "curves", status: "prototype" }]),
    ...roundBase({ product: "meander", part: "disc", what: "ছোট কয়েল", base: DISC, frames: false, src: { start: 1, first: 1, grow: 1 } }).map(words([["তলা শেষ", "কয়েল শেষ"]])),
    ...discEnd({ product: "meander", part: "disc", what: "ছোট কয়েল" }, { cord: "jute", source: 1, size: `ব্যাস ${cm(D)}`, done: "সমতল গোল, বাইরের কিনারায় ধাপ নেই।", copies: 4, each: baseCm(1, 9, 0) / 100 }),
    ...base, ...waves, ...attach, ...border, ...end, ...after,
    ...juteFinish({ source: 6, shape: [pressStep("রাগটি", 6)], light: "ঢেউয়ের পাশের ও কয়েলের পাশের খোলা জায়গা নকশার অংশ। শুধু পাশাপাশি পাকের মাঝের ফাঁক খুঁজুন।", symmetry: { title: "লম্বা, চওড়া ও কিনারা মিলান", action: ["মেঝেতে সমতল রেখে লম্বা মাপুন।", "চওড়া তিন জায়গায় মাপুন।", "কিনারার চওড়া চার দিকে মাপুন।"], dims: [total, `কিনারা ${cm(BORDER * 0.4)}`], diagram: draw(data.views[0]), result: "দুই মাথা সমান গোল, কিনারা চারদিকে সমান।" } }),
  ]),
  extraChecks: [{ id: "waves", title: `${WAVES}টি ঢেউ সমান ও শক্ত`, detail: "প্রতি ঢেউয়ের দুই মাথা আটকানো" }, { id: "discs", title: "চার কয়েল এক লাইনে", detail: "মাঝখান সোজা দাগে" }, { id: "slip", title: "নিচে পিছল-রোধক মাদুর আছে", detail: "মাদুর ছাড়া মেঝেতে পা দেবেন না" }],
};
