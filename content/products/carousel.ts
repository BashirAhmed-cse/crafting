import { bn, cm } from "@/lib/bn";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { carousel as data, carouselArt, DISC, discD, discM, joins, laid, middle, N, paper, R, stripes, TOTAL, TURNS } from "../new/carousel";
import { assemblySteps, because, closeDisc, coil, coilCard, cottonSteps, draw, edgeEnd, facts, frame, gauge, nextCoil, photo, plan, S } from "../new/cot-guide";
import { discSteps, PAPER_TOOLS, paperStep, tearStep } from "../new/rug-guide";
import type { Product } from "../types";

const f = facts("carousel", data, [2, 4], carouselArt), p = { product: "carousel" as const, part: "base", what: "মাঝের গোল" }, each = Math.PI * 0.4 * 19 * 19 / 100;
export const carousel: Product = {
  ...f, tools: [...f.tools, ...PAPER_TOOLS("১০০ × ১০০ সেমি", "৪৮টি")], name: "Carousel Disc-Edge Rug", kind: "গোল রাগ, চাকতির কিনারা", groups: ["decor"], levels: ["intermediate"], difficulty: "মাঝারি", short: "মাস্টার্ড ও ডেনিম নীল ডোরার গোল রাগ। চারপাশে ১৬টি চাকতি, হলুদ ও নীল পালা করে।", size: `ব্যাস ${cm(TOTAL)}`,
  feasible: "সম্ভব মনে হয়। সব টুকরা সমতল গোল। পরীক্ষা দরকার শুধু চাকতির ছোট জোড়াগুলোর।",
  explain: ["মাঝখানে একটি বড় গোল, প্রতি ৫ পাকে রঙ বদলায়।", "কিনারায় ১৬টি আলাদা চাকতি, গোলের গা ছুঁয়ে।", "চাকতির মাঝের ফাঁক খোলা থাকে, সেটাই নকশা।"],
  features: ["ছবির দুই রঙ: মাস্টার্ড ও ডেনিম নীল", "৮টি হলুদ ও ৮টি নীল চাকতি", "ছোট চাকতিতে বাকি কর্ড কাজে লাগে", "এক কর্ড পুরু, সমতল"],
  closeUps: [{ step: 2, label: "রঙের ডোরা" }, { step: 4, label: "একটি চাকতি" }, { step: 6, label: "চাকতির জোড়া" }],
  plan: plan(6, ["sample", "machine"], "শিশুর ঘর, পড়ার কোণ বা চেয়ারের নিচে।", "দুটি ছোট চাকতি পাশাপাশি ২ সেমি জুড়ে সেলাই করে টেনে দেখুন। খুলে গেলে জোড়া লম্বা করুন।", "ফাঁকা নকশার রাগগুলোর মধ্যে এটি সহজ: বাইরে আর কোনো কিনারা সেলাই করতে হয় না।", ["মাঝের গোলে ১৫ বার রঙ বদল, প্রতিবার জোড়ায় অল্প কর্ড কাটা পড়ে।"]),
  measures: because(measures([M.dia("total", "পুরো ব্যাস", TOTAL, null, "এক চাকতির বাইরের মাথা থেকে উল্টো চাকতির মাথা।"), M.dia("base", "মাঝের গোলের ব্যাস", 2 * R, TURNS, "গোলের মাঝখান দিয়ে।"), M.dia("disc", "একটি চাকতির ব্যাস", DISC, 19, "চাকতির মাঝখান দিয়ে।"),
    gauge("stripe", "একটি ডোরার চওড়া", cm(2), "এক রঙের শুরু থেকে শেষ।", "মাঝখান থেকে বাইরে সোজা।", "স্কেল", "৫ পাক। একদম মাঝেরটি ৪ পাক।", "তিন দিকে সমান।")]),
  { total: "একটি চেয়ার বা পড়ার কোণের সামনে মানায়।", base: `এই মাপে ${bn(N)}টি চাকতি ঠিক গায়ে গায়ে ঘুরে আসে।`, disc: "ছবিতে চাকতি মাঝের গোলের প্রায় চার ভাগের এক ভাগ।", stripe: "ছবির ডোরার অনুপাতের কাছে। এর চেয়ে সরু হলে রঙ বদল আরও বেশি।" }),
  base: middle, baseName: "মাঝের গোল", walls: [], cordOrder: ["মাঝের ৪ পাক মাস্টার্ড।", "তারপর প্রতি ৫ পাকে একবার নীল, একবার মাস্টার্ড।", "শেষ ৫ পাক নীল।", "আলাদা করে ৮টি নীল ও ৮টি মাস্টার্ড চাকতি।"],
  components: [
    coilCard(data, { id: "base", name: "Striped centre", nameBn: "ডোরা মাঝের গোল", base: middle, row: /^মাঝের/, inspect: ["সব রঙের জোড়া একই রেখায়", "টেবিলে সমতল"] }),
    coilCard(data, { id: "discd", name: "Denim discs", nameBn: "ডেনিম নীল চাকতি", base: discD, disc: true, count: "৮টি", row: /^ডেনিম/, inspect: ["সব একই মাপের", "গোল, চ্যাপ্টা নয়"] }),
    coilCard(data, { id: "discm", name: "Mustard discs", nameBn: "মাস্টার্ড চাকতি", base: discM, disc: true, count: "৮টি", row: /^মাস্টার্ড/, inspect: ["নীল চাকতির সমান", "টেবিলে সমতল"] }),
  ],
  assemblyNote: "সব চাকতি আগে কাগজে সাজান। শেষ চাকতির জায়গা কম বা বেশি পড়লে সেলাইয়ের আগেই সবগুলো একটু করে সরান।",
  origin: { photo: photo("carousel"), seen: ["গোল রাগ, মাস্টার্ড ও নীল রঙ একসাথে পেঁচানো।", "চারপাশে ১৬টি চাকতি, রঙ পালা করে।", "চাকতিগুলো মাঝের গোলের গা ছুঁয়ে আছে।"], changed: ["পেঁচানো ডোরার বদলে পাশাপাশি গোল বেড়।", "মোটা বিনুনির বদলে ৪ মিমি কর্ড, তাই পাক অনেক বেশি।"], unknown: ["আসল মাপ।", "চাকতিগুলো নিজেদের মধ্যে জোড়া কি না।", "নিচের পিঠ।"] },
  steps: cottonSteps([
    ...cordSteps("carousel", ["mustard", "denim"], "মাঝখান মাস্টার্ড দিয়ে শুরু।", { mustard: "মাঝের ৮টি ডোরা ও ৮টি চাকতি।", denim: "মাঝের ৮টি ডোরা, শেষ কিনারা ও ৮টি চাকতি।" }),
    ...machineSteps({ double: false }), ...techniqueSteps([]),
    ...coil({ ...p, base: middle, name: "মাঝের গোল", src: { start: 1, first: 1, grow: 2, colour: 2, later: 3 } }),
    ...edgeEnd(p, "denim", 3, "মাঝের গোলের", draw(stripes)),
    ...discSteps({ product: "carousel", part: "discd", what: "ডেনিম নীল চাকতি" }, discD, { source: 4, copies: 8 }),
    ...nextCoil({ product: "carousel", part: "discm", what: "মাস্টার্ড চাকতি", name: "মাস্টার্ড চাকতি", like: "নীল চাকতি", base: discM, src: { start: 4, first: 4, grow: 4 }, frames: false }),
    ...closeDisc({ product: "carousel", part: "discm", what: "মাস্টার্ড চাকতি" }, { cord: "mustard", source: 4, size: `ব্যাস ${cm(DISC)}`, done: "নীল চাকতির সমান।", copies: 8, each }),
    ...assemblySteps("carousel", "চাকতির কিনারা", [
      paperStep({ source: 5, sheet: "১০০ × ১০০ সেমি", draw: [`সুতা ধরে ${cm(R)} ব্যাসার্ধে মাঝের গোল আঁকুন।`, `${cm(R + DISC / 2)} ব্যাসার্ধে আরেকটি হালকা গোল আঁকুন। চাকতির মাঝখান এই দাগে বসবে।`], divide: "ভাঁজ করে করে দ্বিতীয় গোলটি সমান ১৬ ভাগ করুন।", dims: [`মাঝের গোল ${cm(2 * R)}`, "চাকতির মাঝখান থেকে মাঝখান ১৫.৩ সেমি"], diagram: draw(paper), result: "মাঝের গোল আর ১৬টি চাকতির জায়গা।" }),
      S("lay", "চাকতিগুলো পালা করে কাগজে সাজান", "পেছনের ১ নম্বর দাগ থেকে।", ["মাঝের গোল কাগজে পিন দিয়ে বসান।", "১ নম্বরে মাস্টার্ড, ২ নম্বরে নীল, এভাবে পালা করে বসান।", "প্রতিটি চাকতির শেষ মাথা গোলের দিকে ঘুরিয়ে রাখুন, জোড়ার নিচে ঢাকা পড়বে।"], "একই রঙের দুটি পাশাপাশি পড়েছে কি না।", "১৬টি চাকতি গোলের গা ছুঁয়ে, নিজেরাও গায়ে গায়ে।", [draw(laid), frame("carousel", 5)], { source: 5, topic: "joining", needs: [{ text: "১৬টি চাকতি, ৪৮টি পিন" }], count: "৮টি মাস্টার্ড, ৮টি নীল", mistakes: ["count", "oneside"] }),
      S("inner", "প্রতিটি চাকতি মাঝের গোলে আটকান", "১ নম্বর চাকতির ছোঁয়ার জায়গা থেকে।", ["চাকতি যেখানে গোল ছোঁয়, তার দুই পাশে ১ সেমি করে মোট ২ সেমি জিগজ্যাগ দিন।", "সামনে, পেছনে, আবার সামনে, তিনবার।", "সুচ তুলে পরের চাকতিতে যান।"], "সেলাই দুই কর্ডই ধরেছে কি না।", "১৬টি চাকতি গোলের সাথে আটকানো।", [draw(joins), frame("carousel", 6)], { source: 6, topic: "joining", needs: [{ text: "মেলানো সুতা, ওপরে মাস্টার্ড" }], dims: ["প্রতি জোড়া ২ সেমি, তিনবার"], cord: "দুই কিনারার কর্ড পাশাপাশি।", needle: "একবার গোলের শেষ কর্ডে, একবার চাকতির শেষ কর্ডে।", hold: "রাগের বাকি অংশ বাঁ পাশের টেবিলে।", count: "১৬টি জোড়া", mistakes: ["weak", "miss"] }),
      S("side", "পাশাপাশি চাকতিগুলো একে অন্যের সাথে আটকান", "১ ও ২ নম্বর চাকতির মাঝখান থেকে।", ["দুই চাকতি আঙুলে চেপে গায়ে গায়ে আনুন।", "ছোঁয়ার জায়গায় ২ সেমি জিগজ্যাগ দিন, তিনবার।", "১৬টি জোড়াতেই একই কাজ করুন।"], "কোনো চাকতি উঠে বা মুড়ে আছে কি না।", "চাকতির বলয় আর নড়ে না।", [draw(joins)], { source: 6, topic: "joining", needs: [{ text: "মেলানো সুতা" }], dims: ["প্রতি জোড়া ২ সেমি"], needle: "দুই চাকতির শেষ কর্ডের মাঝে।", count: "১৬টি জোড়া", warning: "ফাঁক ০.৩ সেমির বেশি হলে মেশিনে টানবেন না, মোটা সুচে হাতে ছয়টি ফোঁড় দিন।", mistakes: ["weak"] }),
      tearStep(7, { k: "view", product: "carousel", index: 2 }, "প্রতিটি চাকতি আঙুলে ধরে আলতো বাইরে টানুন।"),
    ]),
    ...finishSteps({ source: 7, shape: [ironStep("রাগ", 7)], symmetry: { title: "ব্যাস চার দিকে মিলান", action: ["উল্টো দুই চাকতির মাথা থেকে মাথা মাপুন।", "চার জোড়া চাকতিতে মাপুন।"], dims: [`ব্যাস ${cm(TOTAL)}`, `মাঝের গোল ${cm(2 * R)}`], diagram: { k: "view", product: "carousel", index: 0 }, result: "চার মাপের পার্থক্য ১ সেমির কম।", mistakes: ["notround", "oneside"] } }),
  ]),
  extraChecks: [{ id: "discs", title: "১৬টি চাকতি শক্ত", detail: "প্রতিটি তিন জায়গায় আটকানো" }, { id: "turn", title: "রঙ পালা করে আছে", detail: "পাশাপাশি দুই চাকতি এক রঙের নয়" }, { id: "slip", title: "নিচে পিছল-রোধক মাদুর", detail: "মাদুর ছাড়া মেঝেতে পা দেবেন না" }],
};
