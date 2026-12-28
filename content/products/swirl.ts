import { bn, cm, metres } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import { asPart, frame, roundBase, wallSteps } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { fresh } from "../new/adapt";
import { draw } from "../new/draw";
import { joinSame, onlySet, rowOf, upTo, words } from "../new/exact";
import { holdText, roundedWall } from "../new/round";
import { hoursOf, totalOf, weightOf } from "../new/spec";
import { BELLY, bowlBase as base, bowlWall as wall, closing, disc, DISC, goingUp, hidden, HIGH, lean, MID, MOUTH, place, rimCm, ringPart, ROWS, stitched, swirl as data, tailCm, WALL } from "../new/swirl";
import type { Product, Step } from "../types";

const row = (r: RegExp) => rowOf(data, r);
const at = (n: number) => `সারি ${bn(n)}: উচ্চতা ${cm(heightAt(wall, n))}, চারপাশ ${cm(aroundAt(wall, n))}`;
const tail = `${bn(tailCm)} সেমি`;
const j = { stage: "assembly" as const, making: "সামনের চাকতি", topic: "joining" as const, status: "prototype" as const, source: 7 };
const e = { ...j, part: "rim", making: "মুখের শেষ সারি", topic: "edges" as const, source: 8 };
const hand = "হাতের মোটা সুচ, সাদা সুতা, থিম্বল";
const assembly: Step[] = [
  { ...j, id: "attach-mark", title: "সামনে চাকতির জায়গা দাগ দিন", start: "পেছনের দাগের ঠিক উল্টো দিক থেকে।", action: ["মুখের চারপাশ অর্ধেক করে সামনের মাঝখান বের করুন, পিন দিন।", `টেবিল থেকে ${cm(MID)} উঁচুতে একটি বিন্দু দিন।`, `বিন্দুর চারপাশে ${cm(DISC)} ব্যাসের গোল কাগজ রেখে দাগ টানুন।`], needs: [{ text: "ফিতা, স্কেল, পিন, গোল কাগজ" }], dims: [`চাকতির মাঝ ${cm(MID)} উঁচুতে`, `পেছনের দাগ থেকে দুই দিকেই ${cm(aroundAt(wall, ROWS) / 2)}`], look: "রঙ জোড়ার দাগ ঠিক উল্টো দিকে, পেছনে আছে কি না।", result: "সামনের মাঝখানে গোল দাগ, মাস্টার্ড সারিগুলো দাগের দুই পাশে সমান।", mistakes: ["count", "oneside"], diagrams: [draw(place)] },
  { ...j, id: "attach-pin", title: "চাকতি বসিয়ে কর্ডের দিক মিলান", start: "চাকতির যে জায়গা থেকে লম্বা কর্ড বেরিয়েছে।", action: ["চাকতির ভালো পিঠ সামনে রাখুন।", "চাকতি ঘোরান, যেন লম্বা কর্ড বাঁ পাশ থেকে ওপরে ওঠে।", "চারটি পিন দিন, তারপর রঙিন সুতায় বড় ফোঁড়ে আটকান।"], needs: [{ text: "৪টি পিন, রঙিন সুতা, হাতের সুচ" }], cord: `লম্বা কর্ড ${tail}, বাঁ পাশ দিয়ে ওপরে, মুখ পর্যন্ত।`, direction: "কর্ড ওপরে উঠে ডান দিকে ঘুরবে।", count: "৪টি পিন", look: "সামনে থেকে দেখলে ছবির মতো কি না।", result: "চাকতি নড়ে না, কর্ড মুখ পর্যন্ত মসৃণ বাঁক নেয়।", warning: "কর্ড ডান পাশ থেকে উঠলে চাকতি উল্টো পিঠে আছে। উল্টে দিন।", mistakes: ["oneside", "twist"], diagrams: [draw(goingUp)] },
  { ...j, id: "attach-disc", title: "চাকতির চারপাশ লুকানো ফোঁড়ে সেলাই করুন", start: "চাকতির নিচের মাঝখান থেকে।", action: ["সুচ বাটির ভেতর থেকে বাইরে আনুন, চাকতির শেষ কর্ডের নিচ দিয়ে ধরুন, আবার ভেতরে নিন।", "প্রতি ১ সেমিতে একটি ফোঁড় দিন, পুরো গোল ঘুরে আসুন।", "শেষে ভেতরে দুইবার গিঁট দিন। রঙিন সুতা খুলুন।"], needs: [{ text: hand }], dims: ["প্রতি ১ সেমিতে একটি ফোঁড়", `মোট প্রায় ${cm(Math.PI * (DISC - 0.8))}`], cord: "চাকতি দেয়ালের গায়ে, দেয়ালের সাথে একটু বেঁকে বসবে।", needle: "দেয়ালের দুই সারির খাঁজ দিয়ে, চাকতির শেষ কর্ডের নিচের আধা অংশে।", direction: "সামনে থেকে দেখলে ঘড়ির কাঁটার দিকে।", hold: "বাঁ হাত বাটির ভেতরে, ডান হাতে সুচ।", count: "প্রায় ২৩টি ফোঁড়", look: "সামনে থেকে সুতা দেখা যায় কি না।", result: "চাকতির ধার চারদিকে দেয়ালে লেগে আছে।", mistakes: ["miss", "weak"], diagrams: [draw(stitched), frame("swirl", 7)] },
  { ...e, id: "attach-lift", title: "কর্ড বাঁক দিয়ে মুখ পর্যন্ত তুলুন", start: "চাকতির বাঁ পাশে, যেখানে কর্ড চাকতি ছাড়ে।", action: ["কর্ড দেয়ালের গায়ে মসৃণ বাঁকে তুলুন, ভাঁজ করবেন না।", "মুখের শেষ সারির ওপরে এসে কর্ড ডান দিকে শুইয়ে দিন।", "ওঠার পথে প্রতি ১ সেমিতে ভেতর থেকে একটি ফোঁড় দিন।"], needs: [{ cord: "ivory", text: `চাকতির লম্বা কর্ড, ${tail}` }, { text: hand }], dims: ["ওঠার বাঁক প্রায় ৯ সেমি"], cord: "প্রথমে দেয়ালের বাইরের গায়ে, তারপর মুখের সারির ওপরে।", needle: "দেয়ালের খাঁজ দিয়ে, কর্ডের নিচের আধা অংশে।", direction: "ওপরে, তারপর ডানে।", hold: "আগে পিনে পুরো বাঁক বসিয়ে দেখুন, তারপর সেলাই।", count: "প্রায় ৯টি ফোঁড়", look: "বাঁক গোল কি না, কর্ড ঘুরে পাক খেয়েছে কি না।", result: "চাকতি থেকে মুখ পর্যন্ত একটানা রেখা, ছবির মতো।", mistakes: ["twist", "ends"], diagrams: [draw(goingUp)] },
  { ...e, id: "attach-round", title: "কর্ড পুরো মুখ ঘুরিয়ে সেলাই করুন", start: "সামনে, যেখানে কর্ড মুখে উঠেছে।", action: ["কর্ড মুখের শেষ সারির ঠিক ওপরে রাখুন, পিন দিয়ে পুরো পাক বসান।", "ভেতরের পিঠ থেকে প্রতি ১ সেমিতে একটি তেরছা ফোঁড় দিন, দুই কর্ড ধরে।", "ডান পাশ, পেছন, বাঁ পাশ হয়ে আবার সামনে আসুন।"], needs: [{ cord: "ivory", text: `একই সাদা কর্ড, মুখে ${upTo(rimCm / 100)}` }, { text: `${hand}, ১০টি পিন` }], dims: [`মুখের চারপাশ প্রায় ${cm(rimCm)}`, "প্রতি ১ সেমিতে একটি ফোঁড়"], cord: "মুখের সারির ওপরে, গায়ে গায়ে, টান ছাড়া।", needle: "ভেতরের দিক থেকে, মুখের কর্ড ও নতুন কর্ডের নিচের আধা অংশ ধরে।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার উল্টো দিকে। তাই মেশিনে নয়, হাতে।", hold: "বাটি কোলে রেখে, মুখ নিজের দিকে।", count: `প্রায় ${bn(Math.round(rimCm))}টি ফোঁড়`, look: "বাইরে থেকে ফোঁড় দেখা যায় কি না, কর্ড ভেতরে গড়িয়ে গেছে কি না।", result: "মুখে একটি মসৃণ শেষ কর্ড।", warning: "মেশিনে এই সারি সেলাই করতে গেলে কর্ড উল্টো দিকে ঠেলে যাবে।", mistakes: ["miss", "gap", "twist"], diagrams: [draw(hidden), draw(ringPart)] },
  { ...e, id: "attach-hide", title: "শেষ মাথা বাঁকের পেছনে লুকান", start: "সামনের বাঁকের বাঁ পাশ থেকে।", action: ["কর্ড ৩ সেমি তেরছা কাটুন।", "মাথাটি ওঠার বাঁকের পেছনে, মুখের সারির ওপর গুঁজে দিন।", "তিনটি শক্ত ফোঁড় দিন, ভেতরে গিঁট দিন।"], needs: [{ text: "কাঁচি, হাতের সুচ" }], dims: ["তেরছা কাটা ৩ সেমি"], cord: "শেষ মাথা বাঁকের আড়ালে।", needle: "ভেতর থেকে, দুই কর্ড ধরে।", direction: "একই দিকে।", count: "৩টি শক্ত ফোঁড়", look: "সামনে থেকে কাটা মাথা দেখা যায় কি না।", result: `কিনারা শেষ, মোট উচ্চতা ${cm(HIGH)}।`, mistakes: ["rimstep", "weak"], diagrams: [draw(closing), frame("swirl", 8)] },
];

export const swirl: Product = {
  id: "swirl", name: "Swirl Button Bowl", kind: "গোল বাটি ঝুড়ি", groups: ["storage", "decor"], levels: ["advanced"], difficulty: "কঠিন", exact: true,
  short: "সাদা গোল বাটি, চারটি সরু মাস্টার্ড রেখা, সামনে বড় প্যাঁচানো চাকতি।",
  size: `${cm(BELLY.width)} চওড়া, ${cm(HIGH)} উঁচু`, hours: hoursOf(data.cordTable, [3, 5]), weight: weightOf(data.cordTable), cordM: totalOf(data.cordTable), threadM: data.threadM,
  hero: { src: "/originals/swirl.jpg", w: 941, h: 1672 },
  feasible: "সম্ভব মনে হয়। দুটি পরীক্ষা জরুরি: গোল পেটের দেয়াল, আর চাকতি থেকে মুখ ঘোরা শেষ কর্ড হাতে বসানো।",
  explain: ["ছোট গোল তলা থেকে দেয়াল বাইরে ছড়ায়, তারপর মুখের কাছে একটু ভেতরে আসে।", "মাঝে চারটি এক সারির মাস্টার্ড রেখা। প্রতি দুই রেখার মাঝে দুই সারি সাদা।", "সামনের চাকতির কর্ড কাটা হয় না। সেটিই ওপরে উঠে মুখের শেষ সারি হয়।"],
  features: ["তলা ১৬ পাক, ব্যাস ১২.৮ সেমি", `দেয়াল ${bn(ROWS)} সারি, সবচেয়ে চওড়া ${cm(BELLY.width)}`, `মুখ ${cm(MOUTH)}`, "মাস্টার্ড রেখা সারি ১০, ১৩, ১৬ ও ১৯", `চাকতি ১০ পাক, ${cm(DISC)}`],
  closeUps: [{ step: 4, label: "প্রথম মাস্টার্ড রেখা" }, { step: 6, label: "চাকতি ও লম্বা কর্ড" }, { step: 7, label: "সামনে বসানো চাকতি" }],
  measures: measures([
    M.dia("base", "তলার ব্যাস", 12.8, 16, "উল্টো করে তলার মাঝখান দিয়ে।"),
    { ...M.height(HIGH, ROWS), mark: `দেয়াল বাঁকা, তাই টেবিল দেখে মিলান। ${bn(ROWS)} সারিতে ${cm(WALL)}, তার ওপর শেষ কর্ড ০.৪ সেমি।` },
    { ...M.dia("belly", "সবচেয়ে চওড়া জায়গা", BELLY.width, null, `টেবিল থেকে প্রায় ${cm(BELLY.height)} ওপরে।`), mark: `প্রায় ${bn(BELLY.n)} নম্বর সারিতে।` },
    M.dia("top", "মুখের ব্যাস", MOUTH, null, "মুখের এক কিনারা থেকে উল্টো কিনারা।"), M.around(aroundAt(wall, ROWS)),
    M.dia("disc", "চাকতির ব্যাস", DISC, 10, "চাকতির মাঝখান দিয়ে।"),
    { id: "place", label: "চাকতির মাঝখানের উচ্চতা", value: cm(MID), what: "টেবিল থেকে চাকতির ঠিক মাঝখান পর্যন্ত।", where: "সামনের মাঝখানে, স্কেল দাঁড় করিয়ে।", tool: "স্কেল", mark: "দাগ দিয়ে তারপর পিন।", check: "মাঝখান পেছনের দাগের ঠিক উল্টো দিকে।" },
    { id: "lines", label: "মাস্টার্ড রেখার উচ্চতা", value: [10, 13, 16, 19].map((n) => cm(heightAt(wall, n)).replace(" সেমি", "")).join(", ") + " সেমি", what: "টেবিল থেকে প্রতিটি রেখার ওপরের ধার।", where: "পাশের দেয়ালে।", tool: "স্কেল", mark: "সারি ১০, ১৩, ১৬ ও ১৯।", check: "রেখা চারদিকে সমান উঁচু।" },
    { id: "tail", label: "চাকতির লম্বা কর্ড", value: tail, what: "চাকতি শেষে না কাটা কর্ড।", where: "চাকতির কিনারা থেকে মাথা পর্যন্ত, ঢিলা রেখে।", tool: "ফিতা", mark: "কম হলে মুখ পুরো ঘুরবে না।", check: "কাটার আগে মুখে ঘুরিয়ে মিলিয়ে দেখুন।" },
  ]),
  base, walls: [{ label: "দেয়াল", spec: wall }],
  cordOrder: ["সাদা কর্ডে তলার ১৬ পাক ও দেয়ালের সারি ৯ পর্যন্ত, একটানা।", "সারি ১০, ১৩, ১৬ ও ১৯ মাস্টার্ড, একটি করে সারি। মাঝে মাঝে দুই সারি সাদা।", `সারি ২০ থেকে ${bn(ROWS)} সাদা।`, `আলাদা সাদা কর্ডে চাকতির ১০ পাক, শেষে ${tail} না কেটে রাখা।`],
  components: [
    { id: "base", name: "Base", nameBn: "গোল তলা", preview: { k: "coil", base, from: 1, to: 16 }, dims: ["ব্যাস ১২.৮ সেমি", "১৬ পাক"], cords: [{ cord: "ivory", meters: row(/^তলা/).ivory }], start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [5, 10, 16].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "notround"], inspect: ["তিন দিকে ব্যাস ১২.৮ সেমির কাছে", "টেবিলে সমতল"] },
    { id: "wall", name: "Rounded wall", nameBn: "গোল পেটের দেয়াল", preview: { k: "part", product: "swirl", index: 1 }, dims: [`উচ্চতা ${cm(WALL)}`, `${bn(ROWS)} সারি`, `সবচেয়ে চওড়া ${cm(BELLY.width)}, মুখ ${cm(MOUTH)}`], cords: [{ cord: "ivory", meters: row(/দেয়াল/).ivory }, { cord: "mustard", meters: row(/দেয়াল/).mustard }], start: "তলার শেষ পাকের পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: "প্রথমে অনেকটা বাইরে, পরে খাড়া, শেষে একটু ভেতরে।", direction: "তলার মতোই একই দিকে।", checkpoints: [5, 9, 19, 26, ROWS].map(at), mistakes: ["fold", "leanout", "leanin", "oneside", "bulky"], inspect: ["চারপাশ টেবিলের সাথে মেলে, পার্থক্য ২ সেমির কম", "রঙের জোড়া সব পেছনে", "বাটি টলে না"] },
    { id: "disc", name: "Front swirl", nameBn: "সামনের গোল চাকতি", preview: { k: "part", product: "swirl", index: 2 }, disc, dims: [`ব্যাস ${cm(DISC)}`, "১০ পাক", `শেষে ${tail} কর্ড না কাটা`], cords: [{ cord: "ivory", meters: row(/চাকতি$/).ivory }], start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, সমতল।", direction: "সামনে থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [4, 7, 10].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "notround"], inspect: ["মাঝে ফুটো নেই", "ভালো পিঠ বেছে সামনে রাখা", "লম্বা কর্ড কাটা হয়নি"] },
    { id: "rim", name: "Last rim cord", nameBn: "মুখের শেষ সারি", preview: { k: "part", product: "swirl", index: 3 }, dims: [`চাকতি থেকে মুখ ও পুরো এক পাক, ${tail}`, "এক কর্ড উঁচু, ০.৪ সেমি"], cords: [{ cord: "ivory", meters: row(/শেষ সারি/).ivory }], cordNote: "এটি আলাদা কর্ড নয়, চাকতিরই বাকি অংশ। ধাপগুলো জোড়া দেওয়ার পর্বে।", start: "চাকতির বাঁ পাশ থেকে।", position: "দেয়ালের গায়ে উঠে মুখের সারির ওপরে।", direction: "সামনে থেকে ডানে, পুরো মুখ ঘুরে আবার সামনে।", checkpoints: ["ওঠার বাঁক প্রায় ৯ সেমি", `মুখে এক পাক প্রায় ${cm(rimCm)}`], mistakes: ["twist", "miss", "rimstep"], inspect: ["বাইরে থেকে ফোঁড় দেখা যায় না", "শেষ মাথা বাঁকের পেছনে লুকানো"] },
  ],
  assemblyNote: "চাকতি আর শেষ কর্ড একই কর্ড। এই কর্ড মেশিনের সেলাইয়ের উল্টো দিকে ঘোরে, তাই এই অংশ হাতে লুকানো ফোঁড়ে হয়। বাকি সব জোড়া জিগজ্যাগে।",
  tools: [{ id: "hand", title: "মোটা হাতের সুচ ও থিম্বল", detail: "চাকতি ও মুখের শেষ কর্ডের জন্য" }, { id: "paper", title: "৮ সেমি গোল কাগজ", detail: "চাকতির জায়গা দাগ দিতে" }],
  palettes: onlySet(data, "সাদা, মাস্টার্ড রেখা", data.views[0]),
  origin: {
    photo: { src: "/originals/swirl.jpg", w: 941, h: 1672 },
    seen: ["গোল পেটের সাদা বাটি, মুখ একটু ভেতরে।", "সরু মাস্টার্ড রেখা চারটি, মাঝে সাদা সারি।", "সামনে বড় প্যাঁচানো চাকতি, তার কর্ড বাঁ পাশ দিয়ে উঠে মুখের কিনারা হয়েছে।"],
    changed: ["রঙ, আকার ও চাকতির জায়গা ছবির মতোই।", "আমাদের ৪ মিমি কর্ড ছবির কর্ডের চেয়ে সরু হতে পারে, তাই সারি বেশি দেখাতে পারে।"],
    unknown: ["আসল মাপ।", "ভেতর ও তলা কেমন।", "শেষ কর্ডের মাথা কোথায় লুকানো।", "চাকতি মেশিনে না হাতে বসানো।"],
  },
  steps: fresh([
    ...cordSteps("swirl", ["ivory", "mustard"], "প্রায় পুরো বাটি সাদা, মাস্টার্ড শুধু চার সারি।", { ivory: `তলা ও দেয়াল। চাকতির জন্য আলাদা একটানা প্রায় ${metres(row(/চাকতি$/).ivory + tailCm / 100 + 0.2)} রেখে দিন।`, mustard: "চারটি সরু রেখা, প্রতিটি এক সারি।" }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([joinSame("ivory", "সাদা"), {
      id: "hidden", title: "হাতে লুকানো ফোঁড় শিখুন", making: "হাতের ফোঁড়ের নমুনা", start: "ছয় সারির নমুনার এক মাথা থেকে।", action: ["ছয় সারির নমুনার কিনারায় একটি আলাদা কর্ড রাখুন।", "পেছনের পিঠ থেকে প্রতি ১ সেমিতে দুই কর্ডের আধা অংশ ধরে ফোঁড় দিন।", "সামনের পিঠ দেখুন, সুতা যেন না দেখা যায়।"], needs: [{ text: hand }, { text: "ছয় সারির নমুনা, ২০ সেমি কর্ড" }], dims: ["প্রতি ১ সেমিতে একটি ফোঁড়"], cord: "নতুন কর্ড কিনারার গায়ে।", needle: "হাতের সুচ, পেছনের পিঠ থেকে।", direction: "এক মাথা থেকে অন্য মাথা।", count: "প্রায় ২০টি ফোঁড়", look: "কর্ড টানলে ফাঁক হয় কি না।", result: "সামনে সুতা দেখা যায় না, কর্ড নড়ে না।", mistakes: ["miss", "weak"], diagrams: [draw(hidden)], topic: "joining", status: "prototype",
    }]),
    ...roundBase({ product: "swirl", part: "base", what: "বাটির গোল তলা", base, size: 7, src: { start: 1, first: 1, grow: 2 } }),
    ...roundedWall(wallSteps({
      product: "swirl", part: "wall", what: "গোল পেটের দেয়াল", wall, shape: "round", angle: 30, angleText: holdText(lean(2)), src: { rise: 3, colour: 4, grow: 5, rim: 5 },
      growAngle: (a, b) => (a === b ? holdText(lean(a)) : `ধীরে ধীরে ${holdText(lean(a)).replace(/ \(.*/, "")} থেকে ${holdText(lean(b))}`),
      stops: { 9: `এই অংশ দেখতে প্রায় চ্যাপ্টা থালার মতো। সারি ৯ শেষে চারপাশ ${cm(aroundAt(wall, 9))}-এর কম হলে তলা আরও শুইয়ে ধরুন।`, 30: `মুখ ${cm(MOUTH)}-এর কাছে শেষ হবে। প্রতি ৪ সারিতে চারপাশ মাপুন।` },
    }), wall, lean),
    ...roundBase({ product: "swirl", part: "disc", what: "সামনের গোল চাকতি", base: disc, frames: false, src: { start: 6, first: 6, grow: 6 } }).map(words([["তলা শেষ", "চাকতি শেষ, কর্ড কাটবেন না"]])),
    ...asPart({ product: "swirl", part: "disc", what: "সামনের গোল চাকতি" }, [{ id: "tail", title: `চাকতির শেষে ${tail} কর্ড রেখে কাটুন`, start: "চাকতির শেষ সেলাই থেকে।", action: ["শেষ সেলাইয়ে ১ সেমি তিনবার দিয়ে আটকান।", `সেখান থেকে ${tail} ঢিলা মেপে তবেই কাটুন।`, "মাথায় টেপ পেঁচান।"], needs: [{ text: "ফিতা, কাঁচি, টেপ" }], dims: [`লম্বা কর্ড ${tail}`], cord: "চাকতির গায়ে লেগে আছে, আলগা ঝুলছে।", count: "১টি", look: "বাটির মুখে একবার ঘুরিয়ে দেখুন কর্ড পৌঁছায় কি না।", result: "একটি চাকতি, সাথে লম্বা কর্ড।", warning: "এই কর্ড কেটে ফেললে মুখের কিনারা একটানা হবে না।", mistakes: ["count"], diagrams: [{ k: "part", product: "swirl", index: 2 }, frame("swirl", 6)], source: 6, topic: "round", status: "prototype" }]),
    ...assembly,
    ...finishSteps({
      source: 8, shape: [ironStep("বাটির তলা", 8), { id: "shape", title: "পেট ও মুখ হাতে গোল করুন", making: "শেষ যত্ন", action: ["দুই হাত ভেতরে দিয়ে পেট বাইরে আলতো চাপুন, বাটি ঘোরান।", "চাকতির জায়গা চ্যাপ্টা হলে ভেতর থেকে ঠেলে দিন।"], dims: [`পেট ${cm(BELLY.width)}`, `মুখ ${cm(MOUTH)}`], hold: "আলতো চাপ।", look: "উপর থেকে মুখ গোল কি না।", result: "পেট গোল, মুখ গোল, বাটি সোজা বসে।", mistakes: ["notround"], diagrams: [{ k: "view", product: "swirl", index: 3 }], source: 8, topic: "quality", status: "prototype" }],
      symmetry: { title: "রেখা, চাকতি ও মুখ মিলান", action: ["চার জায়গায় মাস্টার্ড রেখার উচ্চতা মাপুন।", "চাকতির মাঝখানের উচ্চতা মাপুন।", "মুখ তিন দিকে মাপুন।"], dims: [`চাকতির মাঝ ${cm(MID)}`, `মুখ ${cm(MOUTH)}`, `মোট ${cm(HIGH)}`], diagram: { k: "view", product: "swirl", index: 0 }, result: "সামনে থেকে দেখলে মূল ছবির মতো।", mistakes: ["oneside", "notround"] },
    }),
  ]),
  extraChecks: [
    { id: "disc", title: "চাকতি সামনের ঠিক মাঝখানে", detail: `মাঝখান ${cm(MID)} উঁচুতে, জোড়ার দাগের উল্টো দিকে` }, { id: "flow", title: "চাকতি থেকে মুখ একটানা কর্ড", detail: "কোথাও কাটা বা ফাঁক নেই" },
    { id: "lines", title: "চারটি মাস্টার্ড রেখা সমান", detail: "মাঝে দুই সারি করে সাদা" }, { id: "hand", title: "হাতের ফোঁড় বাইরে দেখা যায় না", detail: "ভেতরে আলগা গিঁট নেই" },
  ],
};
