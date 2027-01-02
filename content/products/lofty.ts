import { cm } from "@/lib/bn";
import { aroundAt } from "@/lib/geometry";
import { scene } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { assemblySteps, because, coil, coilCard, cottonSteps, earlyCheck, facts, handCard, handles, photo, plan, S, wallCard, wallSteps } from "../new/cot-guide";
import { HAND, lofty as data, loftyBase as base, loftyArt, loftyWall as wall, ROWS } from "../new/lofty";
import type { Product } from "../types";

const around = aroundAt(wall, ROWS);
const h = handles("lofty", HAND, { make: 6, join: 7, place: "সামনে ও পেছনে, মুখের গায়ে", mark: "শেষ মাথার উল্টো দিক সামনে ধরুন। সামনে ও পেছনে, ঠিক মাঝখানে দাগ দিন।", test: "ভাঁজ করা কাপড় মিলিয়ে ঝুড়িতে ৩ কেজি রেখে দুই হ্যান্ডেল ধরে তুলুন।" });
export const lofty: Product = {
  ...facts("lofty", data, [1, 2.5], loftyArt), name: "Lofty Laundry Basket", kind: "লম্বা কাপড়ের ঝুড়ি", groups: ["storage", "decor"], levels: ["intermediate"], difficulty: "মাঝারি", short: "লম্বা গোল কাপড়ের ঝুড়ি। পুরোটা বালি-বাদামি, খাড়া দেয়াল, মুখে দুটি উঁচু হ্যান্ডেল।", size: "ব্যাস ৩০.৪ × উঁচু ৩৮ সেমি",
  feasible: "সম্ভব মনে হয়, কিন্তু কাজ লম্বা। আসল প্রশ্ন দুটি: এত উঁচু দেয়াল মেশিনের পাশে ঘোরে কি না, আর নরম কর্ডে খাড়া থাকে কি না।",
  explain: ["গোল তলা থেকে দেয়াল সোজা ওপরে ওঠে, ছড়ায় না।", "তলা, দেয়াল ও হ্যান্ডেল, সব এক রঙের।", "হ্যান্ডেল দুটির পা দেয়ালের বাইরে ৭ সেমি নেমে আসে।"],
  features: ["উচ্চতা চওড়ার প্রায় ১.২৫ গুণ, ছবির মতো", "রঙ বদল নেই", "দুই হ্যান্ডেল মুখের ৯ সেমি ওপরে ওঠে", "ভেতরে আস্তর নেই"],
  closeUps: [{ step: 2, label: "গোল তলা" }, { step: 4, label: "দেয়ালের শুরু" }, { step: 7, label: "হ্যান্ডেলের জোড়া" }],
  plan: plan(4, ["machine", "load"], "ময়লা কাপড়, কম্বল বা খেলনা রাখা।", "৫০ সারির পর থামুন। ঝুড়ি মেশিনের গায়ে আটকায় কি না, দেয়াল নিজে দাঁড়ায় কি না দেখুন। না দাঁড়ালে এখানেই শেষ করে নিচু ঝুড়ি বানান।", "ছোট ঝুড়িতে দেয়াল তোলা শিখে তারপর। কর্ড অনেক লাগে।", ["হ্যান্ডেলের প্রতি মাথায় ঘোরানোর জন্য ০.৬ সেমি ধরা।"]),
  measures: because(measures([M.dia("dia", "তলার ব্যাস", 30.4, 38, "তলার মাঝখান দিয়ে।"), M.height(38, ROWS), M.around(around), M.span(HAND.span), M.depth(HAND.depth), M.handleH(HAND.above + HAND.depth, HAND.above)]),
  { dia: "দুই দিনের কাপড় ধরে, আবার ঘরের কোণে বেশি জায়গা নেয় না।", height: "ছবির অনুপাত ধরে। ৩৮ সেমির বেশি হলে ভেতরে হাত ঢুকিয়ে সেলাই করা কঠিন।", around: "দেয়াল খাড়া, তাই নিচ থেকে ওপর পর্যন্ত একই।", span: "এক হাতের মুঠো ঢোকে।", depth: "কাপড় ভারী হতে পারে, তাই জোড়া লম্বা রাখা।", handleH: "ছবির মতো উঁচু লুপ, হাত গলিয়ে ধরা যায়।" }),
  base, walls: [{ label: "দেয়াল", spec: wall }], cordOrder: ["তলার ৩৮ পাক।", "একই কর্ডে দেয়ালের সারি ২ থেকে ৯৫।", "আলাদা কর্ডে দুই হ্যান্ডেল।"],
  components: [
    coilCard(data, { id: "base", name: "Round base", nameBn: "গোল তলা", base, row: /^তলা/, inspect: ["তিন দিকে ব্যাস সমান", "টেবিলে সমতল, বাটির মতো নয়"] }),
    wallCard(data, { product: "lofty", index: 1, nameBn: "লম্বা খাড়া দেয়াল", wall, row: /দেয়াল/, inspect: [`সব উচ্চতায় চারপাশ ${cm(around)}-এর কাছে`, "পাশ থেকে দেখলে দুই দিক সমান্তরাল", "মুখে ধাপ নেই"] }),
    handCard(data, { product: "lofty", index: 2, hand: HAND, row: /হ্যান্ডেল/ }),
  ],
  assemblyNote: "হ্যান্ডেলের পা দেয়ালের বাইরে বসে। ঝুড়ি গভীর, তাই মুখের দিক মেশিনে ঢুকিয়ে সেলাই করুন, তলার দিক নয়।",
  origin: { photo: photo("lofty"), seen: ["লম্বা গোল ঝুড়ি, দেয়াল একদম খাড়া।", "মুখের দুই দিকে উঁচু সরু হ্যান্ডেল।", "পুরোটা এক রঙের বাদামি।"], changed: ["রঙ ছবির মতোই রাখা হয়েছে।", "হ্যান্ডেলে ৪ সারি, যেন ওজন নিতে পারে।"], unknown: ["আসল মাপ।", "ভেতরে আস্তর বা শক্ত কিছু আছে কি না।", "হ্যান্ডেলের জোড়া ভেতর থেকে কেমন।"] },
  steps: cottonSteps([
    ...cordSteps("lofty", ["tan"], "তলা ও দেয়াল মিলিয়ে কর্ড অনেক লাগে। দুই বা তিন ভাগে নিলে জোড়া পেছনে রাখবেন।", { tan: "তলা, দেয়াল ও দুই হ্যান্ডেল।" }),
    ...machineSteps({ double: true }), ...techniqueSteps([]),
    ...coil({ product: "lofty", part: "base", what: "ঝুড়ির গোল তলা", base, src: { start: 1, first: 1, grow: 2 } }),
    ...wallSteps({ product: "lofty", part: "wall", what: "ঝুড়ির লম্বা দেয়াল", wall, shape: "round", chunk: 10, angle: 90, angleText: "প্রায় ৯০° (খাড়া)", src: { rise: 3, grow: 5, rim: 5 }, stops: { 12: "চারপাশ ৯৫.৫ সেমির কাছে রাখুন। শুরুতে ২ সেমি কমবেশি হলে ওপরে গিয়ে ঝুড়ি সরু বা চওড়া হবে।", 50: "এখানে থামুন। ঝুড়ি টেবিলে দাঁড় করান। নিজে দাঁড়ালে আর মেশিনে সহজে ঘুরলে এগিয়ে যান।", 80: "ঝুড়ি এখন ভারী। বাঁ পাশে চেয়ারে ভর দিয়ে রাখুন, সুচে যেন টান না পড়ে।" }, joinStep: earlyCheck("lofty", wall, 12, 4, "দেয়াল সব দিকে খাড়া কি না।") }),
    ...h.make,
    ...assemblySteps("lofty", "হ্যান্ডেলের উচ্চতা", [S("lift", "হ্যান্ডেল সুতায় বেঁধে তুলে দেখুন", "সামনের মাঝখান থেকে।", ["চার পা মোটা সুতায় অস্থায়ী বেঁধে নিন।", "খালি ঝুড়ি দুই হাতে তুলুন।", "ঝুড়ি এক দিকে হেলে পড়লে পায়ের জায়গা ঠিক করুন।"], "তলা মেঝের সমান্তরাল থাকে কি না।", "ঝুড়ি সোজা ওঠে।", [scene("hang")], { source: 7, topic: "handles", mistakes: ["handles"] })]),
    ...h.join,
    ...finishSteps({ source: 8, shape: [ironStep("ঝুড়ির তলা", 8), { id: "stand", title: "কাপড় ভরে এক রাত দাঁড় করিয়ে রাখুন", making: "শেষ যত্ন", action: ["ভেতরে হালকা কাপড় মুখ পর্যন্ত ভরুন।", "দেয়াল হাতে ঘষে গোল করুন।", "পরদিন কাপড় বের করে দেখুন কতটা দাঁড়িয়ে থাকে।"], look: "খালি অবস্থায় মুখ ভেতরে পড়ে কি না।", result: "দেয়াল খাড়া, মুখ গোল। না হলে রেকর্ডে লিখুন।", mistakes: ["leanin", "leanout"], diagrams: [scene("stand"), { k: "view", product: "lofty", index: 0 }], source: 8, topic: "quality", status: "prototype" }],
      symmetry: { title: "খাড়া কি না ও হ্যান্ডেল সমান কি না মাপুন", action: ["নিচে, মাঝে ও মুখে চারপাশ মাপুন।", "চার জায়গায় উচ্চতা মাপুন।", "মুখ থেকে দুই হ্যান্ডেলের উচ্চতা মিলান।"], dims: [`চারপাশ ${cm(around)}`, "উচ্চতা ৩৮ সেমি", `হ্যান্ডেল ${cm(HAND.above)}`], diagram: { k: "view", product: "lofty", index: 0 }, result: "তিন জায়গার চারপাশ প্রায় সমান।", mistakes: ["leanout", "handles"] } }),
  ]),
  extraChecks: [{ id: "tube", title: "দেয়াল খাড়া", detail: "নিচ ও মুখের চারপাশের পার্থক্য ২ সেমির কম" }, { id: "alone", title: "খালি ঝুড়ি দাঁড়িয়ে থাকে", detail: "এক ঘণ্টা পর আবার দেখুন" }],
};
