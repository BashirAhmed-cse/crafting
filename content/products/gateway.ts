import { bn, cm } from "@/lib/bn";
import { cordSteps, finishSteps, M, machineSteps, measures, techniqueSteps } from "../common";
import { assemblySteps, because, CLOCK, closeDisc, coil, coilCard, cottonSteps, draw, facts, frame, gauge, photo, plan, S } from "../new/cot-guide";
import { all, fringeCm, fringeOne, fringeQuarter, fringeSeam, gateway as data, IN, loopOne, loopQuarter, loopsCm, loopSeam, middle, OUT, paper, R1, R2, R3, RAD, ring, ringFirst, TOTAL } from "../new/gateway";
import { loopSteps, openCard, PAPER_TOOLS, paperStep, ringCard, ringEnd, ringSteps, tearStep } from "../new/rug-guide";
import type { Product } from "../types";

const f = facts("gateway", data, [3, 6], all), p = { product: "gateway" as const, part: "base", what: "মাঝের গোল" }, rg = { product: "gateway" as const, part: "ring", what: "ভরাট বেড়" };
const pin = cm((2 * Math.PI * (R1 + R2)) / 2 / IN), pout = cm((2 * Math.PI * RAD) / OUT);
export const gateway: Product = {
  ...f, tools: [...f.tools, ...PAPER_TOOLS("৭০ × ৭০ সেমি", "৬০টি")], name: "Gateway Doormat", kind: "গোল ডোরম্যাট", groups: ["decor"], levels: ["advanced"], difficulty: "কঠিন", short: "বালি-বাদামি গোল ডোরম্যাট। মাঝে সরু লুপের বলয়, কিনারায় লম্বা লুপের ঝালর।", size: `ব্যাস ${cm(TOTAL)}`,
  feasible: "সম্ভব মনে হয়। গোল অংশ সহজ। আসল পরীক্ষা কিনারার খোলা লুপ: পায়ে আটকায় কি না, আর ধোয়ার পর আকার থাকে কি না।",
  explain: ["মাঝে ৫০ পাকের ভরাট গোল।", "তার বাইরে সরু লুপের ফাঁকা বলয় আর ১১ পাকের ভরাট বেড়।", "সবার বাইরে ৮৪টি খোলা লুপ, ঝালরের মতো।"],
  features: ["এক রঙ: বালি-বাদামি", "৬০টি ছোট ও ৮৪টি লম্বা লুপ", "দরজার সামনে মানানসই গোল মাপ", "ঘরের ভেতরের দরজার জন্য"],
  closeUps: [{ step: 3, label: "ছোট লুপ" }, { step: 5, label: "ঝালর লুপ" }, { step: 6, label: "পুরো ম্যাট" }],
  plan: plan(13, ["sample", "machine"], "ঘরের ভেতরে দরজার সামনে।", "দশ সারির ছোট গোলের কিনারায় ছয়টি লম্বা লুপ সেলাই করুন। জুতা ঘষে ও ধুয়ে দেখুন লুপ মুড়ে যায় কি না।", "একশর বেশি ছোট জোড়া, তাই ধৈর্য লাগে। ঢেউ ও চাকতির রাগে হাত পাকলে এটি ধরুন।", ["দুই লুপের বলয়ই একটানা কর্ডে, জোড়া ছাড়া।"]),
  measures: because(measures([M.dia("total", "লুপসহ পুরো ব্যাস", TOTAL, null, "এক লুপের মাথা থেকে উল্টো লুপের মাথা।"), M.dia("base", "মাঝের গোলের ব্যাস", 2 * R1, 50, "মাঝখান দিয়ে।"), gauge("loops", "ছোট লুপের বলয়", cm(R2 - R1), "মাঝের গোল থেকে ভরাট বেড় পর্যন্ত।", "চার জায়গায়।", "স্কেল", "কাগজের প্রথম দুই দাগ।", "পার্থক্য ০.৩ সেমির কম।"), M.dia("ring", "ভরাট বেড়ের বাইরের ব্যাস", 2 * R3, 11, "মাঝখান দিয়ে।"), gauge("fringe", "ঝালর লুপের লম্বা", cm(RAD - R3), "বেড়ের কিনারা থেকে লুপের মাথা।", "আট জায়গায়।", "স্কেল", "কাগজের শেষ দাগ পর্যন্ত।", "সব লুপ সমান লম্বা।")]),
  { total: "দুই পা রেখে দাঁড়ানো যায়, আবার দরজা খুলতে আটকায় না। নিজের দরজার নিচের ফাঁক মেপে নিন।", base: "ছবিতে মাঝের গোল পুরো ম্যাটের অর্ধেকের বেশি।", loops: "ছবিতে সরু একটি ফাঁকা দাগের মতো দেখায়।", ring: "ঝালর ধরে রাখতে অন্তত ১০ পাক ভরাট অংশ দরকার।", fringe: "ছবির অনুপাতে। এর বেশি লম্বা হলে লুপ মুড়ে যাবে ও পায়ে আটকাবে।" }),
  base: middle, baseName: "মাঝের গোল", walls: [], cordOrder: ["মাঝের ৫০ পাক।", `ছোট লুপ, একটানা প্রায় ${cm(Math.ceil(loopsCm / 10) * 10)}।`, "ভরাট বেড়, ১১ পাক।", `ঝালর লুপ, একটানা প্রায় ${cm(Math.ceil(fringeCm / 10) * 10)}।`],
  components: [
    coilCard(data, { id: "base", name: "Coiled centre", nameBn: "মাঝের গোল", base: middle, row: /^মাঝের/, inspect: ["গোল ও সমতল"] }),
    openCard(data, { id: "loops", name: "Narrow loop ring", nameBn: "ছোট লুপের বলয়", preview: { k: "part", product: "gateway", index: 1 }, dims: [`${bn(IN)}টি লুপ`, `চওড়া ${cm(R2 - R1)}`], row: /^ছোট/, start: "পেছনের দাগ থেকে।", position: "ভেতরের বাঁক গোলের গায়ে।", direction: CLOCK, checkpoints: ["প্রতি চার ভাগে ১৫টি"], mistakes: ["count", "oneside"], inspect: ["সব লুপ সমান"] }),
    ringCard(data, { id: "ring", name: "Solid ring", nameBn: "ভরাট বেড়", base: ring, row: /^ভরাট/, index: 2, product: "gateway", heads: "ছোট লুপের মাথায়", inspect: ["সমতল, ঢেউ নেই"] }),
    openCard(data, { id: "fringe", name: "Loop fringe", nameBn: "ঝালর লুপ", preview: { k: "part", product: "gateway", index: 3 }, dims: [`${bn(OUT)}টি লুপ`, `লম্বা ${cm(RAD - R3)}`], row: /^ঝালর/, start: "পেছনের দাগ থেকে।", position: "ভেতরের বাঁক বেড়ের গায়ে, বাইরের মাথা খোলা।", direction: CLOCK, checkpoints: ["প্রতি চার ভাগে ২১টি"], mistakes: ["count", "weak"], inspect: ["সব মাথা এক গোল দাগে", "টানলে খোলে না"] }),
  ],
  assemblyNote: "ঝালরের লুপ শুধু এক পাশে আটকানো। তাই প্রতিটি জোড়া তিনবার সেলাই করুন, কাগজ সবশেষে খুলুন।",
  origin: { photo: photo("gateway"), seen: ["দরজার সামনে গোল, এক রঙের ম্যাট।", "মাঝের গোলের বাইরে সরু লুপের বলয়।", "কিনারায় ঘন লম্বা লুপ।"], changed: ["লুপের সংখ্যা চার ভাগে সমান করা।", "ছবিতে দরজার বাইরে রাখা, আমরা ভেতরে রাখতে বলছি, কারণ কর্ড কটনের।"], unknown: ["আসল মাপ ও লুপের সংখ্যা।", "ছবির কর্ড কীসের তৈরি।", "লুপ কীভাবে আটকানো।"] },
  steps: cottonSteps([
    ...cordSteps("gateway", ["tan"], "পুরো ম্যাট এক রঙের।", { tan: "গোল, বেড় ও দুই লুপের বলয়। লুপের কর্ড আলাদা রাখুন, জোড়া যেন না থাকে।" }),
    ...machineSteps({ double: false }), ...techniqueSteps([]),
    ...coil({ ...p, base: middle, name: "মাঝের গোল", src: { start: 1, first: 1, grow: 2 } }),
    ...closeDisc(p, { cord: "tan", source: 2, size: `ব্যাস ${cm(2 * R1)}`, done: "মাঝের গোল শেষ।" }),
    ...assemblySteps("gateway", "কাগজের নকশা", [paperStep({ source: 3, sheet: "৭০ × ৭০ সেমি", draw: [`${cm(R1)}, ${cm(R2)}, ${cm(R3)} ও ${cm(RAD)} ব্যাসার্ধে চারটি গোল আঁকুন।`], divide: "ভেতরের ফাঁক ৬০ ভাগ, বাইরের ফাঁক ৮৪ ভাগ করুন। আগে চার ভাগ, পরে ১৫ ও ২১।", dims: [`ছোট লুপ ${pin} পর পর`, `ঝালর লুপ ${pout} পর পর`], diagram: draw(paper), result: "চার গোল ও দুই সারি দাগ।" })]),
    ...loopSteps({ product: "gateway", part: "loops", what: "ছোট লুপের বলয়" }, { cord: "tan", n: IN, meters: loopsCm / 100, long: cm(R2 - R1), step: pin, source: 3, picture: frame("gateway", 3), one: draw(loopOne), quarter: draw(loopQuarter), seam: draw(loopSeam), body: "মাঝের গোলের" }),
    ...ringSteps(rg, ring, { source: 4, later: 4, heads: "৬০টি ছোট লুপের মাথায়", count: IN, first: draw(ringFirst), frame: frame("gateway", 4), seam: "০.৭ সেমি" }),
    ...ringEnd(rg, ring, 4, "ভরাট বেড় শেষ, কিনারায় ধাপ নেই।"),
    ...loopSteps({ product: "gateway", part: "fringe", what: "ঝালর লুপ" }, { cord: "tan", n: OUT, meters: fringeCm / 100, long: cm(RAD - R3), step: pout, source: 5, picture: frame("gateway", 5), one: draw(fringeOne), quarter: draw(fringeQuarter), seam: draw(fringeSeam), body: "ভরাট বেড়ের", rest: "৮৪টি লুপ এক পাশে শক্ত, বাইরের মাথা খোলা।", warn: "এই লুপের আর কোনো জোড়া নেই। প্রতিটি আলতো টেনে দেখে তবেই পরেরটিতে যান।" }),
    ...assemblySteps("gateway", "কাগজ খোলা ও পরীক্ষা", [
      tearStep(6, { k: "view", product: "gateway", index: 2 }, "প্রতি ঝালর লুপ আঙুলে ধরে আলতো টানুন।"),
      S("step", "জুতা ঘষে লুপ পরীক্ষা করুন", "ম্যাটের এক পাশ থেকে।", ["ম্যাট পিছল-রোধক মাদুরের ওপর রাখুন।", "জুতা পরে বিশবার পা মুছুন, কিনারার ওপর দিয়েও।", "দেখুন লুপ জুতায় আটকায় বা মুড়ে যায় কি না।"], "কোন লুপ ঢিলা বা বাঁকা হলো।", "লুপ নিজের জায়গায় ফিরে আসে।", [frame("gateway", 6)], { source: 6, topic: "safety", needs: [{ text: "জুতা, পিছল-রোধক মাদুর" }], count: "২০ বার", warning: "একবারও পা আটকালে ঝালর ৫ সেমির বদলে ৩ সেমি করুন, বা দরজায় ব্যবহার করবেন না।", mistakes: ["weak"] }),
    ].map((s, i) => (i ? s : { ...s, id: "tear" }))),
    ...finishSteps({ source: 6, shape: [{ id: "shape", title: "লুপ সোজা করে এক রাত চাপা দিন", making: "শেষ যত্ন", action: ["সমতল মেঝেতে ম্যাট বিছান।", "আঙুলে প্রতিটি লুপ সোজা বাইরে মুখ করান।", "ওপরে কাপড় ও সমান তক্তা দিয়ে চাপা দিন।"], look: "লুপ একটির ওপর আরেকটি উঠে আছে কি না।", result: "ঝালর সমান, ম্যাট মেঝেতে লেগে থাকে।", mistakes: ["wave"], diagrams: [{ k: "view", product: "gateway", index: 0 }], source: 6, topic: "quality", status: "prototype" }], symmetry: { title: "ব্যাস ও ঝালর মিলান", action: ["লুপের মাথা থেকে মাথা চার দিকে মাপুন।", "আট জায়গায় ঝালরের লম্বা মাপুন।"], dims: [`ব্যাস ${cm(TOTAL)}`, `ঝালর ${cm(RAD - R3)}`], diagram: { k: "view", product: "gateway", index: 0 }, result: "চার মাপের পার্থক্য ১ সেমির কম।", mistakes: ["notround", "oneside"] } }),
  ]),
  extraChecks: [{ id: "fringe", title: "৮৪টি ঝালর লুপ শক্ত", detail: "প্রতিটি আলতো টেনে দেখুন" }, { id: "trip", title: "জুতা লুপে আটকায় না", detail: "২০ বার পা মুছে দেখুন" }, { id: "slip", title: "নিচে পিছল-রোধক মাদুর", detail: "মাদুর ছাড়া দরজায় দেবেন না" }],
};
