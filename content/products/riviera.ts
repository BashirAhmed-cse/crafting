import { bn, cm } from "@/lib/bn";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { assemblySteps, because, CLOCK, closeDisc, coil, coilCard, cottonSteps, draw, facts, frame, gauge, photo, plan, S } from "../new/cot-guide";
import { upTo } from "../new/exact";
import { all, border, BORDER, CORDS, first, inner, LONG, middle, N, oneWave, outer, paper, PITCH, RI, riviera as data, STRAIGHT, waveCm, wavePart, WIDE, ZONE } from "../new/riviera";
import { onSteps, openCard, PAPER_TOOLS, paperStep, ringCard, ringEnd, ringSteps, tearStep } from "../new/rug-guide";
import type { Product } from "../types";
import { ovalPractice } from "./oval-bags";

const f = facts("riviera", data, [5, 8], all), p = { product: "riviera" as const, part: "base", what: "মাঝের ওভাল" }, e = { product: "riviera" as const, part: "border", what: "বাইরের কিনারা" };
const size = `${cm(LONG)} × ${cm(WIDE)}`, mid = `${cm(STRAIGHT + 2 * RI)} × ${cm(2 * RI)}`, n = bn(N), w = { source: 3, topic: "curves" as const };
export const riviera: Product = {
  ...f, tools: [...f.tools, ...PAPER_TOOLS("১৩০ × ৭০ সেমি", "৭০টি")], name: "Riviera Wave Rug", kind: "লম্বা ওভাল রাগ, ঢেউ নকশা", groups: ["decor"], levels: ["advanced"], difficulty: "কঠিন, বড়", short: "ধূসর-খাকি রঙের লম্বা ওভাল রাগ। ভরাট মাঝখান আর চওড়া কিনারার মাঝে ঢেউয়ের ফাঁকা নকশা।", size,
  feasible: "সম্ভব মনে হয়। ছবিতে একই ধরনের কর্ডের সমতল রাগ দেখা যায়। কঠিন হলো চার কর্ডের সরু বাঁক।",
  explain: ["মাঝে লম্বা ভরাট ওভাল।", "চার কর্ডের একটি ফিতা ঢেউ খেয়ে তার চারপাশে ঘোরে।", "বাইরে ২৭ পাকের চওড়া কিনারা ঢেউয়ের মাথা ধরে রাখে।"],
  features: ["এক রঙ: ধূসর-খাকি", `${n}টি ঢেউ, চার কর্ড চওড়া`, `কিনারা ${cm(BORDER * 0.4)} চওড়া`, "করিডোর ও খাটের পাশে মানায়"],
  closeUps: [{ step: 3, label: "এক কর্ডের ঢেউ" }, { step: 4, label: "চার কর্ডের ঢেউ" }, { step: 5, label: "কিনারার শুরু" }],
  plan: plan(12, ["sample", "machine"], "করিডোর, খাটের পাশ বা রান্নাঘরের মেঝে।", "চার কর্ডে মাত্র তিনটি ঢেউ বানিয়ে দুই পাশে দুটি করে সোজা সারি সেলাই করুন। বাঁকের ভেতর দিক কুঁচকে গেলে ঢেউ বড় করুন।", "চাকতির চেয়ে ঢেউ সমান রাখা কঠিন, আর রাগও বড়। চাকতির রাগের পর করুন।", ["ঢেউয়ের চার কর্ড একটানা, এক কর্ড চার পাক ঘোরে।"]),
  measures: because(measures([gauge("long", "পুরো লম্বা", cm(LONG), "এক গোল মাথা থেকে অন্য মাথা।", "মাঝ বরাবর।", "ফিতা", "মেঝেতে সমতল রেখে।", "দুই পাশে সমান।"), gauge("wide", "পুরো চওড়া", cm(WIDE), "এক লম্বা পাশ থেকে অন্য পাশ।", "তিন জায়গায়।", "ফিতা", "আড়াআড়ি।", "পার্থক্য ১.৫ সেমির কম।"), M.baseL(STRAIGHT + 2 * RI, 33, STRAIGHT), M.baseW(2 * RI, 33),
    gauge("zone", "ঢেউয়ের জায়গা", cm(ZONE), "মাঝের ওভাল থেকে কিনারা পর্যন্ত ফাঁক।", "আট জায়গায়।", "স্কেল", "কাগজের দুই দাগের দূরত্ব।", "পার্থক্য ০.৫ সেমির কম।"), gauge("pitch", "ঢেউ থেকে ঢেউ", cm(PITCH), "পাশাপাশি দুই বাইরের মাথার দূরত্ব।", "ঢেউয়ের মাঝ বরাবর।", "ফিতা", `পুরো চারপাশ ÷ ${n}।`, "সব ভাগ সমান।"), gauge("border", "কিনারার চওড়া", cm(BORDER * 0.4), "ঢেউয়ের মাথা থেকে রাগের শেষ।", "চার দিকে।", "স্কেল", "২৭ পাক।", "চারদিকে সমান।")]),
  { long: "খাটের পাশে বা করিডোরে চলার জায়গা ঢাকে।", wide: "ছবির মতো লম্বা চওড়ার দ্বিগুণ।", baseL: "ঢেউ ও কিনারা বাদ দিয়ে।", baseW: "ছবিতে মাঝখান পুরো চওড়ার অর্ধেকের একটু কম।", zone: "এর কম হলে চার কর্ডের ফিতা গোল হয়ে ঘুরতে পারে না।", pitch: "ফিতা ১.৬ সেমি চওড়া, তাই দুই পায়ের মাঝে প্রায় সমান ফাঁক থাকে।", border: "ছবির মতো চওড়া। ঢেউ টান টান রাখে।" }),
  base: middle, baseName: "মাঝের ওভাল", walls: [], cordOrder: ["মাঝের ওভাল, ৩৩ পাক।", `ঢেউয়ের জন্য একটানা ${upTo(waveCm / 100)}।`, "বাইরের কিনারা, ২৭ পাক।"],
  components: [
    coilCard(data, { id: "base", name: "Oval centre", nameBn: "মাঝের লম্বা ওভাল", base: middle, row: /^মাঝের/, inspect: ["লম্বা পাশ সোজা", "মাথায় ঢেউ ওঠেনি"] }),
    openCard(data, { id: "waves", name: "Wave band", nameBn: "ঢেউয়ের ফিতা", preview: { k: "part", product: "riviera", index: 1 }, dims: [`${n}টি ঢেউ`, `ফিতা ${cm(CORDS * 0.4)} চওড়া`, `ঢেউ ${cm(ZONE)} উঁচু`], row: /^ঢেউয়ের/, start: "ওপরের লম্বা পাশের মাঝখানের দাগ থেকে।", position: "ভেতরের বাঁক ওভালে, বাইরের বাঁক বাইরের দাগে।", direction: CLOCK, checkpoints: [`প্রথম পাকে ${n}টি ঢেউ`, "চার কর্ড পাশাপাশি"], mistakes: ["count", "oneside", "gap"], inspect: ["সব ঢেউ সমান", "বাঁক গোল, কোনা নেই"] }),
    ringCard(data, { id: "border", name: "Wide border", nameBn: "বাইরের কিনারা", base: border, row: /^বাইরের/, index: 2, product: "riviera", heads: "ঢেউয়ের মাথায়", inspect: ["সব ঢেউ আটকানো", "কিনারা সমতল"] }),
  ],
  assemblyNote: "ঢেউ শুধু বাঁকের মাথায় আটকানো। কিনারার পাঁচ পাক না হওয়া পর্যন্ত কাগজ খুলবেন না।",
  origin: { photo: photo("riviera"), seen: ["ধূসর-খাকি রঙের লম্বা ওভাল রাগ, মেঝেতে বিছানো।", "ভরাট মাঝখান, চারপাশে কয়েক কর্ডের ঢেউ।", "চওড়া ভরাট কিনারা।"], changed: ["ঢেউগুলো সমান মাপে ভাগ করা।"], unknown: ["আসল মাপ।", "ঢেউয়ের ঠিক সংখ্যা।", "নিচের পিঠ।"] },
  steps: cottonSteps([
    ...cordSteps("riviera", ["khaki"], "পুরো রাগ এক রঙের, সব কর্ড একবারে কিনুন।", { khaki: "মাঝের ওভাল, ঢেউ ও কিনারা।" }),
    ...machineSteps({ double: false }), ...techniqueSteps([ovalPractice("মাঝের ওভাল এভাবেই হবে, শুধু সোজা অংশ ৬০ সেমি।"), { id: "wave", title: "তিনটি ঢেউয়ের ছোট নমুনা বানান", making: "ঢেউয়ের নমুনা", start: "কাগজে আঁকা প্রথম ঢেউ থেকে।", action: ["কাগজে তিনটি ঢেউ আঁকুন।", "চার কর্ড পাশাপাশি বসিয়ে মাঝের খাঁজে জিগজ্যাগ দিন।", "দুই পাশে দুটি করে সোজা সারি দিয়ে বাঁকগুলো আটকান।"], needs: [{ cord: "khaki", text: "কর্ড প্রায় ২ মিটার" }, { text: "কাগজ, পিন" }], dims: [`ঢেউ থেকে ঢেউ ${cm(PITCH)}`], count: "৩টি ঢেউ", look: "বাঁকের ভেতরের কর্ড কুঁচকে যায় কি না।", result: "ঢেউ সমতল, টানলে খোলে না।", mistakes: ["bulky", "weak"], diagrams: [draw(oneWave)], topic: "curves", status: "prototype" }]),
    ...coil({ ...p, base: middle, name: "মাঝের ওভাল", src: { start: 1, first: 1, grow: 2 } }),
    ...closeDisc(p, { cord: "khaki", source: 2, size: mid, done: "মাঝের ওভাল শেষ, কিনারায় ধাপ নেই।" }),
    ...onSteps({ product: "riviera", part: "waves", what: "ঢেউয়ের ফিতা" }, [
      paperStep({ source: 3, sheet: "১৩০ × ৭০ সেমি", draw: ["মাঝের ওভাল কাগজের মাঝখানে রেখে চারপাশে দাগ দিন।", `তার ${cm(ZONE)} বাইরে আরেকটি সমান দূরের ওভাল আঁকুন।`], divide: `দুই দাগের মাঝের জায়গা সমান ${n} ভাগ করুন।`, dims: [`মাঝের ওভাল ${mid}`, `এক ভাগ ${cm(PITCH)}`], diagram: draw(paper), result: "ঢেউয়ের জায়গা আর সমান ভাগের দাগ।" }),
      S("one", `প্রথম কর্ডে ${n}টি ঢেউ বসান`, "ওপরের লম্বা পাশের মাঝখানের দাগ থেকে।", ["কর্ড একবার বাইরের দাগের দিকে, একবার ওভালের দিকে গোল করে ঘোরান।", "দুই দিকেই দাগ থেকে ০.৮ সেমি দূরে থাকুন, বাকি তিন কর্ডের জায়গা লাগবে।", "প্রতি বাঁকে একটি পিন দিন, শুরুতে ফিরুন।"], "সব ঢেউ সমান উঁচু কি না।", `ওভাল ঘিরে এক কর্ডের ${n}টি ঢেউ।`, [draw(first), frame("riviera", 3)], { ...w, needs: [{ cord: "khaki", text: `কর্ড, চার পাকে ${upTo(waveCm / 100)}` }, { text: "৭০টি পিন" }], dims: [`ঢেউ থেকে ঢেউ ${cm(PITCH)}`], cord: "গোল মাথা, কোনা নয়।", direction: CLOCK, hold: "আঙুলে গোল করুন, চেপে ভাঁজ করবেন না।", count: `${n}টি ঢেউ`, mistakes: ["count", "oneside"] }),
      S("four", "একই ঢেউ ধরে চার কর্ড পুরো করুন", "প্রথম কর্ডের পাশ থেকে, না কেটে।", ["দ্বিতীয় কর্ড প্রথমটির গায়ে রেখে একই ঢেউ ধরে ঘুরুন।", "দুই কর্ডের মাঝের খাঁজে জিগজ্যাগ দিন। বাঁকে প্রতি ২ সেলাইয়ে ফুট তুলে ঘোরান।", "এভাবে মোট চার কর্ড।"], "ভেতরের কর্ড কুঁচকে বা উঠে আছে কি না।", `ফিতা ${cm(CORDS * 0.4)} চওড়া, ঢেউ দুই দাগ ছুঁয়েছে।`, [draw(wavePart), draw(oneWave)], { ...w, source: 4, needs: [{ text: "একই কর্ড, সেলাই সুতা" }], dims: [`ফিতা ${cm(CORDS * 0.4)} চওড়া`], cord: "এক স্তরে, গায়ে গায়ে।", needle: "পাশাপাশি দুই কর্ডের মাঝের খাঁজে।", direction: CLOCK, hold: "বাঁকে হাতের চাকা ঘোরান।", count: "৪ কর্ড", warning: "এই বাঁক সরু। মেশিনে না হলে বাঁকগুলো হাতে সেলাই করুন।", mistakes: ["miss", "gap", "bulky"] }),
      S("inner", `${n}টি ভেতরের বাঁক ওভালে আটকান`, "ওপরের লম্বা পাশের প্রথম বাঁক থেকে।", ["প্রতি বাঁক যেখানে ওভাল ছোঁয়, সেখানে ১.৬ সেমি জিগজ্যাগ দিন।", "সামনে, পেছনে, আবার সামনে। সুচ তুলে পরের বাঁকে যান।"], "কোনো বাঁক ওভাল থেকে দূরে কি না।", "ঢেউ ভেতরের দিকে শক্ত।", [draw(inner), frame("riviera", 4)], { ...w, source: 4, topic: "joining", needs: [{ text: "মেলানো সুতা" }], dims: ["প্রতি জোড়া ১.৬ সেমি"], needle: "একবার ওভালের শেষ কর্ডে, একবার ঢেউয়ের ভেতরের কর্ডে।", direction: CLOCK, count: `${n}টি জোড়া`, mistakes: ["weak", "miss"] }),
    ]),
    ...ringSteps(e, border, { source: 5, later: 6, heads: `${n}টি ঢেউয়ের মাথায়`, count: N, first: draw(outer), frame: frame("riviera", 6), seam: "১.৬ সেমি", size: 6 }),
    ...ringEnd(e, border, 6, "কিনারা মসৃণ, কোথাও ধাপ নেই।"),
    ...assemblySteps("riviera", "কাগজ খোলা", [tearStep(6, { k: "view", product: "riviera", index: 2 }, "প্রতি ঢেউয়ের মাথা আঙুলে ঠেলে দেখুন।")]),
    ...finishSteps({ source: 6, shape: [ironStep("রাগ", 6)], symmetry: { title: "লম্বা, চওড়া ও ঢেউ মিলান", action: ["মাঝ বরাবর লম্বা মাপুন।", "তিন জায়গায় চওড়া মাপুন।", "দুই লম্বা পাশে ঢেউয়ের সংখ্যা মিলান।"], dims: [size], diagram: { k: "view", product: "riviera", index: 0 }, result: "দুই পাশে সমান ঢেউ, দুই মাথা সমান গোল।", mistakes: ["ends", "wave"] } }),
  ]),
  extraChecks: [{ id: "waves", title: `${n}টি ঢেউ শক্ত`, detail: "ভেতরে ও বাইরে দুই মাথাই আটকানো" }, { id: "flat", title: "রাগ মেঝেতে লেগে থাকে", detail: "কিনারা উঠে থাকলে পা আটকাবে" }, { id: "slip", title: "নিচে পিছল-রোধক মাদুর", detail: "মাদুর ছাড়া মেঝেতে পা দেবেন না" }],
};
