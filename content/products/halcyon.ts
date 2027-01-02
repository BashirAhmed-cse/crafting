import { bn, cm } from "@/lib/bn";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { assemblySteps, because, CLOCK, closeDisc, coil, coilCard, cottonSteps, draw, facts, frame, gauge, photo, plan, S } from "../new/cot-guide";
import { upTo } from "../new/exact";
import { all, border, disc, DISC, halcyon as data, inner, laid, lap1, lap2, lapCm, lapSew, middle, N, outer, paper, R1, R2, R3, ring, ringFirst, TOTAL, WAVES } from "../new/halcyon";
import { discSteps, openCard, PAPER_TOOLS, paperStep, ringCard, ringEnd, ringSteps, tearStep } from "../new/rug-guide";
import type { Product } from "../types";

const f = facts("halcyon", data, [5, 9], all), p = { product: "halcyon" as const, part: "base", what: "মাঝের গোল" }, rg = { product: "halcyon" as const, part: "ring", what: "ভরাট বেড়" }, e = { product: "halcyon" as const, part: "border", what: "বাইরের কিনারা" };
const X = bn(WAVES * 2);
export const halcyon: Product = {
  ...f, tools: [...f.tools, ...PAPER_TOOLS("১১০ × ১১০ সেমি", "৬০টি")], name: "Halcyon Lattice Disc Rug", kind: "গোল রাগ, জালি ও চাকতি", groups: ["decor"], levels: ["advanced"], difficulty: "কঠিন, খুব বড়", short: "বালি-বাদামি গোল রাগ। মাঝে জালির বলয়, তার বাইরে ২১টি চাকতির বলয় আর চওড়া কিনারা।", size: `ব্যাস ${cm(TOTAL)}`,
  feasible: "সম্ভব মনে হয়, কিন্তু পাঁচটি আলাদা বলয় একটির পর একটি জুড়তে হয়। জালির মোড় হাতে সেলাই করতে হবে।",
  explain: ["মাঝে ছোট ভরাট গোল।", "তার বাইরে এক কর্ডের জালি, দুই পাক আড়াআড়ি।", "তারপর ভরাট বেড়, চাকতির বলয় ও চওড়া কিনারা।"],
  features: ["এক রঙ: বালি-বাদামি", `জালিতে ${X}টি মোড়`, "২১টি সমান চাকতি", "দুটি ফাঁকা বলয়, তিনটি ভরাট অংশ"],
  closeUps: [{ step: 3, label: "জালির মোড়" }, { step: 5, label: "চাকতির বলয়" }, { step: 6, label: "কিনারার শুরু" }],
  plan: plan(11, ["sample", "machine"], "বসার ঘরে কফি টেবিলের নিচে বা সোফার সামনে।", "আগে শুধু মাঝের গোল, জালি আর ভরাট বেড়ের তিন পাক বানান। ২৭ সেমির এই নমুনাই একটি টেবিল ম্যাট হয়।", "চাকতির রাগ ও বড় ওভাল রাগ শেষ করার পর ধরুন। এখানে দুটিরই কাজ আছে, সাথে জালি।", ["জালিতে একটি কর্ড, দুই পাকে মাঝের গোল ঘিরে ঘোরে।"]),
  measures: because(measures([M.dia("total", "পুরো ব্যাস", TOTAL, null, "রাগের মাঝখান দিয়ে।"), M.dia("base", "মাঝের গোলের ব্যাস", 2 * R1, 22, "জালি শুরুর আগে পর্যন্ত।"),
    gauge("lattice", "জালির চওড়া", cm(R2 - R1), "মাঝের গোল থেকে ভরাট বেড় পর্যন্ত।", "আট জায়গায়।", "স্কেল", "কাগজের প্রথম ও দ্বিতীয় দাগ।", "পার্থক্য ০.৩ সেমির কম।"), M.dia("ring", "ভরাট বেড়ের বাইরের ব্যাস", 2 * R3, 38, "মাঝখান দিয়ে।"), M.dia("disc", "একটি চাকতির ব্যাস", DISC, 12, "চাকতির মাঝখান দিয়ে।"), gauge("border", "কিনারার চওড়া", cm(12.8), "চাকতির মাথা থেকে রাগের শেষ।", "চার দিকে।", "স্কেল", "৩২ পাক।", "চারদিকে সমান।")]),
  { total: "দুই আসনের সোফার সামনে মানায়। ছবির রাগ আরও বড় হতে পারে, কিন্তু বাড়ির মেশিনে এর বেশি ঘোরানো কঠিন।", base: "ছবিতে মাঝের গোল পুরো রাগের প্রায় ছয় ভাগের এক ভাগ।", lattice: "এর কম হলে কর্ডের বাঁক খুব ছোট হয়।", ring: "জালি ধরে রাখতে চওড়া ভরাট অংশ দরকার।", disc: "এই মাপে ২১টি চাকতি ঠিক গায়ে গায়ে ঘুরে আসে।", border: "ছবিতে কিনারা চওড়া। ভারী কিনারা রাগ মেঝেতে চেপে রাখে।" }),
  base: middle, baseName: "মাঝের গোল", walls: [], cordOrder: ["মাঝের ২২ পাক।", `জালির জন্য আলাদা একটানা ${upTo((2 * lapCm) / 100)}।`, "ভরাট বেড়, ৩৮ পাক।", "২১টি চাকতি।", "বাইরের কিনারা, ৩২ পাক।"],
  components: [
    coilCard(data, { id: "base", name: "Coiled centre", nameBn: "মাঝের গোল", base: middle, row: /^মাঝের/, inspect: ["গোল ও সমতল"] }),
    openCard(data, { id: "lattice", name: "Crossed open ring", nameBn: "জালির বলয়", preview: { k: "part", product: "halcyon", index: 1 }, dims: [`চওড়া ${cm(R2 - R1)}`, `২ পাক, প্রতিটিতে ${bn(WAVES)}টি ঢেউ`], row: /^জালির/, start: "পেছনের দাগে, মাঝের গোলের গা থেকে।", position: "প্রথম পাক নিচে, দ্বিতীয় পাক ওপরে।", direction: CLOCK, checkpoints: [`প্রতি পাকে ${bn(WAVES)}টি ঢেউ`, `${X}টি মোড়`], mistakes: ["count", "oneside", "bulky"], inspect: ["মোড়গুলো এক গোল দাগে", "সব মাথা দুই দিকে আটকানো"] }),
    ringCard(data, { id: "ring", name: "Solid ring", nameBn: "ভরাট বেড়", base: ring, row: /^ভরাট/, index: 2, product: "halcyon", heads: "জালির মাথায়", inspect: ["বাটির মতো ওঠেনি"] }),
    coilCard(data, { id: "disc", name: "Small discs", nameBn: "ছোট চাকতি", base: disc, disc: true, count: "২১টি", row: /^ছোট/, inspect: ["সব একই মাপের"] }),
    ringCard(data, { id: "border", name: "Wide border", nameBn: "বাইরের কিনারা", base: border, row: /^বাইরের/, index: 4, product: "halcyon", heads: "চাকতির মাথায়", inspect: ["ঢেউ নেই", "প্রতি চাকতি আটকানো"] }),
  ],
  assemblyNote: "ভেতর থেকে বাইরে একটির পর একটি বলয় জুড়বেন। কোনো বলয় সমতল না হলে পরেরটি শুরু করবেন না।",
  origin: { photo: photo("halcyon"), seen: ["বালি-বাদামি রঙের বড় গোল রাগ।", "মাঝের গোলের বাইরে আড়াআড়ি কর্ডের জালি।", "ভরাট বেড়, তার বাইরে চাকতির বলয়, শেষে চওড়া কিনারা।"], changed: ["জালির ঢেউ ছবির চেয়ে কম ও বড়।", "চাকতি ২১টি, যাতে গায়ে গায়ে বসে।", "মোটা কর্ডের বদলে ৪ মিমি কর্ড, তাই পাক বেশি।"], unknown: ["আসল মাপ।", "জালি কীভাবে গাঁথা।", "নিচের পিঠ।"] },
  steps: cottonSteps([
    ...cordSteps("halcyon", ["tan"], "পুরো রাগ এক রঙের, সব কর্ড একবারে কিনুন।", { tan: "পাঁচটি অংশই। জালির কর্ড আলাদা রাখুন, জোড়া যেন না থাকে।" }),
    ...machineSteps({ double: true }), ...techniqueSteps([]),
    ...coil({ ...p, base: middle, name: "মাঝের গোল", src: { start: 1, first: 1, grow: 1 } }),
    ...closeDisc(p, { cord: "tan", source: 1, size: `ব্যাস ${cm(2 * R1)}`, done: "মাঝের গোল শেষ।" }),
    ...discSteps({ product: "halcyon", part: "disc", what: "ছোট চাকতি" }, disc, { source: 5, copies: N }),
    ...assemblySteps("halcyon", "জালির বলয়", [
      paperStep({ source: 2, sheet: "১১০ × ১১০ সেমি", draw: [`সুতা ধরে ${cm(R1)}, ${cm(R2)}, ${cm(R3)}, ${cm(R3 + DISC)} ও ${cm(TOTAL / 2)} ব্যাসার্ধে পাঁচটি গোল আঁকুন।`], divide: `প্রথম দুই দাগের মাঝের জায়গা সমান ${X} ভাগ করুন।`, dims: [`জালির জায়গা ${cm(R2 - R1)}`, `পুরো ${cm(TOTAL)}`], diagram: draw(paper), result: "পাঁচ গোল, জালির ভাগ ও চাকতির জায়গা।" }),
      S("lap1", "জালির প্রথম পাক বসান", "পেছনের দাগে, দ্বিতীয় গোল দাগ থেকে।", ["মাঝের গোল কাগজে পিন দিন।", "কর্ড এক দাগে বাইরে, পরের দাগে ভেতরে নিয়ে ঢেউ বানান।", `${bn(WAVES)}টি ঢেউ দিয়ে পেছনের দাগে ফিরুন, কাটবেন না।`], "ঢেউয়ের মাথা গোল, কোনা নয়।", `এক পাকে ${bn(WAVES)}টি সমান ঢেউ।`, [draw(lap1), frame("halcyon", 2)], { source: 2, topic: "curves", needs: [{ cord: "tan", text: `কর্ড, দুই পাকে ${upTo((2 * lapCm) / 100)}` }, { text: "২৮টি পিন" }], dims: [`এক পাকে প্রায় ${cm(lapCm)} কর্ড`], cord: "ভেতরের মাথা গোলের গায়ে, বাইরের মাথা দ্বিতীয় দাগে।", direction: CLOCK, count: `${bn(WAVES)}টি ঢেউ`, mistakes: ["count", "ends"] }),
      S("lap2", "দ্বিতীয় পাক আধা ঢেউ সরিয়ে দিন", "প্রথম পাকের শেষ থেকে, না কেটে।", ["যে দাগে প্রথম কর্ড বাইরে গেছে, সেখানে এবার ভেতরে যান।", "প্রতি মোড়ে নতুন কর্ড পুরোনোটির ওপর দিয়ে যাবে।", "শুরুতে ফিরে কাটুন, দুই মাথা গোলের গায়ে লুকান।"], `মোড় ${X}টি, সব এক গোল দাগে।`, "আড়াআড়ি কর্ডের সমান জালি।", [draw(lap2), frame("halcyon", 3)], { source: 3, topic: "curves", needs: [{ text: "একই কর্ড, পিন, কাঁচি" }], direction: CLOCK, count: `${X}টি মোড়`, mistakes: ["count", "oneside"] }),
      S("tack", `${X}টি মোড় হাতে সেলাই করুন`, "পেছনের দাগের মোড় থেকে।", ["মোটা সুচে দুই কর্ড ধরে আড়াআড়ি দুটি ফোঁড় দিন।", "সুতা টেনে মোড় চ্যাপটা করুন।", "প্রতি মোড়ে আলাদা গিঁট দিন, উল্টো পিঠে।"], "মোড়ে আঙুল দিলে কর্ড সরে কি না।", "মোড়গুলো আর নড়ে না।", [draw(lap2)], { source: 3, topic: "joining", needs: [{ text: "মোটা হাতের সুচ, শক্ত সুতা" }], needle: "ওপরের কর্ডের পাশ দিয়ে নেমে নিচের কর্ডের ভেতর দিয়ে।", count: `${X}টি মোড়, প্রতিটিতে ২ ফোঁড়`, warning: "মোড়ে দুই স্তর। মেশিনে সুচ ভাঙতে পারে, তাই হাতে।", mistakes: ["weak"] }),
      S("inner", `জালির ${X}টি ভেতরের মাথা গোলে আটকান`, "পেছনের দাগের মাথা থেকে।", ["প্রতি মাথায় প্রায় ০.৭ সেমি জিগজ্যাগ দিন, তিনবার।", "সুচ তুলে পরের মাথায় যান।"], "উল্টো পিঠে দুই কর্ডই ধরা পড়েছে কি না।", "জালি মাঝের গোলে আটকানো।", [draw(lapSew)], { source: 3, topic: "joining", needs: [{ text: "মেলানো সুতা" }], dims: ["প্রতি মাথায় ০.৭ সেমি"], needle: "একবার গোলের শেষ কর্ডে, একবার ঢেউয়ের মাথায়।", direction: CLOCK, count: `${bn(WAVES)}টি প্রথম পাকের, ${bn(WAVES)}টি দ্বিতীয় পাকের`, mistakes: ["miss", "weak"] }),
    ]),
    ...ringSteps(rg, ring, { source: 4, later: 4, heads: `জালির ${X}টি মাথায়`, count: WAVES * 2, first: draw(ringFirst), frame: frame("halcyon", 4), seam: "০.৭ সেমি", size: 6 }),
    ...ringEnd(rg, ring, 4, "ভরাট বেড় শেষ, এখন রাগের ব্যাস ৫৫.২ সেমি।"),
    ...assemblySteps("halcyon", "চাকতির বলয়", [
      S("lay", "২১টি চাকতি বেড়ের চারপাশে সাজান", "পেছনের ১ নম্বর দাগ থেকে।", ["কাগজের তৃতীয় ও চতুর্থ দাগের মাঝে চাকতি বসান।", "প্রতি চাকতিতে দুটি পিন দিন।", "শেষ ফাঁক বেশি বা কম হলে সবগুলো একটু করে সরান।"], "চাকতিগুলো গায়ে গায়ে কি না।", "২১টি চাকতির সমান বলয়।", [draw(laid), frame("halcyon", 5)], { source: 5, topic: "joining", needs: [{ text: "২১টি চাকতি, ৪২টি পিন" }], count: "২১টি", mistakes: ["count", "oneside"] }),
      S("discs", "চাকতি বেড়ের সাথে আর নিজেদের সাথে আটকান", "১ নম্বর চাকতির ভেতরের ছোঁয়া থেকে।", ["বেড় ছোঁয়ার জায়গায় ১.৬ সেমি জিগজ্যাগ দিন, তিনবার।", "পাশের চাকতির ছোঁয়ায় ১.২ সেমি দিন, তিনবার।"], "কোনো চাকতি কাত কি না।", "চাকতির বলয় শক্ত।", [draw(inner)], { source: 5, topic: "joining", needs: [{ text: "মেলানো সুতা" }], dims: ["বেড়ে ১.৬ সেমি", "পাশে ১.২ সেমি"], needle: "দুই কিনারার কর্ডের মাঝে।", count: "৪২টি জোড়া", mistakes: ["weak", "miss"] }),
    ]).map((s) => ({ ...s, id: s.id.replace("attach-", "attach-disc-") })),
    ...ringSteps(e, border, { source: 6, later: 7, heads: "২১টি চাকতির মাথায়", count: N, first: draw(outer), frame: frame("halcyon", 7), seam: "১.৬ সেমি", size: 6, note: "রাগ এখন ৭৪ সেমি চওড়া। বাঁ পাশে সমান উঁচু টেবিল রাখুন, রাগ যেন ঝুলে না টানে।" }),
    ...ringEnd(e, border, 7, "কিনারা মসৃণ।"),
    ...assemblySteps("halcyon", "কাগজ খোলা", [tearStep(7, { k: "view", product: "halcyon", index: 2 }, "জালি ও চাকতির প্রতিটি মাথা আলতো টেনে দেখুন।")]),
    ...finishSteps({ source: 7, shape: [ironStep("রাগ", 7)], symmetry: { title: "ব্যাস চার দিকে মিলান", action: ["রাগের মাঝখান দিয়ে চার দিকে ব্যাস মাপুন।", "দুটি ফাঁকা বলয়ের চওড়া আট জায়গায় দেখুন।"], dims: [`ব্যাস ${cm(TOTAL)}`, `জালি ${cm(R2 - R1)}, চাকতি ${cm(DISC)}`], diagram: { k: "view", product: "halcyon", index: 0 }, result: "চার মাপের পার্থক্য ১.৫ সেমির কম।", mistakes: ["notround", "wave"] } }),
  ]),
  extraChecks: [{ id: "lattice", title: "জালির সব মোড় শক্ত", detail: `${X}টি মোড়, আঙুলে সরিয়ে দেখুন` }, { id: "discs", title: "২১টি চাকতি আটকানো", detail: "ভেতরে, বাইরে ও দুই পাশে" }, { id: "slip", title: "নিচে পিছল-রোধক মাদুর", detail: "মাদুর ছাড়া মেঝেতে পা দেবেন না" }],
};
