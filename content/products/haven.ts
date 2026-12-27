import { bn, cm } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import { ovalBase, scene, sym, wallSteps } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { basketPalettes, fresh } from "../new/adapt";
import { haven as data, havenBase as base, havenWall as wall } from "../new/haven";
import { hoursOf, topSize, totalOf, weightOf } from "../new/spec";
import type { Product } from "../types";
import { ovalPractice } from "./oval-bags";

const t = topSize(base, wall);
const row = (part: RegExp) => data.cordTable.find((r) => part.test(r.part))!;
const at = (n: number) => `সারি ${bn(n)}: উচ্চতা ${cm(heightAt(wall, n))}, চারপাশ ${cm(aroundAt(wall, n))}`;

export const haven: Product = {
  id: "haven", name: "Haven Oval Basket", kind: "নিচু ওভাল ঝুড়ি", groups: ["storage", "decor"], levels: ["beginner"], difficulty: "সহজ",
  short: "নিচু, লম্বাটে ঝুড়ি। সাদা কর্ডের শান্ত গা, মুখে সরু মাস্টার্ড কিনারা।",
  size: `${bn(t.length.toFixed(1))} × ${bn(t.width.toFixed(1))} × ${cm(t.height)}`,
  hours: hoursOf(data.cordTable), weight: weightOf(data.cordTable), cordM: totalOf(data.cordTable), threadM: data.threadM,
  hero: { src: "/new/haven.jpg", w: 1100, h: 900 },
  feasible: "সম্ভব মনে হয়। ওভাল তলা ও নিচু দেয়াল শেখার জন্য ভালো প্রথম কাজ। এখনো বানিয়ে দেখা হয়নি।",
  explain: [
    "লম্বাটে ওভাল তলা, আর চারপাশে নিচু দেয়াল। দেয়াল একটু বাইরের দিকে হেলানো।",
    "পুরো ঝুড়ি একটানা কর্ডে হয়। শুধু মুখের শেষ ৩ সারিতে সাদা বদলে মাস্টার্ড।",
    "তোয়ালে, চাবি, রিমোট বা ছোট জিনিস রাখার জন্য।",
  ],
  features: ["ওভাল তলা ২০ পাক, ২৮ × ১৬ সেমি", `দেয়াল ২০ সারি, উচ্চতা ${cm(t.height)}`, "মাত্র একবার রঙ বদল, পেছনের মাঝখানে", "হাতল নেই, আলাদা জোড়া নেই, চামড়া বা ধাতু নেই"],
  closeUps: [{ step: 3, label: "ওভাল তলার পাক" }, { step: 5, label: "পেছনে রঙ বদলের জায়গা" }, { step: 7, label: "মুখের মাস্টার্ড কিনারা" }],
  measures: measures([
    M.baseL(28, 20, 12), M.baseW(16, 20),
    { ...M.height(t.height, 20, "দেয়ালের উচ্চতা"), mark: `দেয়াল হেলানো বলে প্রতি ১০ সারিতে প্রায় ${cm(heightAt(wall, 10))} বাড়ে, পুরো ৪ নয়। মোট ২০ সারি।` },
    M.around(aroundAt(wall, 20)),
    { ...M.topW(t.length, "মুখের লম্বা", "তলার লম্বা থেকে দুই পাশে প্রায় ২ সেমি করে বেশি।") },
    { ...M.topW(t.width, "মুখের চওড়া", "তলার চওড়া থেকে সামনে ও পেছনে প্রায় ২ সেমি করে বেশি।"), id: "topD", what: "মুখের সামনে থেকে পেছন পর্যন্ত।", where: "মুখের ঠিক মাঝখানে, আড়াআড়ি।" },
  ]),
  base, walls: [{ label: "দেয়াল", spec: wall }],
  cordOrder: ["তলার ২০ পাক সাদা, মাঝখান থেকে একটানা।", "একই সাদা কর্ডে দেয়ালের সারি ২ থেকে ১৭। মাঝে কাটবেন না।", "সারি ১৮ থেকে ২০ মাস্টার্ড।"],
  components: [
    {
      id: "base", name: "Base", nameBn: "ওভাল তলা", preview: { k: "coil", base, from: 1, to: 20 },
      dims: ["২৮ × ১৬ সেমি", "২০ পাক", "প্রথম সোজা অংশ ১২ সেমি"], cords: [{ cord: "ivory", meters: row(/^তলা/).ivory }],
      start: "মাঝখানের ১২ সেমি সোজা কর্ড থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।",
      checkpoints: ["৫ পাক: ১৬ × ৪ সেমি", "১০ পাক: ২০ × ৮ সেমি", "১৫ পাক: ২৪ × ১২ সেমি", "২০ পাক: ২৮ × ১৬ সেমি"],
      mistakes: ["ends", "bowl", "wave", "gap"], inspect: ["লম্বা ২৮, চওড়া ১৬ সেমি", "দুই মাথার বাঁক ৮ সেমি করে", "টেবিলে চার দিক লেগে থাকে"],
    },
    {
      id: "wall", name: "Wall", nameBn: "হেলানো দেয়াল", preview: { k: "part", product: "haven", index: 1 },
      dims: [`উচ্চতা ${cm(t.height)}`, "২০ সারি, এর মধ্যে নতুন ১৯", `উপরের চারপাশ ${cm(aroundAt(wall, 20))}`],
      cords: [{ cord: "ivory", meters: row(/দেয়াল/).ivory }, { cord: "mustard", meters: row(/দেয়াল/).mustard }],
      start: "তলার শেষ পাকের পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: "নতুন সারি আগের সারির ওপরে, একটু বাইরে হেলে।", direction: "তলার মতোই একই দিকে।",
      checkpoints: [at(5), at(10), at(15), `${at(17)}, এখানে রঙ বদল`, at(20)],
      mistakes: ["fold", "leanin", "leanout", "oneside", "bulky", "rimstep"], inspect: [`উচ্চতা চার জায়গায় ${cm(t.height)}-এর কাছে`, "হেলানো চারদিকে একই", "রঙের জোড়া পেছনের মাঝখানে, উঁচু নয়"],
    },
  ],
  assemblyNote: "এই ঝুড়িতে আলাদা করে জোড়া দেওয়ার কোনো অংশ নেই। তলা ও দেয়াল একই কর্ডে একটানা হয়। তলা থেকে দেয়াল ওঠার জায়গাটিই আসল সংযোগ, এখানে সেটি আরেকবার যাচাই করুন।",
  palettes: basketPalettes(base, wall, [
    { name: "সাদা, মুখে মাস্টার্ড", note: "উষ্ণ ও শান্ত। গাইডের মূল সাজ।", base: ["ivory"], wall: ["ivory", "mustard"] },
    { name: "সাদা, মুখে নীল", note: "হালকা ও ঠান্ডা। বাথরুমের তাকে মানায়।", base: ["ivory"], wall: ["ivory", "sky"] },
    { name: "নীল, মুখে সাদা", note: "রঙ বেশি, তবু সাধারণ।", base: ["sky"], wall: ["sky", "ivory"] },
  ]),
  origin: {
    photo: { src: "/new/ref/haven.webp", w: 680, h: 540 },
    seen: ["দুটি নিচু ওভাল ঝুড়ি, একরঙা।", "কর্ড পাশাপাশি পেঁচানো, দেয়াল একটু বাইরে হেলানো।", "এক পাশে ছোট চামড়ার লেবেল।"],
    changed: ["চামড়ার লেবেল বাদ।", "একরঙা কর্ডের বদলে সাদা, আর মুখে ৩ সারি মাস্টার্ড।"],
    unknown: ["আসল মাপ ও কর্ডের পুরুত্ব।", "ঝুড়ি দুটি একই মাপের কি না।", "তলার নিচের দিক।"],
  },
  steps: fresh([
    ...cordSteps("haven", ["ivory", "mustard"], "প্রায় পুরো ঝুড়িই সাদা কর্ডে হবে, তাই লম্বা একটানা সাদা কর্ড আগে নিন।", { ivory: "তলা ও দেয়ালের সারি ১৭ পর্যন্ত। একটানা, মাঝে কাটবেন না।", mustard: "শুধু মুখের শেষ ৩ সারি।" }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([ovalPractice("Haven-এর তলা এভাবেই হবে, শুধু বড়।")]),
    ...ovalBase({ product: "haven", part: "base", what: "ঝুড়ির ওভাল তলা", base, src: { start: 1, first: 2, grow: 3 } }),
    ...wallSteps({
      product: "haven", part: "wall", what: "ঝুড়ির দেয়াল", wall, shape: "oval", angle: 76, angleText: "প্রায় ৭৫° (একটু হেলানো)", src: { rise: 4, colour: 5, grow: 6, rim: 7 },
      stops: { 7: `এখানে চারপাশের মাপ খুব জরুরি। ${cm(aroundAt(wall, 7))}-এর বেশি হলে তলা আরও খাড়া ধরুন, কম হলে একটু শুইয়ে ধরুন।` },
    }),
    {
      id: "attach-joinline", stage: "assembly", title: "তলা ও দেয়ালের সংযোগ ঘুরে দেখুন", start: "পেছনের মাঝখানের দাগ থেকে।",
      action: ["ঝুড়ি উল্টে রাখুন।", "তলা ও দেয়ালের মিলনের দাগটি আঙুল দিয়ে পুরো এক পাক ঘুরে দেখুন।", "ফাঁক পেলে পিন দিয়ে চিহ্ন দিন। শেষ যত্নের পর্বে ঠিক করবেন।"],
      making: "তলা ও দেয়ালের সংযোগ", needs: [{ text: "পিন" }], direction: "পেছন থেকে শুরু করে এক পাক ঘুরে আবার পেছনে।",
      look: "প্রথম ১০ সেমি, যেখানে কর্ড ওপরে উঠেছে, আর দুই মাথার বাঁক।", result: "পুরো ঘুরে একই রকম বাঁক, ফাঁক বা ভাঁজ নেই।", mistakes: ["fold", "gap"], diagrams: [sym("rise"), { k: "frame", product: "haven", step: 4 }], source: 4, topic: "walls", status: "reference",
    },
    ...finishSteps({
      source: 8,
      shape: [
        ironStep("ঝুড়ির তলা", 8),
        {
          id: "shape", title: "দুই মাথার বাঁক হাতে গোল করুন", making: "শেষ যত্ন",
          action: ["ভেতরে হাত দিয়ে এক মাথার বাঁক বাইরের দিকে আলতো চাপুন।", "অন্য মাথায় একই চাপ দিন।", "উপর থেকে দেখুন, দুই মাথা একই রকম গোল কি না।"],
          dims: [`মুখের লম্বা ${cm(t.length)}`, `মুখের চওড়া ${cm(t.width)}`], hold: "এক হাত ভেতরে, এক হাত বাইরে।", look: "এক মাথা বেশি সরু কি না।", result: "উপর থেকে দেখলে সমান ওভাল।",
          mistakes: ["ends", "oneside"], diagrams: [{ k: "view", product: "haven", index: 3 }, scene("pressMouth", { w: Math.round(t.length), d: Math.round(t.width) })], source: 8, topic: "quality", status: "prototype",
        },
      ],
      symmetry: { title: "মুখের লম্বা, চওড়া ও উচ্চতা মিলান", action: ["ঝুড়ি টেবিলে রাখুন, চার দিকে আঙুলে চাপ দিয়ে দেখুন টলে কি না।", "মুখের লম্বা ও চওড়া মাপুন।", "সামনে, পেছনে ও দুই পাশে উচ্চতা মাপুন।"], dims: [`মুখ ${cm(t.length)} × ${cm(t.width)}`, `উচ্চতা ${cm(t.height)}`], diagram: { k: "view", product: "haven", index: 0 }, result: "ঝুড়ি টলে না, চার দিকের উচ্চতা প্রায় সমান।", mistakes: ["oneside", "bowl"] },
    }),
  ]),
  extraChecks: [
    { id: "lean", title: "দেয়াল চারদিকে সমান হেলানো", detail: `মুখ ${cm(t.length)} × ${cm(t.width)}-এর কাছে` },
    { id: "join", title: "রঙের জোড়া পেছনে", detail: "সামনে থেকে দেখা যায় না, আঙুলে উঁচু লাগে না" },
  ],
};
