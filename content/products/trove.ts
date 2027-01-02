import { bn, cm } from "@/lib/bn";
import { aroundAt } from "@/lib/geometry";
import { scene } from "../builders";
import { cordSteps, finishSteps, M, machineSteps, measures, techniqueSteps } from "../common";
import { assemblySteps, because, coil, coilCard, cottonSteps, earlyCheck, facts, frame, gauge, handCard, handles, photo, plan, S, wallCard, wallSteps } from "../new/cot-guide";
import { words } from "../new/exact";
import { topSize } from "../new/spec";
import { HAND, ROWS, trove as data, troveBase as base, troveArt, troveWall as wall } from "../new/trove";
import type { Product } from "../types";
import { ovalPractice } from "./oval-bags";

const t = topSize(base, wall), around = aroundAt(wall, ROWS);
const h = handles("trove", HAND, { make: 6, join: 7, place: "দুই গোল মাথায়", mark: "ঝুড়ির দুই গোল মাথার ঠিক মাঝখানে দাগ দিন।", test: "ঝুড়িতে ১ কেজি রেখে দুই হাতল ধরে তুলুন।", what: "পাশের ছোট হাতল" });
export const trove: Product = {
  ...facts("trove", data, [1, 2], troveArt), name: "Trove Roll Basket", kind: "টয়লেট রোলের ঝুড়ি", groups: ["storage", "decor"], levels: ["beginner"], difficulty: "সহজ", short: "সরু ওভাল ঝুড়ি, এক সারিতে তিনটি টয়লেট রোল রাখে। দুই মাথায় ছোট বাদামি হাতল।", size: `${cm(t.length)} × ${cm(t.width)} × ${cm(t.height)}`,
  feasible: "সম্ভব মনে হয়। তলা ও খাড়া দেয়াল সাধারণ কাজ। শুধু গোল মাথায় হাতল বসানো আগে দেখে নিতে হবে।",
  explain: ["সরু ওভাল তলা, চারপাশে খাড়া নিচু দেয়াল।", "ভেতরে প্রায় ৩৬.৮ × ১২.৮ সেমি জায়গা। ১২ সেমি পর্যন্ত মোটা তিনটি রোল ধরে।", "ছবির চামড়ার হাতলের বদলে কর্ডের হাতল।"],
  features: ["তিন রোলের মাপে তৈরি", `দেয়াল ${cm(t.height)}, রোল একটু বেরিয়ে থাকে, তাই তোলা সহজ`, "চামড়া বা ধাতু নেই", "পুরো ঝুড়ি এক রঙের, জোড়া কম"],
  closeUps: [{ step: 2, label: "সরু ওভাল তলা" }, { step: 4, label: "মাঝামাঝি দেয়াল" }, { step: 7, label: "গোল মাথার হাতল" }],
  plan: plan(2, ["ready", "sample"], "বাথরুমে তিনটি টয়লেট রোল, বা হাত মোছার ছোট তোয়ালে রাখা।", "একটি হাতল আগে ছোট টুকরা কর্ডের দেয়ালে বসিয়ে টেনে দেখুন। তারপর আসল ঝুড়িতে বসান।", "রানারের পর এটি করুন। দেয়াল তোলা শেখা যায়, কাজও ছোট।"),
  measures: because(measures([M.baseL(t.length, 17, 24), M.baseW(t.width, 17), M.height(t.height, ROWS), M.around(around),
    gauge("inside", "ভেতরের জায়গা", "প্রায় ৩৬.৮ × ১২.৮ সেমি", "দেয়ালের ভেতর থেকে ভেতর পর্যন্ত খালি জায়গা।", "মুখের ভেতরে, লম্বায় ও আড়াআড়ি।", "স্কেল", "বাইরের মাপ থেকে দুই পাশের কর্ড, ০.৮ সেমি বাদ।", "তিনটি রোল পাশাপাশি বসিয়ে দেখুন।"),
    M.span(HAND.span), M.depth(HAND.depth), M.handleH(HAND.above + HAND.depth, HAND.above)]),
  { baseL: "১২ সেমি করে তিনটি রোল, মোট ৩৬ সেমি। সাথে দেয়াল ও সামান্য ফাঁক।", baseW: "একটি রোল ১২ সেমি পর্যন্ত মোটা হয়। ভেতরে ১২.৮ সেমি থাকলে রোল আটকায় না।", height: "রোল প্রায় ১০ সেমি উঁচু। দেয়াল ৮.৮ সেমি হলে রোল আঙুলে ধরে তোলা যায়।", around: "দেয়াল খাড়া, তাই তলার চারপাশের সমান।", inside: "রোলের ব্যাস থেকেই পুরো ঝুড়ির মাপ এসেছে।", span: "তিন আঙুল ঢোকে, আবার ১৩.৬ সেমি চওড়া গোল মাথায় আঁটে।", depth: "দেয়ালের তিন ভাগের এক ভাগ। জোড়ার জন্য যথেষ্ট জায়গা।", handleH: "আঙুল গলানোর মতো উঁচু, কিন্তু তাকে রাখতে বাধা নয়।" }),
  base, walls: [{ label: "দেয়াল", spec: wall }], cordOrder: ["তলার ১৭ পাক ধূসর-বেইজ, একটানা।", "একই কর্ডে দেয়ালের সারি ২ থেকে ২২।", "ক্যারামেল বাদামি কর্ডে দুই হাতল।"],
  components: [
    coilCard(data, { id: "base", name: "Narrow oval base", nameBn: "সরু ওভাল তলা", base, row: /^তলা/, inspect: ["দুই মাথা সমান গোল", "টেবিলে সমতল", "তিনটি রোল বসিয়ে দেখলে জায়গা হয়"] }),
    wallCard(data, { product: "trove", index: 1, nameBn: "খাড়া দেয়াল", wall, row: /দেয়াল/, inspect: ["চারপাশ সব উচ্চতায় একই", "লম্বা পাশ ভেতরে ঢোকেনি"] }),
    handCard(data, { product: "trove", index: 2, hand: HAND, row: /হাতল/, nameBn: "দুই ছোট হাতল" }),
  ],
  assemblyNote: "হাতল বসে দুই গোল মাথায়, দেয়ালের বাইরে। ছোট ঝুড়ির ভেতরে ফুট না ঢুকলে মোটা সুচে হাতে সেলাই করুন।",
  origin: { photo: photo("trove"), seen: ["ধূসর-বাদামি সরু ওভাল ঝুড়ি, ভেতরে তিনটি রোল।", "নিচু খাড়া দেয়াল।", "দুই মাথায় চামড়ার হাতল, ধাতুর বোতামে আটকানো।"], changed: ["চামড়া ও ধাতুর বদলে কর্ডের হাতল, সেলাই করে আটকানো।", "হাতলের রঙ ছবির চামড়ার মতোই বাদামি রাখা হয়েছে।"], unknown: ["আসল মাপ।", "রোলের মাপ।", "তলার নিচের দিক।"] },
  steps: cottonSteps([
    ...cordSteps("trove", ["stone", "caramel"], "তলা ও দেয়াল এক রঙের, তাই লম্বা একটানা ধূসর-বেইজ কর্ড আগে নিন।", { stone: "তলা ও পুরো দেয়াল, একটানা।", caramel: "শুধু দুই হাতল।" }),
    ...machineSteps({ double: true }), ...techniqueSteps([ovalPractice("ঝুড়ির তলা এভাবেই হবে, শুধু সোজা অংশ ২৪ সেমি।")]),
    ...coil({ product: "trove", part: "base", what: "ঝুড়ির সরু তলা", base, src: { start: 1, first: 1, grow: 2 } }),
    ...wallSteps({ product: "trove", part: "wall", what: "ঝুড়ির দেয়াল", wall, shape: "oval", angle: 90, angleText: "প্রায় ৯০° (খাড়া)", src: { rise: 3, grow: 5, rim: 5 }, stops: { 7: "লম্বা সোজা পাশ ভেতরে হেলে পড়তে চায়। এখানে মাঝখানের চওড়া মাপুন, ১৩.৬ সেমির কম হলে তলা একটু কম খাড়া ধরুন।" }, joinStep: earlyCheck("trove", wall, 12, 4, "লম্বা পাশ দুটি ভেতরে দেবে যাচ্ছে কি না।") }),
    ...h.make,
    ...assemblySteps("trove", "হাতলের জায়গা", [S("rolls", "আগে তিনটি রোল বসিয়ে দেখুন", "এক গোল মাথা থেকে।", ["তিনটি রোল পাশাপাশি ভেতরে বসান।", "রোল সহজে তোলা যায় কি না দেখুন।", "রোল বের করে তারপর হাতলের কাজ ধরুন।"], "দেয়াল ফুলে ওঠে কি না।", "তিনটি রোল চাপ ছাড়াই বসে।", [{ k: "view", product: "trove", index: 3 }, frame("trove", 8)], { source: 8, topic: "quality", mistakes: ["leanin"] })]),
    ...h.join.map(words([["৩ কেজি", "১ কেজি"]])),
    ...finishSteps({ source: 8, shape: [{ id: "shape", title: "লম্বা পাশ দুটি সোজা করুন", making: "শেষ যত্ন", action: ["ভেতরে তিনটি রোল বা মোড়ানো তোয়ালে ভরুন।", "লম্বা দুই পাশ হাতের তালুতে আলতো চাপুন।", "এক রাত এভাবেই রাখুন।"], look: "পাশ ভেতরে দেবে আছে কি না।", result: "দুই লম্বা পাশ সমান্তরাল।", mistakes: ["leanin", "oneside"], diagrams: [{ k: "view", product: "trove", index: 3 }, scene("stand")], source: 8, topic: "quality", status: "prototype" }],
      symmetry: { title: "উচ্চতা ও দুই হাতল মিলান", action: ["চার জায়গায় দেয়ালের উচ্চতা মাপুন।", "টেবিল থেকে দুই হাতলের মাথা মাপুন।", "উপর থেকে দেখুন হাতল মাঝখানে কি না।"], dims: [`দেয়াল ${cm(t.height)}`, `হাতলসহ ${cm(t.height + HAND.above + 0.6)}`], diagram: { k: "view", product: "trove", index: 0 }, result: "দুই হাতল সমান উঁচু ও মুখোমুখি।", mistakes: ["handles", "oneside"] } }),
  ]),
  extraChecks: [{ id: "three", title: "তিনটি রোল ধরে", detail: "চাপ ছাড়া বসে ও ওঠে" }, { id: "ends", title: "দুই হাতল ঠিক মাঝখানে", detail: `গোল মাথার মাঝ থেকে দুই দিকে ${bn(3)} সেমি` }],
};
