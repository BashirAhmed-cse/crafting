import { attachHandleSteps, asPart, frame, handleSteps, roundBase, scene, sym, wallSteps } from "../builders";
import { cordSteps, finishSteps, M, machineSteps, measures, techniqueSteps, type LooseStep } from "../common";
import { baseOf, wallOf } from "../handbook";
import type { Product, UShape } from "../types";

export const stand = (text: string[], source: number): LooseStep => ({
  id: "stand", title: "খালি অবস্থায় দাঁড়ায় কি না দেখুন", making: "শেষ যত্ন", action: text, look: "কোন জায়গা থেকে দেয়াল ঢলে পড়ে।", result: "নিজে দাঁড়ালে ভালো। না দাঁড়ালে কোন উচ্চতায় ভাঁজ পড়ে তা রেকর্ডে লিখুন।",
  warning: "নরম কর্ডের দেয়াল নিজে কতটা দাঁড়াবে, তা প্রথম নমুনা না বানিয়ে বলা যায় না।", mistakes: ["collapse"], diagrams: [scene("stand")], source, topic: "walls", status: "prototype",
});

/* ================================================================== Honey */
const honeyBase = baseOf("honey");
const honeyWall = wallOf("honey", 0, [["ivory", 12], ["mustard", 40], ["ivory", 42], ["mustard", 45], ["ivory", 47], ["mustard", 60]], 18.4, 22);
export const honey: Product = {
  id: "honey", name: "Honey Bucket Bag", kind: "বাকেট ব্যাগ", groups: ["bags"], levels: ["beginner"], difficulty: "সহজ",
  short: "গোল তলার লম্বাটে ব্যাগ, এক স্ট্র্যাপ, মাস্টার্ড গায়ে দুটি সাদা দাগ। প্রথম ব্যাগ হিসেবে এটিই নিন।",
  size: "ব্যাস ২২ × উচ্চতা ২৪ সেমি", hours: "২ থেকে ৩.৫ ঘণ্টা", weight: "৩৬০–৪২০ গ্রাম", cordM: 52.1, threadM: 400,
  hero: { src: "/handbook/honey.jpg", w: 960, h: 1200 }, feasible: "সম্ভব। প্রথম ব্যাগ হিসেবে এটিই নিন।",
  explain: ["গোল তলা থেকে দেয়াল উঠে একটু চওড়া হয়, তাই দেখতে বালতির মতো।", "নিচের অংশ সাদা, ওপরে মাস্টার্ড, মাঝে দুটি সরু সাদা দাগ। একটি সাদা স্ট্র্যাপ দুই পাশে লাগানো।"],
  features: ["তলা ২৩ পাক, ব্যাস ১৮.৪ সেমি", "দেয়াল ৬০ সারি, মুখ ২২ সেমি", "স্ট্র্যাপ ৫ সারি, লম্বা ৭০ সেমি", "শুধু সাদা ও মাস্টার্ড"],
  closeUps: [{ step: 6, label: "প্রথম রঙ বদল" }, { step: 9, label: "সোজা স্ট্র্যাপ" }, { step: 10, label: "স্ট্র্যাপের জোড়া" }],
  measures: measures([
    M.height(24, 60), M.dia("base", "তলার ব্যাস", 18.4, 23, "উল্টো করে তলার মাঝখান দিয়ে।"), M.dia("top", "মুখের ব্যাস", 22, null, "মুখের এক কিনারা থেকে উল্টো কিনারা।"), M.around(69.1),
    { id: "strapL", label: "স্ট্র্যাপের লম্বা", value: "৭০ সেমি", what: "স্ট্র্যাপের এক মাথা থেকে অন্য মাথা, জোড়া দেওয়ার আগে।", where: "টেবিলে সোজা শুইয়ে।", tool: "ফিতা", mark: "স্কেলের পাশে শুরু ও শেষ দাগ দিন।", check: "পাঁচ সারিই ৭০ সেমি।" },
    { id: "strapW", label: "স্ট্র্যাপের চওড়া", value: "২ সেমি", what: "স্ট্র্যাপ আড়াআড়ি কত চওড়া।", where: "স্ট্র্যাপের তিন জায়গায়।", tool: "স্কেল", mark: "৫ সারি × ০.৪ সেমি।", check: "তিন জায়গায় একই।" },
    { id: "strapH", label: "মুখের ওপরে স্ট্র্যাপ", value: "২৪ সেমি", what: "ব্যাগের মুখ থেকে স্ট্র্যাপের সবচেয়ে উঁচু জায়গা।", where: "ব্যাগ ঝুলিয়ে, মুখের মাঝখান থেকে সোজা ওপরে।", tool: "স্কেল", mark: "দাগ লাগে না।", check: "মোট উচ্চতা ৪৮ সেমি।" },
    M.depth(6, "স্ট্র্যাপ জোড়ার গভীরতা"),
  ]),
  base: honeyBase, walls: [{ label: "দেয়াল", spec: honeyWall }],
  cordOrder: ["তলা ও দেয়ালের প্রথম ১২ সারি সাদা, একটানা।", "সারি ১৩ থেকে ৪০ মাস্টার্ড।", "সাদা ২ সারি, মাস্টার্ড ৩, সাদা ২।", "সারি ৪৮ থেকে ৬০ মাস্টার্ড।", "সবশেষে সাদা কর্ডে স্ট্র্যাপ।"],
  components: [
    { id: "base", name: "Base", nameBn: "গোল তলা", preview: { k: "coil", base: honeyBase, from: 1, to: 23 }, dims: ["ব্যাস ১৮.৪ সেমি", "২৩ পাক"], cords: [{ cord: "ivory", meters: 6.6 }], start: "ঠিক মাঝখান থেকে, সাদা কর্ডে।", position: "প্রতিটি পাক আগের পাকের গায়ে।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: ["৩ পাক: ২.৪ সেমি", "৯ পাক: ৭.২ সেমি", "১৫ পাক: ১২ সেমি", "২৩ পাক: ১৮.৪ সেমি"], mistakes: ["center", "bowl", "wave", "notround", "gap"], inspect: ["তিন দিকে ব্যাস সমান", "টেবিলে সমতল", "মাঝে ফুটো নেই"] },
    { id: "wall", name: "Body", nameBn: "বালতির দেয়াল", preview: { k: "part", product: "honey", index: 1 }, dims: ["উচ্চতা ২৪ সেমি", "৬০ সারি, এর মধ্যে নতুন ৫৯", "নিচে ১৮.৪, উপরে ২২ সেমি"], cords: [{ cord: "ivory", meters: 9.0 }, { cord: "mustard", meters: 27.9 }], start: "তলার পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: "নতুন সারি আগের সারির ওপরে, সামান্য বাইরে হেলে।", direction: "তলার মতোই একই দিকে।", checkpoints: ["সারি ১০: চারপাশ ৫৯.৭", "সারি ২০: ৬১.৬", "সারি ৩০: ৬৩.৫", "সারি ৪০: ৬৫.৩", "সারি ৫০: ৬৭.২", "সারি ৬০: ৬৯.১ সেমি"], mistakes: ["fold", "leanin", "leanout", "oneside", "bulky", "collapse", "rimstep"], inspect: ["উচ্চতা চার জায়গায় ২৪ সেমি", "চারপাশ প্রায় ৬৯ সেমি", "সব রঙের জোড়া পেছনের মাঝখানে"] },
    { id: "strap", name: "Strap", nameBn: "স্ট্র্যাপ", preview: { k: "part", product: "honey", index: 2 }, dims: ["লম্বা ৭০ সেমি", "চওড়া ২ সেমি", "৫ সারি"], cords: [{ cord: "ivory", meters: 3.5 }], start: "এক মাথা থেকে, স্কেলের পাশে।", position: "সোজা সারি, একটির পাশে একটি।", direction: "এক মাথা থেকে অন্য মাথা, কর্ড ঘুরিয়ে ফেরা।", checkpoints: ["প্রতি সারি ৭০ সেমি", "৫ সারিতে চওড়া ২ সেমি"], mistakes: ["twist", "gap", "miss"], inspect: ["টেবিলে সোজা শুয়ে থাকে", "পাক খায় না", "তিন জায়গায় চওড়া ২ সেমি"] },
  ],
  assemblyNote: "স্ট্র্যাপের দুই মাথা দেয়ালের বাইরে, মুখের দুই পাশে ঠিক মুখোমুখি বসে।",
  steps: [
    ...cordSteps("honey", ["ivory", "mustard"], "দুই রঙ লাগবে: সাদা ও মাস্টার্ড।", { ivory: "তলা, দেয়ালের নিচের ১২ সারি, দুটি সরু দাগ ও স্ট্র্যাপ। তলা থেকে দেয়াল পর্যন্ত কাটবেন না।", mustard: "দেয়ালের বেশির ভাগ।" }),
    ...machineSteps({ double: true }),
    ...techniqueSteps([]),
    ...roundBase({ product: "honey", part: "base", what: "ব্যাগের গোল তলা", base: honeyBase, src: { start: 2, first: 3, grow: 4 } }),
    ...wallSteps({ product: "honey", part: "wall", what: "ব্যাগের দেয়াল", wall: honeyWall, shape: "round", angle: 85, angleText: "প্রায় ৮৫° (সামান্য হেলানো)", src: { rise: 5, colour: 6, grow: 7, rim: 8 } }),
    ...asPart({ product: "honey", part: "strap", what: "ব্যাগের স্ট্র্যাপ" }, [
      { id: "row1", title: "স্কেল ধরে ৭০ সেমির প্রথম দুই সারি জোড়া দিন", action: ["টেবিলে স্কেল আটকে পাশে ৭০ সেমি সাদা কর্ড সোজা রাখুন।", "মাথায় কর্ড ঘুরিয়ে পাশে ফিরিয়ে আনুন।", "মাঝের খাঁজে জিগজ্যাগ দিন।"], needs: [{ cord: "ivory", text: "সাদা কর্ড, পুরো স্ট্র্যাপে আনুমানিক ৩.৫ মি" }, { text: "লম্বা স্কেল, টেপ" }], dims: ["প্রতি সারি ৭০ সেমি"], cord: "দুই কর্ড স্কেল ধরে সোজা।", needle: "দুই কর্ডের মাঝের খাঁজে।", direction: "এক মাথা থেকে অন্য মাথা।", hold: "দুই কর্ডে সমান টান রাখুন।", count: "২ সারি", look: "স্কেল থেকে সরে বাঁকা হচ্ছে কি না।", result: "৭০ সেমি লম্বা, ০.৮ সেমি চওড়া সোজা ফালি।", mistakes: ["twist", "gap"], diagrams: [scene("ruler", { rows: 2, cm: 70, cord: "ivory" }), sym("straight")], source: 9, topic: "handles", status: "reference" },
      { id: "flip", title: "সারি শেষে কাজ উল্টে দিন", action: ["সারি শেষে সুচ ও ফুট তুলুন।", "স্ট্র্যাপ উল্টে দিন, নিচের পিঠ ওপরে।", "এতে নতুন কর্ড আবার ডান পাশে পড়ে।"], cord: "নতুন কর্ড আবার ফুটের ডান পাশে।", count: "প্রতি সারি শেষে একবার", look: "সেলাই করা অংশ বাঁয়ে আছে কি না।", result: "পরের সারি শুরু করার জন্য তৈরি।", warning: "না উল্টালে নতুন কর্ড বাঁ পাশে পড়ে যায়।", mistakes: ["twist"], diagrams: [scene("flipWork", { cord: "ivory" }), sym("strap")], source: 9, topic: "handles", status: "reference" },
      { id: "rows", title: "মোট ৫ সারি পূর্ণ করুন", action: ["একইভাবে সারি ৩, ৪ ও ৫ যোগ করুন।", "প্রতি সারি শেষে কর্ড ঘোরান, কাজ উল্টান।"], needs: [{ cord: "ivory", text: "সাদা কর্ড" }], dims: ["চওড়া ২ সেমি", "লম্বা ৭০ সেমি"], needle: "শেষ দুই সারির মাঝের খাঁজে।", direction: "একবার যাওয়া, একবার ফেরা।", hold: "সমান টান, নাহলে স্ট্র্যাপ বেঁকে যাবে।", count: "৫ সারি", look: "প্রতি সারি শেষে টেবিলে রেখে সোজা কি না।", result: "চওড়া ২ সেমি, লম্বা ৭০ সেমি, টেবিলে সোজা।", mistakes: ["twist", "miss"], diagrams: [scene("ruler", { rows: 5, cm: 70, cord: "ivory" }), sym("strap"), frame("honey", 9)], source: 9, topic: "handles", status: "reference" },
    ]),
    ...asPart({ product: "honey", part: "attach", what: "স্ট্র্যাপ ও বডির জোড়া" }, [
      { stage: "assembly", id: "mark", title: "মুখের দুই পাশে মুখোমুখি দাগ দিন", action: ["পেছনের মাঝখান চিনে নিন। দুই পাশে এক জায়গায় প্রথম দাগ দিন।", "চারপাশ মেপে অর্ধেকে দ্বিতীয় দাগ দিন।", "দুই জায়গায় মুখ থেকে ৬ সেমি নিচে আরেকটি দাগ দিন।"], needs: [{ text: "ফিতা, কলম বা রঙিন সুতা" }], dims: ["চারপাশ ৬৯.১ সেমি, অর্ধেক প্রায় ৩৪.৫ সেমি", "নিচে ৬ সেমি"], look: "দুই দাগ ঠিক মুখোমুখি কি না।", result: "স্ট্র্যাপের দুই মাথার জায়গা ঠিক।", mistakes: ["handles"], diagrams: [scene("sideStrap", { depth: 6, cord: "ivory", body: "mustard", w: 2 }), { k: "view", product: "honey", index: 2 }], source: 10, topic: "handles", status: "reference" },
      { stage: "assembly", id: "pin", title: "স্ট্র্যাপ পাক ছাড়া পিন দিয়ে আটকান", action: ["স্ট্র্যাপের মাথা দেয়ালের বাইরে, ৬ সেমি দাগ পর্যন্ত বসান।", "স্ট্র্যাপ পাক খেয়েছে কি না দেখে পিন দিন।", "স্ট্র্যাপ ধরে তুলে দেখুন, ব্যাগ সোজা ঝোলে কি না।"], needs: [{ text: "পিন" }], look: "স্ট্র্যাপের এক পিঠই পুরোটা বাইরে আছে কি না।", result: "ব্যাগ সোজা ঝোলে।", warning: "পিন সুচের নিচে যাওয়ার আগে খুলে নিন।", mistakes: ["handles", "twist"], diagrams: [scene("sideStrap", { depth: 6, cord: "ivory", body: "mustard", w: 2, on: 1 })], source: 10, topic: "handles", status: "reference" },
      { stage: "assembly", id: "lay", title: "দেয়াল টেবিলে শুইয়ে ফুটের নিচে আনুন", action: ["দেয়াল টেবিলে শুইয়ে নিন।", "বিপরীত দেয়াল হাত দিয়ে সরিয়ে রাখুন।", "হাতের চাকা এক পাক ঘুরিয়ে দেখুন।"], dims: ["দুই স্তর কর্ড, প্রায় ০.৮ সেমি"], look: "ফুট দুই স্তরের ওপর নামে কি না।", result: "ফুটের নিচে শুধু এক দেয়াল আর স্ট্র্যাপ।", warning: "না ঢুকলে জোর করবেন না।", mistakes: ["foot"], diagrams: [scene("layFlat"), scene("footGap", { two: 1 })], source: 10, topic: "handles", status: "prototype" },
      { stage: "assembly", id: "box", title: "চারকোনা ঘর সেলাই করুন", action: ["স্ট্র্যাপের চওড়া ধরে ২ সেমি চওড়া চারকোনা ঘর দিন।", "কোণায় সুচ নিচে রেখে ঘোরান।"], dims: ["ঘরের চওড়া ২ সেমি"], needle: "স্ট্র্যাপ ও দেয়াল, দুই স্তরের ভেতর দিয়ে।", direction: "এক কোণা থেকে চার পাশ ঘুরে আবার সেই কোণা।", hold: "হাতের চাকা ঘুরিয়ে ধীরে।", look: "ভেতরের পিঠে সেলাই এসেছে কি না।", result: "মাথা চার দিক থেকে আটকানো।", mistakes: ["weak", "foot"], diagrams: [scene("attachSew", { cord: "ivory", depth: 6, upto: 1 }), sym("box")], source: 10, topic: "handles", status: "reference" },
      { stage: "assembly", id: "cross", title: "ভেতরে ক্রস, নিচে ঘন জিগজ্যাগ দিন", action: ["ঘরের ভেতরে কোনাকুনি দুটি সেলাই দিন।", "নিচের মাথায় ঘন জিগজ্যাগ দিয়ে কর্ডের মাথা ঢাকুন।"], needle: "দুই স্তরের ভেতর দিয়ে।", direction: "প্রথমে X, শেষে নিচে আড়াআড়ি।", look: "কোনো মাথা বেরিয়ে আছে কি না।", result: "মাথা ঢাকা, স্ট্র্যাপ নড়ে না।", mistakes: ["weak"], diagrams: [scene("attachSew", { cord: "ivory", depth: 6, upto: 3 }), sym("box")], source: 10, topic: "handles", status: "reference" },
      { stage: "assembly", id: "other", title: "অন্য পাশেও একইভাবে জোড়া দিন", action: ["স্ট্র্যাপ পাক খায়নি, আবার দেখুন।", "দ্বিতীয় মাথায় ঘর, ক্রস ও ঘন সেলাই দিন।"], look: "দুই মাথা একই গভীরতায় কি না।", result: "স্ট্র্যাপ পাকানো নয়, দুই পাশ সমান।", mistakes: ["twist", "handles"], diagrams: [frame("honey", 10)], source: 10, topic: "handles", status: "reference" },
      { stage: "assembly", id: "test", title: "৩ কেজি ঝুলিয়ে ১০ মিনিট রাখুন", action: ["ব্যাগে ৩ কেজি রেখে স্ট্র্যাপ ধরে ঝুলিয়ে দিন।", "১০ মিনিট পর দুই জোড়ার সেলাই দেখুন।"], needs: [{ text: "৩ কেজি ওজনের জিনিস, ঘড়ি" }], dims: ["৩ কেজি", "১০ মিনিট"], look: "মাথা সরে কি না, সুতা ছিঁড়ে কি না।", result: "জোড়া নড়েনি।", warning: "এটি পরীক্ষার মান, বহন ক্ষমতার নিশ্চয়তা নয়। এই জোড়া কত ওজন নেয়, এখনো পরীক্ষা হয়নি।", mistakes: ["weak"], diagrams: [scene("hang")], source: 10, topic: "quality", status: "prototype" },
    ]).map((s) => ({ ...s, part: undefined })),
    ...finishSteps({ source: 11, shape: [stand(["খালি ব্যাগ টেবিলে বসান, স্ট্র্যাপ নামিয়ে দিন।", "২৪ সেমি দেয়াল নিজে দাঁড়ায় কি না দেখুন।"], 11)], symmetry: { title: "স্ট্র্যাপ ধরে তুলে সোজা ঝোলে কি না দেখুন", action: ["স্ট্র্যাপ ধরে ব্যাগ তুলুন।", "সোজা ঝুলতে হবে, এক দিকে হেলবে না।", "মুখের ব্যাস দুই দিকে মাপুন।"], dims: ["মুখের ব্যাস প্রায় ২২ সেমি"], diagram: { k: "view", product: "honey", index: 0 }, result: "সোজা ঝোলে, মুখ গোল।", mistakes: ["handles", "notround"] } }),
  ],
  extraChecks: [{ id: "hang", title: "স্ট্র্যাপ ধরে তুললে সোজা ঝোলে", detail: "স্ট্র্যাপ পাকানো নয়" }],
};

/* ================================================================== Harbour */
const harbourBase = baseOf("harbour");
const harbourWall = wallOf("harbour", 0, [["sky", 24], ["ivory", 34], ["mustard", 36], ["ivory", 39], ["mustard", 45], ["ivory", 60], ["sky", 65]], 28, 30.4);
const harbourU: UShape = { cord: "mustard", span: 9.2, height: 9.4, lens: [22.2, 23.4, 24.7, 25.9] };
export const harbour: Product = {
  id: "harbour", name: "Harbour Storage Basket", kind: "স্টোরেজ বাস্কেট", groups: ["storage", "decor"], levels: ["intermediate"], difficulty: "মাঝারি",
  short: "বড় গোল ঝুড়ি, দুই পাশে মাস্টার্ড হ্যান্ডেল। কম্বল বা খেলনা রাখার জন্য।",
  size: "ব্যাস ৩০ × উচ্চতা ২৬ সেমি", hours: "৩ থেকে ৫.৫ ঘণ্টা", weight: "৫৮০–৬৭০ গ্রাম", cordM: 83.3, threadM: 600,
  hero: { src: "/handbook/harbour.jpg", w: 1100, h: 1000 }, feasible: "সম্ভব। বড় ও ভারী, তাই ধরে রাখা কঠিন।",
  explain: ["বড় গোল তলা আর প্রায় খাড়া দেয়ালের ঝুড়ি।", "নিচে নীল, মাঝে সাদা, তার মধ্যে একটি সরু ও একটি চওড়া মাস্টার্ড দাগ, মুখে আবার নীল। দুই পাশে ছোট দুটি হ্যান্ডেল।"],
  features: ["তলা ৩৫ পাক, ব্যাস ২৮ সেমি", "দেয়াল ৬৫ সারি, উচ্চতা ২৬ সেমি", "হ্যান্ডেল ২টি, প্রতিটি ৪ সারি", "তিন রঙ, দেয়ালে ৬ বার রঙ বদল"],
  closeUps: [{ step: 6, label: "নীল থেকে সাদা" }, { step: 9, label: "ছোট হ্যান্ডেল" }, { step: 10, label: "হ্যান্ডেলের জোড়া" }],
  measures: measures([
    M.height(26, 65), M.dia("base", "তলার ব্যাস", 28, 35, "উল্টো করে তলার মাঝখান দিয়ে।"), M.dia("top", "মুখের ব্যাস", 30.4, null, "মুখের এক কিনারা থেকে উল্টো কিনারা।"), M.around(95.5), M.handleH(9.4, 5), M.span(9.2), M.depth(4.4, "হ্যান্ডেল জোড়ার গভীরতা"),
    { id: "handleW", label: "হ্যান্ডেলের চওড়া", value: "১.৬ সেমি", what: "হ্যান্ডেলের ফালি আড়াআড়ি কত চওড়া।", where: "হ্যান্ডেলের পা ও ওপরের বাঁকে।", tool: "স্কেল", mark: "৪ সারি × ০.৪ সেমি।", check: "পুরো হ্যান্ডেলে একই চওড়া।" },
  ]),
  base: harbourBase, walls: [{ label: "দেয়াল", spec: harbourWall }],
  cordOrder: ["তলা ও দেয়ালের প্রথম ২৪ সারি নীল, একটানা।", "সাদা ১০ সারি, মাস্টার্ড ২, সাদা ৩, মাস্টার্ড ৬, সাদা ১৫।", "মুখের শেষ ৫ সারি আবার নীল।", "মাস্টার্ড কর্ডে দুটি হ্যান্ডেল।"],
  components: [
    { id: "base", name: "Base", nameBn: "গোল তলা", preview: { k: "coil", base: harbourBase, from: 1, to: 35 }, dims: ["ব্যাস ২৮ সেমি", "৩৫ পাক"], cords: [{ cord: "sky", meters: 15.4 }], start: "ঠিক মাঝখান থেকে, নীল কর্ডে।", position: "প্রতিটি পাক আগের পাকের গায়ে, হালকা হাতে।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: ["৯ পাক: ৭.২ সেমি", "২১ পাক: ১৬.৮ সেমি", "৩৫ পাক: ২৮ সেমি"], mistakes: ["bowl", "wave", "notround", "center", "tangle"], inspect: ["তিন দিকে ব্যাস ২৮ সেমির কাছে", "টেবিলে সমতল", "ফাঁক নেই"] },
    { id: "wall", name: "Body", nameBn: "ঝুড়ির দেয়াল", preview: { k: "part", product: "harbour", index: 1 }, dims: ["উচ্চতা ২৬ সেমি", "৬৫ সারি, এর মধ্যে নতুন ৬৪", "নিচে ২৮, উপরে ৩০.৪ সেমি"], cords: [{ cord: "sky", meters: 25.0 }, { cord: "ivory", meters: 25.7 }, { cord: "mustard", meters: 7.3 }], start: "তলার পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: "নতুন সারি আগের সারির ঠিক ওপরে, প্রায় খাড়া।", direction: "তলার মতোই একই দিকে।", checkpoints: ["সারি ১০: চারপাশ ৮৯.১", "সারি ২৪: ৯০.৭, রঙ বদল", "সারি ৩৯: ৯২.৫, দাঁড়ায় কি না পরীক্ষা", "সারি ৫০: ৯৩.৮", "সারি ৬৫: ৯৫.৫ সেমি"], mistakes: ["fold", "collapse", "leanout", "leanin", "oneside", "bulky"], inspect: ["উচ্চতা চার জায়গায় ২৬ সেমি", "চারপাশ প্রায় ৯৬ সেমি", "সব জোড়া পেছনের মাঝখানে"] },
    { id: "handle", name: "Handles", nameBn: "হ্যান্ডেল", count: "২টি", preview: { k: "part", product: "harbour", index: 2 }, dims: ["মাঝখান থেকে মাঝখান ৯.২ সেমি", "উচ্চতা ৯.৪ সেমি", "চওড়া ১.৬ সেমি"], cords: [{ cord: "mustard", meters: 1.9 }], cordNote: "দুটি হ্যান্ডেল মিলে।", start: "সবচেয়ে ভেতরের সারি থেকে।", position: "পরের সারি আগেরটির বাইরের গায়ে।", direction: "এক পা থেকে অন্য পা, কর্ড ঘুরিয়ে ফেরা।", checkpoints: ["সারির লম্বা: ২২.২, ২৩.৪, ২৪.৭, ২৫.৯ সেমি"], mistakes: ["twist", "handles"], inspect: ["দুটি একটির ওপর একটি রাখলে মেলে", "চওড়া ১.৬ সেমি"] },
  ],
  assemblyNote: "দুটি হ্যান্ডেল ঝুড়ির দুই পাশে, ঠিক মুখোমুখি বসে। পা দেয়ালের বাইরে, মুখ থেকে ৪.৪ সেমি নিচ পর্যন্ত।",
  steps: [
    ...cordSteps("harbour", ["sky", "ivory", "mustard"], "নীল সবচেয়ে বেশি লাগে, তাই আগে নীল মাপুন।", { sky: "তলা, দেয়ালের নিচের ২৪ সারি ও মুখের ৫ সারি। তলা থেকে দেয়াল পর্যন্ত কাটবেন না।", ivory: "দেয়ালের মাঝের তিনটি সাদা অংশ।", mustard: "দুটি দাগ ও দুটি হ্যান্ডেল।" }),
    ...machineSteps({ double: true }), ...techniqueSteps([]),
    ...roundBase({ product: "harbour", part: "base", what: "ঝুড়ির গোল তলা", base: harbourBase, src: { start: 2, first: 3, grow: 4 }, noteFor: (from) => (from > 21 ? "তলা এখন বড়। বাঁ পাশে একই উচ্চতার টেবিল দিন, যেন ওজন না ঝোলে।" : undefined) }),
    ...wallSteps({ product: "harbour", part: "wall", what: "ঝুড়ির দেয়াল", wall: harbourWall, shape: "round", angle: 87, angleText: "প্রায় ৮৭° (প্রায় খাড়া)", src: { rise: 5, colour: 6, grow: 7, rim: 8 }, stops: { 38: "এখানে উচ্চতা প্রায় ১৫ সেমি। থেমে ঝুড়ি টেবিলে বসান, দেয়াল দাঁড়ায় কি না দেখুন। ঢলে পড়লে আর উঁচু করার আগে ফল রেকর্ডে লিখুন।", 50: "ওজন এখন আধা কেজির দিকে যাচ্ছে। বাঁ পাশে টেবিলের ভর না থাকলে দেয়ালের কোণ বদলে যায়।" } }),
    ...handleSteps({ product: "harbour", part: "handle", what: "মাস্টার্ড হ্যান্ডেল", u: harbourU, source: 9, frameIdx: true }),
    ...attachHandleSteps({ product: "harbour", what: "ঝুড়ি", place: "ঝুড়ির দুই পাশে", markText: "ঝুড়ির দুই পাশে, ঠিক মুখোমুখি জায়গায় মাঝখান চিহ্ন দিন।", span: 9.2, depth: 4.4, width: 1.6, cord: "mustard", source: 10, testText: "ঝুড়িতে ৩ কেজি রেখে দুই হ্যান্ডেল ধরে ঝুলিয়ে দিন।" }),
    ...finishSteps({ source: 11, shape: [stand(["খালি ঝুড়ি টেবিলে বসান, হাত সরান।", "২৬ সেমি দেয়াল সোজা দাঁড়ায় কি না দেখুন।"], 11)], symmetry: { title: "কম্বল ভরে দুই হ্যান্ডেল ধরে তুলুন", action: ["ঝুড়িতে একটি কম্বল ভরুন।", "দুই হ্যান্ডেল ধরে তুলুন, এক দিকে হেলে কি না দেখুন।", "মুখের ব্যাস দুই দিকে মাপুন।"], dims: ["মুখের ব্যাস প্রায় ৩০.৪ সেমি"], diagram: { k: "view", product: "harbour", index: 2 }, result: "সোজা ওঠে, আকার বদলায় না।", mistakes: ["handles", "collapse"] } }),
  ],
  extraChecks: [{ id: "lift", title: "দুই হ্যান্ডেল ধরে তুললে হেলে না", detail: "কম্বল ভরে পরীক্ষা" }],
};
