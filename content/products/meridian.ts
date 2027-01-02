import { bn, cm } from "@/lib/bn";
import { aroundAt } from "@/lib/geometry";
import { scene } from "../builders";
import { cordSteps, finishSteps, M, machineSteps, measures, techniqueSteps } from "../common";
import { archCard, archSteps, assemblySteps, because, coil, coilCard, cottonSteps, draw, facts, frame, gauge, handCard, handles, photo, plan, S, wallCard, wallSteps } from "../new/cot-guide";
import { archHigh } from "../new/cot";
import { words } from "../new/exact";
import { BACK, FLAP, flapPlan, flapSide, FLAP_ROWS, FRONT, HAND, HIGH, meridian as data, meridianArt, meridianBase as base, meridianWall as wall, MOUTH, PRESSED, ROWS, WIDE } from "../new/meridian";
import type { Product } from "../types";
import { ovalPractice } from "./oval-bags";

const around = aroundAt(wall, ROWS);
const h = handles("meridian", HAND, { make: 6, join: 7, place: "মুখের ভেতরে সামনে ও পেছনে", mark: `মুখ চেপে সমতল করুন। সামনের মাঝখান থেকে দুই দিকে সমান মেপে দাগ দিন। মাঝের ${cm(WIDE)} ফ্ল্যাপের জন্য খালি থাকবে।`, test: "ব্যাগে ৩ কেজি রেখে দুই হ্যান্ডেল ধরে তুলুন।", what: "ধনুক হ্যান্ডেল" });
const inside = words([["দেয়ালের বাইরে", "দেয়ালের ভেতর দিকে"]]);
export const meridian: Product = {
  ...facts("meridian", data, [2, 4], meridianArt), name: "Meridian Flap Tote", kind: "ফ্ল্যাপওয়ালা হাতব্যাগ", groups: ["bags"], levels: ["advanced"], difficulty: "মাঝারি থেকে কঠিন", short: "বালি-বাদামি চওড়া হাতব্যাগ। পেছন থেকে গোল মাথার লম্বা ফ্ল্যাপ মুখের ওপর দিয়ে সামনে নামে।", size: `মুখ প্রায় ${cm(PRESSED.width)} × উচ্চতা ${cm(HIGH)}`,
  feasible: "সম্ভব মনে হয়। তলা, দেয়াল ও ফ্ল্যাপ সাধারণ জিগজ্যাগ কাজ। ধাতুর ক্লিপ এখনো ঠিক হয়নি।",
  explain: ["নিচে ছোট, ওপরে চওড়া ব্যাগ, দেয়াল ৮° হেলানো।", "ফ্ল্যাপের কর্ড লম্বালম্বি, মাথায় ঘুরে U হয়। দেয়ালের কর্ড আড়াআড়ি।", "দুই ধনুক হ্যান্ডেল মুখের ভেতরে, ফ্ল্যাপ তাদের মাঝ দিয়ে যায়।"],
  features: ["এক রঙ: বালি-বাদামি", `ফ্ল্যাপ সামনে ${cm(FRONT)} নামে`, "আড়াআড়ি ও লম্বালম্বি কর্ডের সুন্দর ফারাক", "চওড়া মুখ, জিনিস সহজে দেখা যায়"],
  closeUps: [{ step: 5, label: "হেলানো দেয়াল" }, { step: 8, label: "ফ্ল্যাপের U" }, { step: 9, label: "পেছনের জোড়া" }],
  plan: plan(14, ["sample", "load", "method"], "বেড়ানো, অফিস বা ছোট বাজারের হাতব্যাগ।", "হ্যান্ডেল বসিয়ে ৩ কেজি দিয়ে এক ঘণ্টা ঝুলিয়ে রাখুন। ফ্ল্যাপ ৫০ বার তুলে নামান, পেছনের জোড়া ঢিলা হয় কি না দেখুন।", "তিন রঙের ব্যাগ একবার করার পর ধরুন। এখানে চওড়া দেয়াল ও ফ্ল্যাপ নতুন।", ["ফ্ল্যাপের প্রতি U-এর পায়ে ঘোরার জন্য ০.৬ সেমি করে ধরা।"]),
  measures: because(measures([M.baseL(28.8, 16, 16), M.baseW(12.8, 16), M.height(HIGH, ROWS), M.around(around), M.topW(PRESSED.width, "মুখের চওড়া, চাপা অবস্থায়", `মুখ সামনে-পেছনে ${cm(MOUTH)} রেখে চাপলে এই মাপ।`), M.span(HAND.span), M.depth(HAND.depth), M.handleH(HAND.above + HAND.depth, HAND.above),
    gauge("flap", "ফ্ল্যাপ", `${cm(archHigh(FLAP))} × ${cm(WIDE)}`, "গোল মাথা থেকে সোজা কিনারা পর্যন্ত।", "টেবিলে সমতল রেখে।", "স্কেল", `প্রথম সোজা পা ${cm(FLAP.leg)}, ${bn(FLAP_ROWS)}টি U।`, "দুই পাশ সমান লম্বা।"), gauge("drop", "ফ্ল্যাপ সামনে কতটা নামে", cm(FRONT), "মুখের কিনারা থেকে ফ্ল্যাপের গোল মাথা।", "সামনের মাঝখান ধরে।", "স্কেল", `পেছনে ${cm(BACK)}, মুখে ${cm(MOUTH)}, বাকিটা সামনে।`, "মাথা ব্যাগের মাঝখানে পড়ে।")]),
  { baseL: "ছবিতে তলা মুখের তিন ভাগের দুই ভাগ।", baseW: "ব্যাগ নিজে দাঁড়ায়, আবার হাতে নিলে মোটা লাগে না।", height: "এ৪ কাগজ আড়াআড়ি ঢোকে। ছবির অনুপাতও এমন।", around: "দেয়াল ৮° হেলানো, তাই ওপরে এত বড় হয়।", topW: "ছবির চওড়া মুখের মতো।", span: `মাঝে ${cm(WIDE)} ফ্ল্যাপ যাবে, দুই পাশে ০.৮ সেমি করে ফাঁক থাকবে।`, depth: "চার সারির পা শক্ত ধরতে অন্তত ৫ সেমি জোড়া লাগে।", handleH: "হাতে ধরার জন্য যথেষ্ট, কাঁধের জন্য নয়। ছবিতেও এমন।", flap: "পেছন, মুখ আর সামনে, তিন জায়গার মাপ যোগ করে।", drop: "ছবিতে ফ্ল্যাপ সামনের প্রায় চার ভাগের তিন ভাগ ঢাকে।" }),
  base, walls: [{ label: "দেয়াল", spec: wall }], cordOrder: ["তলা ও দেয়াল, একটানা।", "দুটি হ্যান্ডেল।", "ফ্ল্যাপ, একটানা এক কর্ডে।"],
  components: [
    coilCard(data, { id: "base", name: "Oval base", nameBn: "ওভাল তলা", base, row: /^তলা/, inspect: ["টেবিলে সমতল", "দুই মাথা সমান গোল"] }),
    wallCard(data, { product: "meridian", index: 1, nameBn: "হেলানো দেয়াল", wall, row: /দেয়াল/, inspect: ["সব দিকে সমান হেলানো", "মুখে ঢেউ নেই"] }),
    handCard(data, { product: "meridian", index: 2, hand: HAND, row: /হ্যান্ডেল/ }),
    archCard(data, { id: "flap", name: "Rounded flap", nameBn: "গোল মাথার ফ্ল্যাপ", arch: FLAP, row: /ফ্ল্যাপ/, index: 3, product: "meridian", inspect: ["সমতল, পাক খায় না", "দুই পাশ সমান্তরাল"] }),
  ],
  assemblyNote: "আগে হ্যান্ডেল, পরে ফ্ল্যাপ। ফ্ল্যাপ আগে বসালে হ্যান্ডেলের পা সেলাইয়ের জায়গা ঢাকা পড়ে।",
  origin: { photo: photo("meridian"), seen: ["বালি-বাদামি এক রঙের চওড়া ব্যাগ।", "গোল মাথার ফ্ল্যাপ, কর্ড লম্বালম্বি।", "দুটি ধনুকের মতো হ্যান্ডেল।", "ফ্ল্যাপের মাথায় সোনালি ধাতুর ক্লিপ।"], changed: ["ধাতুর ক্লিপ এই হিসাবে নেই, শুধু তার জায়গা দেখানো আছে। চাইলে আলাদা কিনে পরীক্ষা করতে হবে।"], unknown: ["আসল মাপ।", "পেছনে ফ্ল্যাপ কীভাবে জোড়া।", "হ্যান্ডেলের পা কোথায় সেলাই করা।", "ভেতরে কাপড় আছে কি না।"] },
  steps: cottonSteps([
    ...cordSteps("meridian", ["tan"], "পুরো ব্যাগ এক রঙের, সব কর্ড একবারে কিনুন।", { tan: "তলা, দেয়াল, হ্যান্ডেল ও ফ্ল্যাপ।" }),
    ...machineSteps({ double: true }), ...techniqueSteps([ovalPractice("ব্যাগের তলা এভাবেই হবে, শুধু সোজা অংশ ১৬ সেমি।")]),
    ...coil({ product: "meridian", part: "base", what: "ব্যাগের ওভাল তলা", base, src: { start: 1, first: 1, grow: 2 } }),
    ...wallSteps({ product: "meridian", part: "wall", what: "ব্যাগের দেয়াল", wall, shape: "oval", angle: 82, angleText: "প্রায় ৮০° (একটু বাইরে হেলানো)", src: { rise: 3, grow: 4, rim: 5 }, stops: { 15: `এখানে চারপাশ মাপুন, ${cm(aroundAt(wall, 15))} হওয়ার কথা। কম হলে তলা একটু কম খাড়া ধরুন।` } }),
    ...h.make,
    ...archSteps({ product: "meridian", part: "flap", what: "গোল মাথার ফ্ল্যাপ" }, FLAP, { source: 8, picture: 8, what: "ফ্ল্যাপ" }),
    ...h.join.map(inside),
    ...assemblySteps("meridian", "ফ্ল্যাপ বসানো", [
      S("flap-place", "পেছনের মাঝখানে ফ্ল্যাপের জায়গা দাগ দিন", "পেছনের মুখের মাঝখান থেকে।", [`মাঝখান থেকে দুই দিকে ${cm(WIDE / 2)} করে দাগ দিন।`, `মুখ থেকে ${cm(BACK)} নিচে আড়াআড়ি দাগ দিন।`, `ফ্ল্যাপ বসিয়ে সামনে নামান, গোল মাথা মুখ থেকে প্রায় ${cm(FRONT)} নিচে আসে।`], "ফ্ল্যাপ দুই হ্যান্ডেলের মাঝে বাধা ছাড়া যায় কি না।", "ফ্ল্যাপের সোজা কিনারার জন্য পরিষ্কার ঘর।", [draw(flapPlan("back", 0)), draw(flapSide)], { source: 9, topic: "joining", needs: [{ text: "ফ্ল্যাপ, স্কেল, চক" }], dims: [`চওড়া ${cm(WIDE)}`, `নিচে ${cm(BACK)}`], mistakes: ["handles"] }),
      S("flap-sew", "ফ্ল্যাপের সোজা কিনারা পেছনে সেলাই করুন", "ঘরের নিচের এক কোণা থেকে।", ["ফ্ল্যাপের কাটা মাথা নিচে রেখে ছয়টি পিন দিন।", "চারকোনা ঘর ঘুরে সেলাই দিন, তারপর মাঝ বরাবর আড়াআড়ি আরেক সারি।", "নিচের কিনারায় প্রতিটি কর্ডের মাথা সেলাইয়ে ধরা পড়তে হবে।"], "ভেতরের হ্যান্ডেলের পা সেলাইয়ে আটকে যায়নি।", "ফ্ল্যাপ টানলে পেছনের দেয়াল সাথে আসে, জোড়া খোলে না।", [draw(flapPlan("back", 2)), frame("meridian", 9)], { source: 9, topic: "joining", needs: [{ text: "৬টি পিন, মেলানো সুতা" }], dims: [`ঘর ${cm(WIDE - 0.6)} × ${cm(BACK - 0.8)}`], needle: "ফ্ল্যাপ ও দেয়াল, দুই স্তরের ভেতর দিয়ে।", direction: "ঘর ঘুরে, তারপর মাঝ বরাবর।", hold: "সামনের দেয়াল সুচের নিচ থেকে সরিয়ে রাখুন।", count: "১টি ঘর, ১টি মাঝের সারি", warning: "দুই স্তর ফুটের নিচে না ঢুকলে জোর করবেন না। মোটা সুচে হাতে একই দাগে সেলাই করুন।", mistakes: ["weak", "foot"] }),
      S("bend", "মুখের কিনারায় ফ্ল্যাপের ভাঁজ নরম করুন", "পেছনের মুখের কিনারা থেকে।", ["ফ্ল্যাপ দশবার তুলুন ও নামান।", "ভাঁজের জায়গা হাতে চেপে গোল করুন।", "সামনের মাথা মাঝখানে পড়ছে কি না মাপুন।"], "ফ্ল্যাপ শক্ত হয়ে উঠে থাকে কি না।", "ফ্ল্যাপ সামনের দেয়ালের গায়ে শুয়ে থাকে।", [draw(flapSide), draw(flapPlan("front", 1))], { source: 10, topic: "quality", dims: [`সামনে ${cm(FRONT)}`], count: "১০ বার", mistakes: ["oneside"] }),
      S("clasp", "ক্লিপ নিয়ে সিদ্ধান্ত নিন", "ফ্ল্যাপের গোল মাথার মাঝখান থেকে।", ["ছবির মতো ধাতুর ক্লিপ চাইলে আগে একটিই কিনুন।", "বাকি কর্ডের ছোট নমুনায় লাগিয়ে ২০ বার খুলুন ও বন্ধ করুন।", "নমুনা ঠিক থাকলে তবেই ব্যাগে লাগান। না হলে ক্লিপ ছাড়াই রাখুন।"], "ক্লিপের দাঁত কর্ড কেটে ফেলে কি না।", "ক্লিপ আছে বা নেই, দুই ক্ষেত্রেই ব্যাগ ব্যবহার করা যায়।", [draw(flapPlan("front", 2))], { source: 10, topic: "safety", needs: [{ text: "ধাতুর ক্লিপ, চাইলে আলাদা কিনতে হবে" }], warning: "ক্লিপ ছাড়া ব্যাগ বন্ধ থাকে না। বিক্রির সময় ক্রেতাকে এটি জানান।", mistakes: ["weak"] }),
    ]),
    ...finishSteps({ source: 10, shape: [{ id: "shape", title: "মুখ দুই পাশ থেকে চেপে আকার দিন", making: "শেষ যত্ন", action: [`মুখ সামনে-পেছনে ${cm(MOUTH)} রেখে দুই পাশে টানুন।`, "ভেতরে তোয়ালে ভরে ব্যাগ দাঁড় করান।", "ফ্ল্যাপ নামিয়ে ওপরে হালকা বই ঠেকিয়ে এক রাত রাখুন।"], look: "দুই পাশের কোণ সমান উঁচু কি না।", result: "মুখ চওড়া, ফ্ল্যাপ সমতল।", mistakes: ["oneside"], diagrams: [scene("pressMouth"), { k: "view", product: "meridian", index: 0 }], source: 10, topic: "quality", status: "prototype" }],
      symmetry: { title: "ফ্ল্যাপ ও হ্যান্ডেল মাঝখানে কি না মিলান", action: ["ফ্ল্যাপের দুই পাশ থেকে ব্যাগের দুই কোণ পর্যন্ত মাপুন।", "দুই হ্যান্ডেলের মাথা একসাথে ধরে দেখুন।"], dims: [`প্রতি পাশে প্রায় ${cm((PRESSED.width - WIDE) / 2)}`, `উচ্চতা ${cm(HIGH)}`], diagram: { k: "view", product: "meridian", index: 0 }, result: "দুই পাশের মাপ সমান, পার্থক্য ০.৫ সেমির কম।", mistakes: ["handles", "oneside"] } }),
  ]),
  extraChecks: [{ id: "load", title: "৩ কেজি নিয়ে ঝুলিয়ে দেখা", detail: "এক ঘণ্টা, জোড়া ঢিলা হয় কি না" }, { id: "flap", title: "ফ্ল্যাপ ৫০ বার তোলা-নামানো", detail: "পেছনের সেলাই দেখুন" }, { id: "centre", title: "ফ্ল্যাপ ঠিক মাঝখানে", detail: `সামনে প্রায় ${cm(FRONT)} নামে` }],
};
