import { bn, cm } from "@/lib/bn";
import { aroundAt } from "@/lib/geometry";
import { scene } from "../builders";
import { cordSteps, finishSteps, M, machineSteps, measures, techniqueSteps } from "../common";
import { assemblySteps, because, closeDisc, coil, coilCard, cottonSteps, draw, facts, frame, gauge, handCard, handles, nextCoil, photo, plan, S, wallCard, wallSteps } from "../new/cot-guide";
import { topSize } from "../new/spec";
import { button, FRONT, HAND, MOUTH, PRESSED, ROWS, tab, TAB, tabPlan, tabSide, tidal as data, tidalArt, tidalBase as base, tidalWall as wall } from "../new/tidal";
import type { Product } from "../types";
import { ovalPractice } from "./oval-bags";

const t = topSize(base, wall), around = aroundAt(wall, ROWS);
const h = handles("tidal", HAND, { make: 6, join: 7, place: "সামনে ও পেছনে", mark: "মুখ চেপে সমতল করুন। সামনের ঠিক মাঝখান থেকে দুই দিকে সমান মেপে দাগ দিন। পেছনেও একই মাপ।", test: "ব্যাগে ৩ কেজি রেখে দুই হ্যান্ডেল ধরে তুলুন।", what: "লম্বা হ্যান্ডেল" });
export const tidal: Product = {
  ...facts("tidal", data, [1.5, 3], tidalArt), name: "Tidal Three-Band Tote", kind: "তিন রঙের কাঁধের ব্যাগ", groups: ["bags"], levels: ["intermediate"], difficulty: "মাঝারি", short: "নিচে গাঢ় সবুজ, মাঝে মিন্ট, ওপরে সাদা। লম্বা হ্যান্ডেল আর মুখের ওপর গোল মাথার ট্যাব।", size: `মুখ প্রায় ${cm(PRESSED.width)} × উচ্চতা ${cm(t.height)}`,
  feasible: "সম্ভব মনে হয়। তলা ও দেয়াল সাধারণ কাজ। হ্যান্ডেলের জোড়া কত ওজন নেয়, তা পরীক্ষা করতে হবে।",
  explain: ["ছোট ওভাল তলা, দেয়াল ওপরে একটু একটু করে চওড়া।", "মুখ দুই পাশ থেকে চাপা, তাই সামনে থেকে চওড়া দেখায়।", "ট্যাব পেছনে সেলাই করা, মুখের ওপর দিয়ে সামনে আসে।"],
  features: ["ছবির মতো তিনটি চওড়া রঙের ভাগ", `হ্যান্ডেল মুখের ওপরে ${cm(HAND.above)}, কাঁধে নেওয়া যায়`, "রঙ বদল মাত্র দুবার", "ছোট তলা, তাই মেশিনে ঘোরানো সহজ"],
  closeUps: [{ step: 4, label: "রঙের প্রথম বদল" }, { step: 7, label: "হ্যান্ডেলের জোড়া" }, { step: 8, label: "ট্যাব ও বোতাম" }],
  plan: plan(5, ["sample", "load"], "বাজার, অফিস বা বেড়ানোর কাঁধের ব্যাগ।", "হ্যান্ডেল বসিয়ে ৩ কেজি দিয়ে এক ঘণ্টা ঝুলিয়ে রাখুন। ট্যাব ব্যাগ বন্ধ রাখে না, চুম্বক লাগালে সেটিও আলাদা পরীক্ষা করুন।", "ব্যাগের মধ্যে এটি সবচেয়ে সোজা, তাই প্রথম ব্যাগ হিসেবে এটি করুন।"),
  measures: because(measures([M.baseL(26.4, 13, 16), M.baseW(10.4, 13), M.height(t.height, ROWS), M.around(around), M.topW(PRESSED.width, "মুখের চওড়া, চাপা অবস্থায়", `মুখ সামনে-পেছনে ${cm(MOUTH)} রেখে চাপলে এই মাপ।`), M.span(HAND.span), M.depth(HAND.depth), M.handleH(HAND.above + HAND.depth, HAND.above),
    gauge("tab", "ট্যাব", `${cm(TAB.long)} × ${cm(TAB.wide)}`, "মুখের ওপরের গোল মাথার ফিতা।", "টেবিলে সমতল রেখে।", "স্কেল", "প্রথম সোজা কর্ড ১৩ সেমি, ৬ পাক।", "দুই মাথা সমান গোল।")]),
  { baseL: "ফোন, পানির বোতল ও টাকার ব্যাগ পাশাপাশি দাঁড়ায়।", baseW: "বোতল সোজা দাঁড়ায়, আবার ব্যাগ শরীরের গায়ে লেগে থাকে।", height: "এ৪ কাগজের খাম প্রায় পুরোটা ঢোকে। ছবির চওড়া ও উঁচুর অনুপাতও এমন।", around: "দেয়াল সামান্য হেলানো, ৬°। এতে মুখ খোলে কিন্তু ব্যাগ উল্টে পড়ে না।", topW: "হাত সহজে ঢোকে, আবার বগলের নিচে আঁটে।", span: "ট্যাব মাঝখানে রেখে দুই পাশে জায়গা থাকে।", depth: "ছয় সেমি জুড়ে সেলাই হলে ওজন ছড়িয়ে যায়।", handleH: "কাঁধে নিলে হাত গলে, হাতে নিলে মাটিতে ঘষে না।", tab: `পেছনে ${cm(TAB.back)}, মুখের ওপর ${cm(MOUTH)}, আর সামনে ${cm(FRONT)} নামে।` }),
  base, walls: [{ label: "দেয়াল", spec: wall }], cordOrder: ["গাঢ় সবুজে তলা ও দেয়ালের সারি ২৮ পর্যন্ত, একটানা।", "মিন্টে সারি ২৯ থেকে ৫০।", "সাদায় সারি ৫১ থেকে ৭২।", "সাদায় দুই হ্যান্ডেল ও ট্যাব।", "ক্যারামেলে ছোট বোতাম।"],
  components: [
    coilCard(data, { id: "base", name: "Oval base", nameBn: "ওভাল তলা", base, row: /^তলা/, inspect: ["টেবিলে সমতল", "দুই মাথা সমান গোল"] }),
    wallCard(data, { product: "tidal", index: 1, nameBn: "তিন রঙের দেয়াল", wall, row: /দেয়াল/, inspect: ["রঙ বদল সব পেছনের মাঝখানে", "দেয়াল সব দিকে একই রকম হেলানো"] }),
    handCard(data, { product: "tidal", index: 2, hand: HAND, row: /হ্যান্ডেল/ }),
    coilCard(data, { id: "tab", name: "Closing tab", nameBn: "মুখের ট্যাব", base: tab, disc: true, row: /ট্যাব/, inspect: ["সমতল, পাক খায় না"] }),
    coilCard(data, { id: "button", name: "Cord button", nameBn: "কর্ডের বোতাম", base: button, disc: true, row: /বোতাম/, inspect: ["মাঝখানে ফুটো নেই"] }),
  ],
  assemblyNote: "আগে হ্যান্ডেল, তারপর ট্যাব। হ্যান্ডেল বসলে ট্যাবের ঠিক মাঝখান চেনা সহজ।",
  origin: { photo: photo("tidal"), seen: ["গাঢ় সবুজ, মিন্ট ও সাদা, তিনটি চওড়া ভাগ।", "লম্বা সাদা হ্যান্ডেল।", "গোল মাথার সাদা ট্যাব, ওপরে তামার রঙের বোতাম।", "সামনে ছোট চামড়ার লেবেল।"], changed: ["ধাতুর বোতামের বদলে ক্যারামেল কর্ডের চাকতি।", "চামড়ার লেবেল দেওয়া হয়নি। চাইলে নিজের নামের লেবেল লাগাতে পারেন।"], unknown: ["আসল মাপ।", "তলার আকার।", "ট্যাব কীভাবে বন্ধ হয়।"] },
  steps: cottonSteps([
    ...cordSteps("tidal", ["forest", "mint", "ivory", "caramel"], "তলা থেকে শুরু, তাই গাঢ় সবুজ কর্ড আগে নিন।", { forest: "তলা ও নিচের ভাগ।", mint: "মাঝের ভাগ।", ivory: "ওপরের ভাগ, হ্যান্ডেল ও ট্যাব।", caramel: "শুধু ছোট বোতাম।" }),
    ...machineSteps({ double: true }), ...techniqueSteps([ovalPractice("ব্যাগের তলা এভাবেই হবে, শুধু সোজা অংশ ১৬ সেমি।")]),
    ...coil({ product: "tidal", part: "base", what: "ব্যাগের ওভাল তলা", base, src: { start: 1, first: 1, grow: 2 } }),
    ...wallSteps({ product: "tidal", part: "wall", what: "ব্যাগের দেয়াল", wall, shape: "oval", angle: 84, angleText: "প্রায় ৮৫° (প্রায় খাড়া)", src: { rise: 3, colour: 4, grow: 5, rim: 5 }, stops: { 15: `এখানে চারপাশ মাপুন, ${cm(aroundAt(wall, 15))} হওয়ার কথা। বেশি হলে তলা একটু বেশি খাড়া ধরুন।` } }),
    ...h.make,
    ...nextCoil({ product: "tidal", part: "tab", what: "মুখের ট্যাব", name: "ট্যাব", like: "ব্যাগের তলা", base: tab, src: { start: 8, first: 8, grow: 8 }, frames: false }),
    ...closeDisc({ product: "tidal", part: "tab", what: "মুখের ট্যাব" }, { cord: "ivory", source: 8, size: `${cm(TAB.long)} × ${cm(TAB.wide)}`, done: "ট্যাব সমতল, শেষ মাথা চোখে পড়ে না।" }),
    ...nextCoil({ product: "tidal", part: "button", what: "কর্ডের বোতাম", name: "বোতাম", like: "গোল তলা", base: button, src: { start: 8, first: 8, grow: 8 }, frames: false }),
    ...closeDisc({ product: "tidal", part: "button", what: "কর্ডের বোতাম" }, { cord: "caramel", source: 8, size: `ব্যাস ${cm(3.2)}`, done: "ছোট শক্ত চাকতি।" }),
    ...h.join,
    ...assemblySteps("tidal", "ট্যাব ও বোতাম", [
      S("tab-place", "পেছনের মাঝখানে ট্যাবের জায়গা দাগ দিন", "পেছনের মুখের মাঝখান থেকে।", ["মুখ চেপে সমতল করুন, পেছনের মাঝখান খুঁজুন।", `মাঝখান থেকে দুই দিকে ${cm(TAB.wide / 2)} করে দাগ দিন।`, `মুখ থেকে ${cm(TAB.back)} নিচে আরেকটি দাগ দিন।`], "দুই হ্যান্ডেলের ঠিক মাঝে কি না।", "ট্যাবের গোল মাথার জন্য পরিষ্কার দাগ।", [draw(tabPlan("back", 0)), draw(tabSide)], { source: 8, topic: "joining", needs: [{ text: "স্কেল, চক" }], dims: [`চওড়া ${cm(TAB.wide)}`, `নিচে ${cm(TAB.back)}`], mistakes: ["handles"] }),
      S("tab-sew", "ট্যাবের এক মাথা পেছনে সেলাই করুন", "ট্যাবের গোল মাথার এক পাশ থেকে।", ["ট্যাব দাগে বসিয়ে দুটি পিন দিন।", "ফুট ব্যাগের ভেতরে ঢুকিয়ে, ট্যাবের কিনারা ধরে ঘুরে সেলাই দিন।", "মুখের কিনারা বরাবর একবার আড়াআড়ি সেলাই দিন, শুরু ও শেষে আটকান।"], "সেলাই ট্যাবের কিনারার ভেতরে আছে কি না।", "ট্যাব মুখের ওপর দিয়ে সামনে পড়ে।", [draw(tabPlan("back", 2))], { source: 8, topic: "joining", needs: [{ text: "ট্যাব, ২টি পিন" }], needle: "ট্যাব ও দেয়াল, দুই স্তরের ভেতর দিয়ে।", direction: "গোল মাথা ঘুরে, তারপর সোজা।", hold: "বাকি ব্যাগ মেশিনের বাঁ পাশে ঝুলিয়ে রাখুন।", warning: "ফুট না ঢুকলে মোটা সুচে হাতে একই দাগে সেলাই করুন। এটি আগে নমুনায় দেখে নিন।", mistakes: ["weak", "foot"] }),
      S("button", "ট্যাবের সামনের মাথায় বোতাম হাতে সেলাই করুন", "বোতামের মাঝখান থেকে।", [`ট্যাব সামনে নামিয়ে দেখুন, মুখ থেকে প্রায় ${cm(FRONT)} নিচে আসে।`, "গোল মাথার মাঝখানে বোতাম রাখুন।", "মোটা সুচে বোতামের চারপাশে ৮টি ফোঁড় দিন, শুধু ট্যাবের ভেতর দিয়ে।"], "সুতা ব্যাগের সামনের দেয়ালে আটকে যায়নি।", "বোতাম শক্ত, কিন্তু ট্যাব তোলা যায়।", [draw(tabPlan("front", 2)), frame("tidal", 8)], { source: 8, topic: "joining", needs: [{ text: "বোতাম, মোটা হাতের সুচ, শক্ত সুতা" }], warning: "এটি সাজের বোতাম, ব্যাগ বন্ধ রাখে না। রাস্তায় ব্যাগ খোলা থাকবে ধরে নিন।", mistakes: ["weak"] }),
    ]),
    ...finishSteps({ source: 8, shape: [{ id: "shape", title: "মুখ দুই পাশ থেকে চেপে আকার দিন", making: "শেষ যত্ন", action: [`মুখ সামনে-পেছনে ${cm(MOUTH)} রেখে দুই পাশে টানুন।`, "নিচে তোয়ালে ভরে ব্যাগ দাঁড় করান।", "মুখে চারটি ক্লিপ দিয়ে এক রাত রাখুন।"], look: "দুই পাশের কোণ সমান উঁচু কি না।", result: "মুখ ছবির মতো চওড়া ও সমান।", mistakes: ["oneside"], diagrams: [scene("pressMouth"), { k: "view", product: "tidal", index: 3 }], source: 8, topic: "quality", status: "prototype" }],
      symmetry: { title: "তিন ভাগ ও দুই হ্যান্ডেল মিলান", action: ["টেবিল থেকে প্রতিটি রঙের কিনারা মাপুন, সামনে ও পেছনে।", "দুই হ্যান্ডেলের মাথা একসাথে ধরে দেখুন।"], dims: [`গাঢ় সবুজ শেষ ${cm(28 * 0.398)}`, `মিন্ট শেষ ${cm(50 * 0.398)}`, `মোট ${cm(t.height)}`], diagram: { k: "view", product: "tidal", index: 0 }, result: "রঙের রেখা টেবিলের সমান্তরাল, হ্যান্ডেল সমান।", mistakes: ["handles", "oneside"] } }),
  ]),
  extraChecks: [{ id: "load", title: "৩ কেজি নিয়ে ঝুলিয়ে দেখা", detail: "এক ঘণ্টা, জোড়া ঢিলা হয় কি না" }, { id: "tab", title: "ট্যাব ঠিক মাঝখানে", detail: `সামনে প্রায় ${cm(FRONT)} নামে` }, { id: "seams", title: `রঙের ${bn(2)}টি জোড়া পেছনে`, detail: "সামনে থেকে দেখা যায় না" }],
};
