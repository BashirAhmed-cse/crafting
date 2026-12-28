import { bn, cm, metres } from "@/lib/bn";
import { asPart, frame, rimSteps, roundBase, sym } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { fresh } from "../new/adapt";
import { draw } from "../new/draw";
import { CLOCK, joinSame, onlySet, rowOf, upTo, words } from "../new/exact";
import { cut, DISC, disc, DISCS, EDGE, floor as base, FLOOR, footSeam, HIGH, LEAN, linkCm, linkNear, marks, pair, pairCm, pinned, ring, rosette as data, sideJoints, sideSeam, TOP } from "../new/rosette";
import { hoursOf, totalOf, weightOf } from "../new/spec";
import type { Product, Step } from "../types";

const row = (r: RegExp) => rowOf(data, r);
const one = pairCm / 200;
const L = metres(pairCm / 100);
const hand = "হাতের মোটা সুচ, শক্ত সাদা সুতা, থিম্বল";
const p = { source: 4, topic: "round" as const, status: "prototype" as const };
const twin: Step[] = asPart({ product: "rosette", part: "disc", what: "জোড়া চাকতি" }, [
  { ...p, id: "keep", title: "প্রথম চাকতি শেষে কর্ড কাটবেন না", start: "প্রথম চাকতির শেষ সেলাই থেকে।", action: ["১৩ পাক শেষে ১ সেমি তিনবার সেলাই দিয়ে আটকান।", `বাকি কর্ড মাপুন, প্রায় ${metres(pairCm / 100 - one + 0.03)} থাকার কথা।`, "কম হলে জোড়া দিয়ে লম্বা করে নিন।"], needs: [{ text: "ফিতা" }], dims: [`চাকতি ${cm(DISC)}`, `এক জোড়ার মোট কর্ড ${L}`], cord: "চাকতির গায়ে লেগে আছে, বাকিটা ঢিলা।", look: "সেলাইয়ের শেষ জায়গা খুলে যায় কি না।", result: "একটি চাকতি, সাথে লম্বা কর্ড।", mistakes: ["count"], diagrams: [draw(pair("প্রথম চাকতি, কর্ড কাটা হয়নি", 1, 0)), frame("rosette", 3)] , source: 3 },
  { ...p, id: "second", title: "কর্ডের অন্য মাথা থেকে দ্বিতীয় চাকতি শুরু করুন", start: "কর্ডের খোলা মাথা থেকে, নতুন মাঝখান।", action: ["খোলা মাথা তেরছা কেটে ঘড়ির কাঁটার দিকে ৩ পাক পেঁচান, পিন দিন।", "প্রথম চাকতির মতোই মাঝখান আটকে জিগজ্যাগ শুরু করুন।", "প্রথম চাকতি টেবিলে আলগা থাকবে, কাজের সাথে ঘুরবে।"], needs: [{ cord: "ivory", text: `একই সাদা কর্ড, এই চাকতিতে ${upTo(one)}` }, { text: "২টি পিন, কাঁচি" }], dims: ["৩ পাকে ২.৪ সেমি"], cord: "প্রতিটি পাক আগের পাকের গায়ে, সমতল।", needle: "দুই কর্ডের মাঝের খাঁজে।", direction: "ভালো পিঠ থেকে দেখলে দুই চাকতিই ঘড়ির কাঁটার দিকে।", hold: "প্রথম চাকতির ওজন যেন কর্ড না টানে।", count: "৩ পাক", look: "দুই চাকতির ভালো পিঠ একই দিকে কি না।", result: "দ্বিতীয় চাকতির শক্ত মাঝখান।", warning: "উল্টো দিকে পেঁচালে দুই চাকতির মাঝের বাঁক ছবির মতো হবে না।", mistakes: ["center", "twist"], diagrams: [draw(pair("দ্বিতীয় চাকতির শুরু", 1, 0.23, "", [], false)), sym("curve")] },
  { ...p, id: "meet", title: `দ্বিতীয় চাকতি ১৩ পাকে শেষ করুন, মাঝে ${cm(Math.round(linkCm))} রাখুন`, start: "দ্বিতীয় চাকতির ৩ নম্বর পাক থেকে একটানা।", action: ["১৩ পাক পর্যন্ত সেলাই করুন।", `দুই চাকতি পাশাপাশি ছোঁয়ালে মাঝের কর্ড প্রায় ${cm(Math.round(linkCm))} হবে।`, "বেশি থাকলে দ্বিতীয় চাকতির শেষ পাক একটু বাড়ান, কম হলে একটু খুলুন।"], needs: [{ cord: "ivory", text: "একই সাদা কর্ড" }, { text: "স্কেল" }], dims: [`দুটিই ${cm(DISC)}`, `মাঝের কর্ড প্রায় ${cm(Math.round(linkCm))}`], cord: "বাঁ চাকতির ওপর থেকে নেমে ডান চাকতির নিচ দিয়ে ঢোকে।", needle: "দুই কর্ডের মাঝের খাঁজে।", direction: "ঘড়ির কাঁটার দিকে।", hold: "শেষ পাকে ধীরে, দুই চাকতি টেবিলে সমতল রেখে।", count: "১৩ পাক", look: "মাঝের কর্ড ইংরেজি S-এর মতো মসৃণ কি না।", result: "এক কর্ডে জোড়া দুই সমান চাকতি।", mistakes: ["count", "ends", "bowl"], diagrams: [draw(linkNear), frame("rosette", 4)] },
  { ...p, id: "four", topic: "quality", title: "এভাবে মোট চার জোড়া বানান", start: "প্রতিটির প্রথম চাকতির মাঝখান থেকে।", action: ["আরও তিন জোড়া একই মাপে বানান।", "আটটি চাকতি পাশাপাশি রেখে মাপুন।"], needs: [{ cord: "ivory", text: `সাদা কর্ড, প্রতি জোড়ায় ${L}, চার জোড়ায় ${upTo((pairCm * 4) / 100)}` }], dims: [`প্রতিটি ${cm(DISC)}`], count: "৪ জোড়া, ৮টি চাকতি", look: "ব্যাসের পার্থক্য ০.৩ সেমির কম কি না।", result: "আটটি সমান সমতল চাকতি, জোড়ায় জোড়ায় বাঁধা।", mistakes: ["count", "bowl", "notround"], diagrams: [draw(pair("প্রতিটি জোড়া এই রকম", 1, 1, "", [{ t: cm(DISC), h: [-DISC, 0, 7.4], from: 0 }]))] },
]);
const j = { stage: "assembly" as const, making: "তলা ও চাকতির জোড়া", topic: "joining" as const, status: "prototype" as const };
const assembly: Step[] = [
  { ...j, source: 5, id: "attach-mark", title: "তলার কিনারা আট ভাগ করুন", start: "তলার শেষ মাথা থেকে, সেটিই পেছন।", action: [`কিনারার চারপাশ মাপুন, প্রায় ${cm(EDGE * 8)}।`, `আট ভাগ করুন, প্রতি ভাগ ${cm(EDGE)}। রঙিন সুতায় দাগ দিন।`, "প্রতি দুই ভাগে এক জোড়া চাকতি বসবে।"], needs: [{ text: "ফিতা, রঙিন সুতা" }], dims: [`প্রতি ভাগ ${cm(EDGE)}`], direction: CLOCK, count: "৮টি দাগ", look: "উল্টো দিকের দাগ মাঝখান দিয়ে সোজা মেলে কি না।", result: "আট চাকতির জায়গা ঠিক করা।", mistakes: ["count"], diagrams: [draw(marks)] },
  { ...j, source: 5, id: "attach-pin", title: "প্রথম জোড়া কিনারায় দাঁড় করান", start: "পেছনের দাগের ডান পাশের ভাগ থেকে।", action: ["চাকতির ভালো পিঠ ভেতরের দিকে রাখুন।", "চাকতির নিচের কর্ড তলার শেষ কর্ডের বাইরের গায়ে ঠেকান, মাঝখান ভাগের মাঝে।", "দুটি পিন দিন। পাশের চাকতিটিও একই ভাবে।"], needs: [{ text: "এক জোড়া চাকতি, ৪টি পিন" }], dims: [`বাইরে হেলানো প্রায় ${bn(LEAN)}°`], cord: "চাকতি তলার ওপরে নয়, কিনারার পাশে।", count: "২টি চাকতি", look: "চাকতির নিচ টেবিল ছুঁয়ে আছে কি না।", result: "দুই চাকতি একটু বাইরে হেলে দাঁড়িয়ে আছে।", mistakes: ["leanout", "oneside"], diagrams: [draw(pinned), draw(cut)] },
  { ...j, source: 5, id: "attach-foot", title: "চাকতির নিচ তলার কিনারায় হাতে সেলাই করুন", start: "ছোঁয়ার জায়গার বাঁ মাথা থেকে।", action: ["সুচ তলার শেষ কর্ডের ভেতর দিয়ে চাকতির নিচের কর্ডে নিন, আবার ফিরিয়ে আনুন।", "৪ সেমি জায়গায় প্রায় ৯টি ফোঁড় দিন।", "একই পথে ফিরে এসে আবার ৯টি দিন, ভেতরে গিঁট দিন।"], needs: [{ text: hand }], dims: ["প্রতি চাকতিতে ৪ সেমি", "ফোঁড় থেকে ফোঁড় প্রায় ০.৪৫ সেমি"], cord: "তলার শেষ কর্ড ও চাকতির শেষ কর্ড গায়ে গায়ে।", needle: "দুই কর্ডের আধা অংশ ধরে, যেন সুতা বাইরে কম দেখা যায়।", direction: "বাঁ থেকে ডানে, তারপর ফিরে।", hold: "বাঁ হাতে চাকতি হেলানো কোণে ধরুন।", count: "যাওয়া-আসা মিলে প্রায় ১৮টি ফোঁড়", look: "সুতা টানলে চাকতি কাত বদলায় কি না।", result: "চাকতি তলার সাথে শক্ত, একটু বাইরে হেলে থাকে।", mistakes: ["weak", "miss", "leanout"], diagrams: [draw(footSeam), frame("rosette", 5)] },
  { ...j, source: 6, id: "attach-rest", title: "বাকি তিন জোড়া ঘুরে বসান", start: "আগের জোড়ার ডান পাশের ভাগ থেকে।", action: ["একই ভাবে ৩ ও ৪, তারপর ৫ ও ৬, শেষে ৭ ও ৮ নম্বর বসান।", "প্রতি জোড়া বসিয়ে উচ্চতা ও হেলানো মিলান।", "সব বসানোর পর একটু দূর থেকে দেখুন।"], needs: [{ text: `৩ জোড়া চাকতি, ${hand}` }], dims: [`উচ্চতা ${cm(HIGH)}`, `ওপরে এপার-ওপার ${cm(TOP)}`], cord: "পাশাপাশি চাকতি একে অন্যকে ছুঁয়ে থাকবে।", needle: "আগের মতো, নিচের ৪ সেমিতে।", direction: CLOCK, count: "৬টি চাকতি, মোট ৮", look: "কোনো দুটির মাঝে বড় ফাঁক আছে কি না।", result: "আটটি চাকতি পাপড়ির মতো চারদিকে।", warning: "শেষ চাকতির জায়গা কম বা বেশি হলে জোর করে চাপবেন না। আগের পিন সরিয়ে ফাঁক সমান ভাগ করুন।", mistakes: ["oneside", "count", "leanout"], diagrams: [draw(ring(8, "আট চাকতির ক্রম, উপর থেকে"))] },
  { ...j, source: 6, id: "attach-side", title: "পাশাপাশি চাকতি একে অন্যের সাথে জোড়া দিন", start: "১ ও ২ নম্বর চাকতির ছোঁয়ার জায়গা থেকে।", action: ["দুই চাকতির শেষ কর্ড যেখানে ছুঁয়েছে, সেখানে ৩ সেমি জুড়ে ৭টি ফোঁড় দিন।", "একই পথে ফিরে আসুন, পেছনে গিঁট দিন।", "এভাবে আটটি জায়গায় করুন।"], needs: [{ text: hand }], dims: ["প্রতি জোড়া ৩ সেমি"], cord: "এক জোড়ার মাঝের S কর্ড ফোঁড়ের ওপরে মসৃণ থাকবে।", needle: "দুই চাকতির শেষ কর্ডের আধা অংশ ধরে।", direction: "নিচ থেকে ওপরে, তারপর ফিরে।", hold: "দুই চাকতি আঙুলে একসাথে চেপে।", count: "৮টি জায়গা", look: "সামনে ও ভেতর থেকে ফোঁড় চোখে লাগে কি না।", result: "আট চাকতির বলয় নিজে দাঁড়িয়ে থাকে।", mistakes: ["weak", "miss"], diagrams: [draw(sideSeam), draw(sideJoints), frame("rosette", 6)] },
  { ...j, source: 7, topic: "quality", id: "attach-test", title: "হালকা চাপ দিয়ে জোড়া দেখুন", start: "১ নম্বর চাকতি থেকে।", action: ["প্রতিটি চাকতি এক আঙুলে বাইরে ও ভেতরে আলতো ঠেলুন।", "ট্রেতে ২০০ গ্রাম হালকা জিনিস রেখে ৫ মিনিট পর আবার দেখুন।", "ফল রেকর্ডে লিখুন।"], needs: [{ text: "২০০ গ্রাম হালকা শুকনো জিনিস" }], dims: ["২০০ গ্রাম, ৫ মিনিট"], count: "৮টি চাকতি", look: "ফোঁড় ঢিলা হয় কি না, চাকতি হেলে পড়ে কি না।", result: "চাকতি আগের জায়গায় ফিরে আসে।", warning: "এটি নমুনা পরীক্ষা, কত ওজন নেয় তার নিশ্চয়তা নয়। চাকতি ধরে ট্রে তুলবেন না, তলার নিচে হাত দিন।", mistakes: ["weak", "leanout"], diagrams: [frame("rosette", 7), draw(cut)] },
];

export const rosette: Product = {
  id: "rosette", name: "Rosette Petal Tray", kind: "পাপড়ি ঘেরা গোল ট্রে", groups: ["decor", "dining"], levels: ["advanced"], difficulty: "কঠিন", exact: true,
  short: "গোল সাদা ট্রে, চারপাশে ফুলের পাপড়ির মতো আটটি প্যাঁচানো চাকতি।",
  size: `তলা ${cm(FLOOR)}, ওপরে ${cm(TOP)}`, hours: hoursOf(data.cordTable, [4, 6]), weight: weightOf(data.cordTable), cordM: totalOf(data.cordTable), threadM: data.threadM,
  hero: { src: "/originals/rosette.jpg", w: 736, h: 981 },
  feasible: "সম্ভব মনে হয়। চাকতি বানানো সহজ, কিন্তু অনেকগুলো। আসল পরীক্ষা চাকতি দাঁড় করানো, কারণ জোড়ার জায়গা ছোট।",
  explain: ["নিচে একটি সমতল কয়েল করা গোল তলা।", "চারপাশে আটটি প্যাঁচানো চাকতি দাঁড়িয়ে দেয়াল হয়।", "প্রতি দুই চাকতি একই কর্ডে তৈরি, তাই মাঝে কর্ড S-এর মতো ঘুরে যায়।"],
  features: [`তলা ২৮ পাক, ${cm(FLOOR)}`, `চাকতি ${bn(DISCS)}টি, ১৩ পাক, ${cm(DISC)}`, `উচ্চতা ${cm(HIGH)}`, "পুরোটা সাদা", "চাকতির মাঝের ছোট ফাঁক নকশার অংশ"],
  closeUps: [{ step: 4, label: "এক কর্ডে দুই চাকতি" }, { step: 5, label: "কিনারায় প্রথম জোড়া" }, { step: 6, label: "আট চাকতির বলয়" }],
  measures: measures([
    M.dia("base", "তলার ব্যাস", FLOOR, 28, "ভেতর থেকে, তলার মাঝখান দিয়ে।"), M.dia("disc", "চাকতির ব্যাস", DISC, 13, "চাকতির মাঝখান দিয়ে, জোড়ার আগে।"),
    { ...M.height(HIGH, 13), mark: `চাকতি ${cm(DISC)}, একটু হেলানো বলে উচ্চতা কম।`, where: "একটি চাকতির ঠিক মাঝখানে, বাইরে স্কেল দাঁড় করিয়ে।" },
    M.dia("top", "ওপরে এপার-ওপার", TOP, null, "এক চাকতির মাথা থেকে উল্টো চাকতির মাথা।"),
    { id: "slot", label: "এক চাকতির জায়গা", value: cm(EDGE), what: "তলার কিনারায় দুই দাগের দূরত্ব।", where: "তলার কিনারা ধরে, ফিতা গায়ে লাগিয়ে।", tool: "ফিতা", mark: "কিনারার চারপাশ ÷ ৮।", check: "আট ভাগ সমান।" },
    { id: "link", label: "দুই চাকতির মাঝের কর্ড", value: cm(Math.round(linkCm)), what: "এক চাকতি ছেড়ে অন্যটিতে ঢোকা পর্যন্ত কর্ড।", where: "দুই চাকতি পাশাপাশি ছুঁইয়ে, কর্ড বরাবর।", tool: "ফিতা", mark: "S-এর মতো বাঁক।", check: "চার জোড়াতেই এক রকম।" },
    { id: "lean", label: "চাকতি কতটা হেলানো", value: `প্রায় ${bn(LEAN)}°`, what: "খাড়া দাগ থেকে বাইরে কতটা কাত।", where: "পাশ থেকে দেখে।", tool: "স্কেল", mark: `চাকতির মাথা তলার কিনারা থেকে প্রায় ${cm((TOP - FLOOR) / 2)} বাইরে।`, check: "আটটিতে একই।" },
  ]),
  base, walls: [],
  cordOrder: ["সাদা কর্ডে তলার ২৮ পাক, একটানা।", `সাদা কর্ডে চার জোড়া চাকতি। প্রতি জোড়ার জন্য ${L} একটানা কর্ড আগে কেটে নিন।`],
  components: [
    { id: "base", name: "Base", nameBn: "গোল তলা", disc: base, preview: { k: "coil", base, from: 1, to: 28 }, dims: [`ব্যাস ${cm(FLOOR)}`, "২৮ পাক"], cords: [{ cord: "ivory", meters: row(/^তলা/).ivory }], start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [7, 14, 21, 28].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "wave", "notround"], inspect: [`তিন দিকে ${cm(FLOOR)}`, "টেবিলে সমতল, না হলে চাকতি সমান বসবে না"] },
    { id: "disc", name: "Paired discs", nameBn: "জোড়া চাকতি", count: "৮টি", disc, preview: { k: "part", product: "rosette", index: 1 }, dims: [`প্রতিটি ${cm(DISC)}`, "১৩ পাক", `এক জোড়ায় কর্ড ${L}`], cords: [{ cord: "ivory", meters: row(/গোল চাকতি/).ivory }], cordNote: `৮টি মিলে। দুই চাকতির মাঝের চারটি জোড়া-কর্ডে আরও ${metres(row(/জোড়া-কর্ড/).ivory)}।`, start: "প্রতিটির ঠিক মাঝখান থেকে, কর্ডের দুই মাথা দুই চাকতির মাঝখান।", position: "প্রতিটি পাক আগের পাকের গায়ে, সমতল।", direction: "ভালো পিঠ থেকে দেখলে দুটিই ঘড়ির কাঁটার দিকে।", checkpoints: [4, 8, 13].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "count", "twist"], inspect: ["আটটি একটির ওপর একটি রাখলে মেলে", "দুই চাকতির ভালো পিঠ একই দিকে", "মাঝের কর্ড মসৃণ"] },
  ],
  assemblyNote: "চাকতি দাঁড় করিয়ে মেশিনের ফুটের নিচে নেওয়া যায় না, তাই এই জোড়াগুলো হাতে। আগে আটটির জায়গা দাগ দিয়ে নিলে শেষে ফাঁক বা চাপাচাপি হবে না।",
  tools: [{ id: "hand", title: "মোটা হাতের সুচ ও থিম্বল", detail: "১৬টি জোড়ার জন্য" }, { id: "thread", title: "শক্ত পলিয়েস্টার সুতা, সাদা", detail: "হাতের ফোঁড়ে দুই ভাঁজ করে" }],
  palettes: onlySet(data, "পুরো সাদা", data.views[3]),
  origin: {
    photo: { src: "/originals/rosette.jpg", w: 736, h: 981 },
    seen: ["গোল সমতল তলা, কয়েল করা।", "চারপাশে দাঁড়ানো প্যাঁচানো চাকতি, একটু বাইরে হেলানো।", "পাশাপাশি চাকতির মাঝে কর্ড একটানা বাঁক নিয়ে যায়।", "পুরোটা সাদা বা ক্রিম।"],
    changed: ["ছবির কর্ড মোটা, আমাদেরটি ৪ মিমি। একই অনুপাত রাখতে চাকতি ও তলায় পাক বেশি।"],
    unknown: ["আসল মাপ।", "ছবিতে সব চাকতি পুরো দেখা যায় না, তাই মোট আটটি ধরা হয়েছে।", "চাকতি তলায় কীভাবে আটকানো।", "ভেতরে শক্ত কিছু আছে কি না।"],
  },
  steps: fresh([
    ...cordSteps("rosette", ["ivory"], "পুরো ট্রে সাদা কর্ডে।", { ivory: `প্রথমে তলা। তারপর চাকতির জন্য ${L} করে চারটি একটানা টুকরা কেটে রাখুন।` }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([joinSame("ivory", "সাদা"), {
      id: "stand", title: "ছোট চাকতি দাঁড় করিয়ে সেলাই করুন", making: "দাঁড়ানো চাকতির নমুনা", start: "ছয় সারির নমুনার লম্বা কিনারা থেকে।", action: ["আগে বানানো ৬ পাকের ছোট গোলটি ছয় সারির নমুনার কিনারার পাশে দাঁড় করান।", "নিচের ২ সেমি জায়গায় দুই কর্ড ধরে হাতে ৫টি ফোঁড় দিন, ফিরে এসে আবার ৫টি।", "হাত ছেড়ে দেখুন দাঁড়িয়ে থাকে কি না।"], needs: [{ text: hand }, { text: "৬ পাকের গোল, ছয় সারির নমুনা" }], dims: ["জোড়া ২ সেমি"], cord: "দুই শেষ কর্ড গায়ে গায়ে।", needle: "হাতের সুচ, দুই কর্ডের আধা অংশ ধরে।", direction: "বাঁ থেকে ডানে, তারপর ফিরে।", count: "যাওয়া-আসা ১০টি ফোঁড়", look: "গোলটি ঢলে পড়ে কি না।", result: "গোলটি একটু হেলে দাঁড়িয়ে থাকে।", warning: "এক পাশে জোড়া বলে একটু ঢলা স্বাভাবিক। আসল ট্রেতে পাশের চাকতিও ধরে রাখবে।", mistakes: ["weak", "leanout"], diagrams: [draw(footSeam)], topic: "joining", status: "prototype",
    }]),
    ...roundBase({ product: "rosette", part: "base", what: "ট্রের গোল তলা", base, size: 7, src: { start: 1, first: 1, grow: 2 } }),
    ...asPart({ product: "rosette", part: "base", what: "ট্রের গোল তলা" }, rimSteps("ivory", 2, "short", "তলার", "আগের পাকের")),
    ...roundBase({ product: "rosette", part: "disc", what: "প্রথম চাকতি", base: disc, frames: false, src: { start: 3, first: 3, grow: 3 } }).map(words([["তলা শেষ", "চাকতি শেষ, কর্ড কাটবেন না"]])),
    ...twin, ...assembly,
    ...finishSteps({
      source: 7, shape: [ironStep("ট্রের তলা", 7), { id: "shape", title: "আট চাকতি একই কাতে আনুন", making: "শেষ যত্ন", action: ["ট্রে টেবিলে রেখে উপর থেকে দেখুন।", "যেটি বেশি হেলানো, সেটি আলতো ভেতরে চাপুন।"], dims: [`উচ্চতা ${cm(HIGH)}`, `ওপরে ${cm(TOP)}`], hold: "আলতো চাপ, ফোঁড়ে টান দেবেন না।", count: "৮টি চাকতি", look: "ওপরের কিনারা গোল দেখায় কি না।", result: "ফুলের মতো সমান ছড়ানো।", mistakes: ["leanout", "leanin"], diagrams: [{ k: "view", product: "rosette", index: 3 }], source: 7, topic: "quality", status: "prototype" }],
      symmetry: { title: "উচ্চতা ও ওপরের মাপ মিলান", action: ["আট চাকতির মাথার উচ্চতা মাপুন।", "ওপরে চার দিকে এপার-ওপার মাপুন।"], dims: [`উচ্চতা ${cm(HIGH)}`, `ওপরে ${cm(TOP)}`], diagram: { k: "view", product: "rosette", index: 0 }, result: "উচ্চতার পার্থক্য ০.৫ সেমির কম।", mistakes: ["oneside", "leanout"] },
    }).map((s) => (s.id === "finishing-light" ? { ...s, warning: "চাকতির মাঝের ও নিচের ছোট ফাঁকে আলো ঢুকবে, সেটি নকশা। শুধু তলা ও চাকতির ভেতরে ফাঁক খুঁজুন।" } : s)),
  ]),
  extraChecks: [
    { id: "eight", title: "আটটি চাকতি সমান", detail: `প্রতিটি ${cm(DISC)}` }, { id: "joints", title: "১৬টি জোড়া শক্ত", detail: "৮টি নিচে, ৮টি পাশে" },
    { id: "stand", title: "চাকতি নিজে দাঁড়িয়ে থাকে", detail: "খালি ট্রেতে এক দিনেও ঢলে পড়ে না" }, { id: "link", title: "জোড়ার S কর্ড মসৃণ", detail: "চারটিতেই একই রকম বাঁক" },
  ],
};
