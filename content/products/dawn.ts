import { bn, bnr, cm } from "@/lib/bn";
import { aroundAt, baseCm, cordStraight, heightAt } from "@/lib/geometry";
import { asPart, frame, growSteps, scene, sym, wallSteps } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { fresh } from "../new/adapt";
import { BOX, card, dawn as data, dawnPalettes, dawnWall as wall, fit, HIGH, pinned, roof, ROOM, size, SLOT, STRAIGHT, turnOver, twice, wrap } from "../new/dawn";
import { draw } from "../new/draw";
import { hoursOf, totalOf, weightOf } from "../new/spec";
import type { Product, Step } from "../types";
import { ovalPractice } from "./oval-bags";

const row = (part: RegExp) => data.cordTable.find((r) => part.test(r.part))!;
const at = (n: number) => `সারি ${bn(n)}: উচ্চতা ${cm(heightAt(wall, n))}, চারপাশ ${cm(aroundAt(wall, n))}`;
const first = cm(baseCm(1, 1, cordStraight(roof)));
const turn = (n: number) => `${bn(n)} পাক: ${bnr(STRAIGHT + 2.4 + 0.8 * n)} × ${cm(2.4 + 0.8 * n)}`;

const ring = { status: "prototype" as const, topic: "oval" as const };
const start: Step[] = asPart({ product: "dawn", part: "base", what: "চেরা মুখসহ ছাদ" }, [
  {
    ...ring, source: 1, id: "box", title: "আগে আপনার টিস্যুর বাক্স মাপুন", start: "বাক্সের এক কোণ থেকে।",
    action: ["বাক্সের লম্বা, চওড়া ও উচ্চতা মেপে লিখে রাখুন।", `লম্বা ${cm(BOX.length)}, চওড়া ${cm(BOX.width)} ও উচ্চতা ${cm(BOX.height)}-এর মধ্যে হলে এই গাইডের মাপেই ঢুকবে।`, "বড় হলে এখানেই থামুন, এই মাপে কভার বানাবেন না।"],
    needs: [{ text: "টিস্যুর বাক্স, স্কেল, কাগজ, কলম" }], dims: [`কভারের ভেতর ${bnr(ROOM.length)} × ${bnr(ROOM.width)} × ${cm(ROOM.height)}`, `বাক্স সর্বোচ্চ ${bnr(BOX.length)} × ${bnr(BOX.width)} × ${cm(BOX.height)}`],
    look: "বাক্সের চার কোণ কভারের গোল মাথায় ঠেকবে কি না। তাই চওড়ার মাপ সবচেয়ে জরুরি।", result: "বাক্সের তিন মাপ লেখা আছে, আর তা সীমার মধ্যে।", warning: "এই সীমা হিসাব করে বের করা, বাক্স ঢুকিয়ে দেখা হয়নি।", mistakes: ["count"], topic: "quality", diagrams: [draw(fit)],
  },
  {
    ...ring, source: 1, id: "card", title: "শক্ত কাগজে চেরা মুখের ছাঁচ কাটুন", start: "কাগজের মাঝখানের সোজা দাগ থেকে।",
    action: [`শক্ত কাগজে ${cm(STRAIGHT)} লম্বা, ${cm(SLOT.width)} চওড়া একটি ঘর আঁকুন।`, `দুই মাথায় ${cm(SLOT.width)} চওড়া আধা গোল যোগ করুন। পুরো লম্বা হবে ${cm(SLOT.length)}।`, "দাগ ধরে কাটুন। এক লম্বা পাশের মাঝখানে একটি দাগ দিন, এটিই পেছন।"],
    needs: [{ text: "শক্ত কাগজ বা পাতলা কার্ডবোর্ড, স্কেল, কলম, কাঁচি" }], dims: [`ছাঁচ ${bnr(SLOT.length)} × ${cm(SLOT.width)}`], look: "দুই মাথা সমান গোল কি না।", result: "লম্বাটে ছাঁচ, পেছনের মাঝখানে দাগ।", mistakes: ["ends"], diagrams: [draw(card)],
  },
  {
    ...ring, source: 1, id: "slant", title: "সাদা কর্ডের মাথা তেরছা কাটুন", start: "কর্ডের খোলা মাথা থেকে।",
    action: ["কাঁচি তেরছা ধরে কর্ডের মাথার ২ সেমি কাটুন।", "মাথা সরু হবে, তাই দ্বিতীয় পাক উঠলে উঁচু ধাপ হবে না।"], needs: [{ cord: "ivory", text: "সাদা কর্ড" }, { text: "ধারালো কাঁচি" }], dims: ["তেরছা কাটা ২ সেমি"], cord: "মাথা আপনার হাতে, বাকি কর্ড মেশিনের ডান পাশে ঢিলা।", look: "মাথার আঁশ ছড়িয়ে গেছে কি না।", result: "সরু তেরছা মাথা।", mistakes: ["tangle"], diagrams: [scene("slantCut", { cord: "ivory" })],
  },
  {
    ...ring, source: 1, id: "wrap", title: "ছাঁচ ঘিরে প্রথম পাক বসান", start: "ছাঁচের পেছনের মাঝখানের দাগ থেকে।",
    action: ["তেরছা মাথা পেছনের দাগে রাখুন।", "ছাঁচের কিনারা ঘেঁষে কর্ড ঘড়ির কাঁটার দিকে এক পাক ঘোরান।", "শুরুর জায়গায় ফিরে কর্ডটি তেরছা মাথার বাইরের পাশে নিয়ে যান, ওপরে তুলবেন না।"],
    needs: [{ cord: "ivory", text: `সাদা কর্ড, প্রথম পাকে আনুমানিক ${first}` }, { text: "ছাঁচ" }], dims: [`প্রথম পাকের কর্ড ${first}`, turn(1)], cord: "ছাঁচের বাইরের গায়ে, টেবিলের ওপর সমতল। টানবেন না।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে।", hold: "বাঁ হাতে ছাঁচ চেপে ধরুন, ডান হাতে কর্ড বসান।", count: "১ পাক", look: "দুই মাথায় কর্ড ছাঁচ থেকে সরে গেছে কি না।", result: "ছাঁচ ঘিরে একটি কর্ডের লম্বাটে পাক।", mistakes: ["ends", "gap"], diagrams: [draw(wrap)],
  },
  {
    ...ring, source: 1, id: "second", title: "পাশে আরেক পাক দিয়ে চারটি পিন দিন", start: "পেছনের মাঝখান থেকে, একই কর্ডে।",
    action: ["কর্ড না কেটে প্রথম পাকের বাইরের গায়ে দ্বিতীয় পাক বসান।", "চার জায়গায় পিন দিন, দুই কর্ডের ভেতর দিয়ে, বাইরে থেকে ভেতরে।", "ছাঁচটি এখনো মাঝখানে থাকবে।"],
    needs: [{ cord: "ivory", text: "একই সাদা কর্ড" }, { text: "৪টি পিন" }], dims: [turn(2)], cord: "দুই কর্ড পাশাপাশি, একটির ওপর আরেকটি নয়।", direction: "একই দিকে।", hold: "পিন দেওয়ার সময় ছাঁচ চেপে রাখুন।", count: "মোট ২ পাক", look: "চেরা মুখের দুই লম্বা পাশ সোজা কি না।", result: "তুললে দুই পাক এক সাথে ওঠে, মাঝের ফাঁক বদলায় না।", warning: "পিন সুচের নিচে যাওয়ার আগে খুলে নিন।", mistakes: ["gap", "ends"], topic: "safety", diagrams: [draw(pinned), frame("dawn", 1)],
  },
  {
    ...ring, source: 1, id: "groove", title: "ছাঁচ খুলে প্রথম খাঁজে সেলাই শুরু করুন", start: "পেছনের মাঝখানের দাগ থেকে, তেরছা মাথার ওপর।",
    action: ["ছাঁচটি আলতো করে তুলে নিন, যেন সুচ কাগজে না পড়ে।", "তেরছা মাথার ওপর ২ সেমি সামনে, পেছনে, আবার সামনে সেলাই দিন।", "তারপর ১ ও ২ নম্বর পাকের খাঁজ ধরে এগোন। প্রথম মাথার বাঁকে এসে থামুন।"],
    needs: [{ cord: "ivory", text: "সাদা কর্ড" }, { text: "সেলাই সুতা, মেশিন" }], dims: ["শুরুতে ২ সেমি, তিনবার"], cord: "সেলাই করা অংশ বাঁয়ে, নতুন কর্ড ডানে। বাঁ পাশে ফুটের নিচে চেরা মুখের ফাঁক থাকবে।", needle: "একবার ভেতরের কর্ডে, একবার বাইরের কর্ডে।", direction: "ঘড়ির কাঁটার দিকে কর্ড, কাজ উল্টো দিকে ঘোরে।", hold: "দুই হাতে চেরা মুখের দুই পাশ সমতল রাখুন।",
    look: "বাঁ পাশের একটি মাত্র কর্ড ফুটের নিচে ঢুকে যাচ্ছে কি না।", result: "তেরছা মাথা শক্ত, প্রথম সোজা অংশ জোড়া লেগেছে।", warning: "ভেতরে মাত্র একটি কর্ড বলে ফুট বাঁ দিকে কাত হতে পারে। হাতের চাকা ঘুরিয়ে ধীরে করুন।", mistakes: ["miss", "gap", "skip"], diagrams: [sym("cords"), sym("straight")],
  },
]);
const lock: Step[] = asPart({ product: "dawn", part: "base", what: "চেরা মুখসহ ছাদ" }, [
  {
    ...ring, source: 2, id: "lock", title: "চেরা মুখের চারপাশে আরেকবার সেলাই দিন", start: "পেছনের মাঝখান থেকে।",
    action: ["কর্ড কাটবেন না। সুচ তুলে ১ ও ২ নম্বর পাকের খাঁজে ফিরে যান।", "পুরো চেরা মুখ ঘিরে একই খাঁজে আরেকবার জিগজ্যাগ দিন।", "শেষে ছাঁচটি বসিয়ে দেখুন মুখের মাপ বদলেছে কি না।"],
    dims: [`চেরা মুখ ${bnr(SLOT.length)} × ${cm(SLOT.width)}`], cord: "এই ধাপে নতুন কর্ড লাগে না।", needle: "১ ও ২ নম্বর পাকের মাঝের খাঁজে।", direction: "একই দিকে, পুরো এক পাক।", hold: "দুই মাথার বাঁকে প্রতি ২ সেলাই পর ঘোরান।", count: "১ পাক সেলাই", look: "ছাঁচ সহজে বসে, আবার বেশি ঢিলাও নয়।", result: "টিস্যু টানলে এই কিনারাতেই ঘষা লাগবে, তাই এখানে দুইবার সেলাই।", mistakes: ["miss", "ends"], topic: "edges", diagrams: [draw(twice), frame("dawn", 2)],
  },
]);
const check: Step[] = asPart({ product: "dawn", part: "base", what: "চেরা মুখসহ ছাদ" }, [
  {
    source: 3, id: "oval-check", title: "ছাদের মাপ ও চেরা মুখ মিলান", start: "এক গোল মাথা থেকে।", status: "unverified", topic: "oval",
    action: [`লম্বা ও চওড়া মাপুন: ${bnr(size.length)} × ${cm(size.width)}।`, "চেরা মুখের দুই মাথা থেকে কিনারা পর্যন্ত মাপুন, দুই দিকে সমান হবে।", "টেবিলে রেখে চার দিকে আঙুলে চাপ দিন।"], needs: [{ text: "স্কেল বা ফিতা, ছাঁচ" }], dims: [`${bnr(size.length)} × ${cm(size.width)}`, "চেরা মুখের মাথা থেকে কিনারা ৭.২ সেমি", "চেরা মুখের পাশ থেকে কিনারা ৭.২ সেমি"], look: "চেরা মুখ মাঝখানে কি না, বেঁকে গেছে কি না।", result: "ছাদ সমতল, চেরা মুখ ঠিক মাঝখানে।", mistakes: ["ends", "bowl", "wave"], diagrams: [draw(data.parts[0]), sym("flat")],
  },
  {
    source: 3, id: "upside", title: "জেনে নিন: এখন থেকে কভার উল্টো থাকবে", start: "পেছনের মাঝখানের দাগ থেকে।", status: "unverified", topic: "walls",
    action: ["দেয়াল ওঠার সময় ছাদ টেবিলের দিকে থাকবে, খোলা দিক ওপরে।", "ছবিতে যেখানে 'তলা' লেখা, সেটি আপনার কভারের ছাদ। যেখানে 'মুখ' লেখা, সেটি কভারের নিচের খোলা দিক।", "সব শেষে কভার উল্টে নেবেন।"], look: "সাদা রঙ আগে উঠবে, মাস্টার্ড পরে। উল্টালে মাস্টার্ড নিচে যাবে।", result: "কোন দিক ওপরে যাবে তা পরিষ্কার।", mistakes: ["count"], diagrams: [draw(turnOver)],
  },
]);
/** On this piece the flat coil is the roof, so the shared wall steps call it that. */
const roofWords = (s: Step): Step => JSON.parse(JSON.stringify(s).replaceAll("তলার", "ছাদের").replaceAll("তলায়", "ছাদে").replaceAll("তলাটি", "ছাদটি").replaceAll("তলা", "ছাদ"));

const last = { stage: "assembly" as const, making: "কভার উল্টে বাক্সে পরানো", source: 8, status: "prototype" as const };
export const dawn: Product = {
  id: "dawn", name: "Dawn Tissue Cover", kind: "টিস্যু বাক্সের কভার", groups: ["decor", "storage"], levels: ["intermediate"], difficulty: "মাঝারি", baseName: "ছাদ (কভারের ওপরের দিক)",
  short: "ওভাল টিস্যু কভার। ওপরে সাদা, নিচে মাস্টার্ড, মাঝে লম্বা চেরা মুখ।",
  size: `${bnr(size.length)} × ${bnr(size.width)} × ${cm(HIGH)}`, hours: hoursOf(data.cordTable, [0.5, 1]), weight: weightOf(data.cordTable), cordM: totalOf(data.cordTable), threadM: data.threadM,
  hero: { src: "/new/dawn.jpg", w: 1100, h: 900 },
  feasible: "সম্ভব মনে হয়। দেয়াল সহজ, আসল পরীক্ষা মাঝখানে ফাঁকা রেখে কয়েল শুরু করা।",
  explain: ["তলা খোলা একটি ওভাল ঢাকনা। টিস্যুর বাক্সের ওপর থেকে পরানো হয়।", "ওপরের ছাদ একটি লম্বা চেরা মুখ ঘিরে শুরু হয়। মুখ পরে কাটা হয় না, শুরু থেকেই ফাঁকা থাকে।", "ঝুড়ির মতো উল্টো করে সেলাই হয়, শেষে উল্টে সোজা করা হয়। পুরোটা একটানা এক টুকরা।"],
  features: [`ছাদ ১৮ পাক, ${bnr(size.length)} × ${cm(size.width)}`, `চেরা মুখ ${bnr(SLOT.length)} × ${cm(SLOT.width)}`, `দেয়াল ২৪ সারি, উচ্চতা ${cm(HIGH)}`, `${bnr(BOX.length)} × ${bnr(BOX.width)} × ${cm(BOX.height)} পর্যন্ত বাক্সের জন্য`, "একবার রঙ বদল, পেছনের মাঝখানে"],
  closeUps: [{ step: 2, label: "চেরা মুখ" }, { step: 5, label: "পেছনে রঙ বদলের জায়গা" }, { step: 7, label: "খোলা দিকের কিনারা" }],
  measures: measures([
    { ...M.baseL(size.length, 18, STRAIGHT), label: "কভারের লম্বা", what: "ছাদের এক গোল মাথা থেকে অন্য গোল মাথা পর্যন্ত।", where: "ছাদের মাঝ বরাবর, লম্বালম্বি।", mark: `চেরা মুখ ${cm(SLOT.length)}। তারপর প্রতি পাকে ০.৮ সেমি বাড়ে, মোট ১৮ পাক।` },
    { ...M.baseW(size.width, 18), label: "কভারের চওড়া", what: "সামনে থেকে পেছন পর্যন্ত।", where: "ছাদের ঠিক মাঝখানে, আড়াআড়ি।", mark: `চেরা মুখ ${cm(SLOT.width)}, তার সাথে ১৮ পাক × ০.৮ সেমি।` },
    M.height(HIGH, 24, "দেয়ালের উচ্চতা"), M.around(aroundAt(wall, 24), "নিচের খোলা দিকের চারপাশ"),
    { id: "slotL", label: "চেরা মুখের লম্বা", value: cm(SLOT.length), what: "যে ফাঁক দিয়ে টিস্যু বেরোবে তার লম্বা।", where: "ফাঁকের এক গোল মাথা থেকে অন্য গোল মাথা।", tool: "স্কেল", mark: "শক্ত কাগজের ছাঁচই এই মাপ ধরে রাখে।", check: "ছাঁচ বসিয়ে মিলান।" },
    { id: "slotW", label: "চেরা মুখের চওড়া", value: cm(SLOT.width), what: "ফাঁকের দুই লম্বা পাশের দূরত্ব।", where: "ফাঁকের মাঝখানে, আড়াআড়ি।", tool: "স্কেল", mark: "কম হলে টিস্যু আটকাবে।", check: "দুই মাথা ও মাঝখানে, তিন জায়গায় মাপুন।" },
    { id: "inside", label: "ভেতরের জায়গা", value: `${bnr(ROOM.length)} × ${bnr(ROOM.width)} × ${cm(ROOM.height)}`, what: "কর্ডের পুরুত্ব বাদ দিয়ে ভেতরে যা থাকে।", where: "খোলা দিক থেকে, দেয়াল থেকে দেয়াল।", tool: "স্কেল", mark: `গোল মাথার জন্য বাক্স ${bnr(BOX.length)} × ${cm(BOX.width)}-এর বেশি হবে না।`, check: "আগে আপনার বাক্স মাপুন।" },
  ]),
  base: roof, walls: [{ label: "দেয়াল", spec: wall }],
  cordOrder: ["ছাদের ১৮ পাক সাদা, চেরা মুখ থেকে বাইরে, একটানা।", "একই সাদা কর্ডে দেয়ালের সারি ২ থেকে ১২।", "সারি ১৩ থেকে ২৪ মাস্টার্ড। কভার উল্টালে এটি নিচে থাকবে।"],
  components: [
    { id: "base", name: "Slotted top", nameBn: "চেরা মুখসহ ছাদ", preview: draw(data.parts[0]), dims: [`${bnr(size.length)} × ${cm(size.width)}`, "১৮ পাক", `চেরা মুখ ${bnr(SLOT.length)} × ${cm(SLOT.width)}`], cords: [{ cord: "ivory", meters: row(/^ছাদ/).ivory }], start: "ছাঁচের পেছনের মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [4, 9, 14, 18].map(turn), mistakes: ["ends", "gap", "bowl", "wave"], inspect: ["চেরা মুখে ছাঁচ সহজে বসে", "চেরা মুখের কিনারায় দুইবার সেলাই", "টেবিলে চার দিক লেগে থাকে"] },
    { id: "wall", name: "Wall", nameBn: "খাড়া দেয়াল", preview: { k: "part", product: "dawn", index: 1 }, dims: [`উচ্চতা ${cm(HIGH)}`, "২৪ সারি, এর মধ্যে নতুন ২৩"], cords: [{ cord: "ivory", meters: row(/দেয়াল/).ivory }, { cord: "mustard", meters: row(/দেয়াল/).mustard }], start: "ছাদের শেষ পাকের পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: "নতুন সারি ঠিক আগের সারির ওপরে।", direction: "ছাদের মতোই একই দিকে।", checkpoints: [at(5), `${at(12)}, এখানে রঙ বদল`, at(20), at(24)], mistakes: ["fold", "leanin", "leanout", "oneside", "bulky", "rimstep"], inspect: [`উচ্চতা চার জায়গায় ${cm(HIGH)}`, "নিচের খোলা দিক ভেতরে চেপে আসেনি", "রঙের জোড়া পেছনের মাঝখানে"] },
  ],
  assemblyNote: "কোনো অংশ আলাদা করে জোড়া দিতে হয় না। ছাদ ও দেয়াল একই কর্ডে একটানা। এখানে শুধু সংযোগ দেখে কভার উল্টাবেন, বাক্সে পরাবেন আর টিস্যু টেনে দেখবেন।",
  tools: [{ id: "card", title: "শক্ত কাগজ, ১৭ × ৪ সেমি", detail: "চেরা মুখের ছাঁচের জন্য" }, { id: "box", title: "আপনার টিস্যুর বাক্স", detail: "মাপার ও শেষে পরিয়ে দেখার জন্য" }],
  palettes: dawnPalettes,
  origin: {
    photo: { src: "/new/ref/dawn.webp", w: 720, h: 720 },
    seen: ["ওভাল টিস্যু কভার, ওপরের ভাগ সাদা, নিচের ভাগ উজ্জ্বল হলুদ।", "ছাদের মাঝে লম্বা চেরা মুখ, তার চারপাশে কর্ড পেঁচানো।", "সাদা অংশটি হলুদ অংশের চেয়ে সামান্য বাইরে বেরিয়ে আছে।"],
    changed: ["হলুদের জায়গায় আপনার মাস্টার্ড।", "সাদা অংশ বাইরে বের করা হয়নি। পুরো কভার এক টুকরা, দেয়াল সোজা। এতে জোড়া কম, বানানোও সহজ।", "চেরা মুখের কিনারায় দ্বিতীয়বার সেলাই যোগ করা হয়েছে, যেন টিস্যু টানলে ঢিলা না হয়।"],
    unknown: ["আসল মাপ।", "এক টুকরা, নাকি আলাদা ঢাকনা ও নিচের বাক্স।", "নিচে তলা আছে কি না।", "ছবিতে জিগজ্যাগ সেলাই দেখা যায় না। ছবিটি কম্পিউটারে বানানো হতে পারে, তাই এটি নকশা কাজ করে তার প্রমাণ নয়।"],
  },
  steps: fresh([
    ...cordSteps("dawn", ["ivory", "mustard"], "ছাদ ও দেয়ালের ওপরের ভাগ সাদা, তাই লম্বা একটানা সাদা কর্ড আগে নিন।", { ivory: "ছাদের ১৮ পাক ও দেয়ালের সারি ১২ পর্যন্ত। একটানা, মাঝে কাটবেন না।", mustard: "দেয়ালের সারি ১৩ থেকে ২৪।" }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([
      ovalPractice("Dawn-এর ছাদ এমনই ওভাল, শুধু মাঝখানে ফাঁকা।"),
      {
        id: "gap", title: "ছোট একটি চেরা মুখ বানিয়ে দেখুন", making: "চেরা মুখের নমুনা", start: "ছাঁচের পেছনের মাঝখান থেকে।",
        action: [`শক্ত কাগজে ৭ সেমি লম্বা, ${cm(SLOT.width)} চওড়া ছোট ছাঁচ কাটুন, দুই মাথা গোল।`, "ছাঁচ ঘিরে দুই পাক কর্ড দিয়ে পিন দিন, ছাঁচ খুলে সেলাই করুন।", "মোট ৪ পাক দিয়ে টেবিলে রাখুন।"], needs: [{ text: "যেকোনো রঙের কর্ড, আনুমানিক ১ মিটার" }, { text: "শক্ত কাগজ, ৪টি পিন" }], dims: [`ছোট ছাঁচ ৭ × ${cm(SLOT.width)}`, "৪ পাক শেষে প্রায় ১০.২ × ৫.৬ সেমি"], cord: "প্রথম পাক ছাঁচের গায়ে, দ্বিতীয় পাক তার পাশে।", needle: "দুই কর্ডের মাঝের খাঁজে।", direction: "ঘড়ির কাঁটার দিকে।", count: "৪ পাক", look: "ফাঁকের দুই পাশ সোজা আছে, নাকি বেঁকে গেছে।", result: "ফাঁকের মাপ ছাঁচের সমান, টুকরা সমতল।", warning: "এই নমুনা ঠিক না হলে বড় কভার শুরু করবেন না।", mistakes: ["ends", "gap", "wave"], diagrams: [draw(pinned)], topic: "oval", status: "prototype",
      },
    ]),
    ...start,
    ...asPart({ product: "dawn", part: "base", what: "চেরা মুখসহ ছাদ" }, growSteps({ base: { ...roof, turns: 18 }, startAt: 2, size: 3, source: 2, fullFirst: true })).flatMap((s, i) => [i === 5 ? { ...s, source: 3, diagrams: [...s.diagrams, frame("dawn", 3)] } : s, ...(i === 0 ? lock : [])]),
    ...check,
    ...wallSteps({ product: "dawn", part: "wall", what: "কভারের দেয়াল", wall, shape: "oval", angle: 90, angleText: "প্রায় ৯০° (খাড়া)", src: { rise: 4, colour: 5, grow: 6, rim: 7 }, stops: { 7: `চারপাশ ${cm(aroundAt(wall, 7))}-এর কাছে থাকতে হবে। কমে গেলে বাক্স ঢুকবে না, তখন কর্ড আরও ঢিলা ছাড়ুন।` } }).map(roofWords),
    {
      ...last, id: "attach-joinline", title: "ছাদ ও দেয়ালের সংযোগ ঘুরে দেখুন", start: "পেছনের মাঝখানের দাগ থেকে।", action: ["কভার উল্টে ছাদ ওপরে আনুন।", "ছাদ ও দেয়ালের মিলনের দাগটি আঙুলে পুরো এক পাক ঘুরে দেখুন।", "ফাঁক পেলে পিন দিন, শেষ যত্নের পর্বে ঠিক করবেন।"], needs: [{ text: "পিন" }], direction: "পেছন থেকে শুরু করে এক পাক ঘুরে আবার পেছনে।", look: "দুই গোল মাথা, সেখানেই ভাঁজ বেশি পড়ে।", result: "পুরো ঘুরে একই রকম বাঁক, ভাঁজ নেই।", mistakes: ["fold", "gap"], diagrams: [draw(turnOver), frame("dawn", 8)], topic: "walls",
    },
    {
      ...last, id: "attach-box", title: "কভার বাক্সের ওপর পরিয়ে দেখুন", start: "বাক্সের ঠিক ওপর থেকে, সোজা নিচে।", action: ["টিস্যুর বাক্স টেবিলে রাখুন, প্রথম টিস্যু একটু টেনে তুলে রাখুন।", "টিস্যুটি চেরা মুখ দিয়ে বের করুন।", "কভার দুই হাতে ধরে সোজা নিচে নামান।"], needs: [{ text: "টিস্যুর বাক্স" }], dims: [`বাক্স ${bnr(BOX.length)} × ${bnr(BOX.width)} × ${cm(BOX.height)} পর্যন্ত`], hold: "দুই গোল মাথা ধরে সমান চাপ দিন।", look: "কভারের কিনারা চারদিকে টেবিল ছোঁয় কি না।", result: "বাক্স পুরো ঢাকা, কভার টেবিলে সমান বসে।", warning: "জোর করে ঢোকাবেন না। আঁটলে দেয়াল বেঁকে যাবে।", mistakes: ["leanin"], diagrams: [draw(fit)], topic: "quality",
    },
    {
      ...last, id: "attach-pull", title: "পাঁচটি টিস্যু টেনে বের করুন", start: "চেরা মুখের মাঝখান থেকে।", action: ["এক এক করে পাঁচটি টিস্যু টানুন।", "প্রতিবার দেখুন কভার উঠে আসে কি না, টিস্যু ছেঁড়ে কি না।"], count: "৫টি টিস্যু", look: "চেরা মুখের কিনারা টানে বেঁকে যায় কি না।", result: "টিস্যু সহজে বেরোয়, কভার নড়ে না।", warning: "টিস্যু আটকালে ফলটি প্রোটোটাইপের খাতায় লিখুন। পরের বার চেরা মুখ একটু চওড়া করতে হবে।", mistakes: ["ends"], diagrams: [{ k: "view", product: "dawn", index: 3 }], topic: "quality",
    },
    ...finishSteps({
      source: 8, shape: [ironStep("কভারের ছাদ", 8), {
        id: "shape", title: "দুই গোল মাথা হাতে সমান করুন", making: "শেষ যত্ন", action: ["কভার উল্টে ভেতরে হাত দিন।", "এক মাথার বাঁক বাইরের দিকে আলতো চাপুন, তারপর অন্য মাথায়।"], dims: [`লম্বা ${cm(size.length)}`, `চওড়া ${cm(size.width)}`], hold: "এক হাত ভেতরে, এক হাত বাইরে।", look: "এক মাথা বেশি সরু কি না।", result: "উপর থেকে দেখলে সমান ওভাল।", mistakes: ["ends", "oneside"], diagrams: [{ k: "view", product: "dawn", index: 4 }], source: 8, topic: "quality", status: "prototype",
      }],
      symmetry: { title: "লম্বা, চওড়া, উচ্চতা ও চেরা মুখ মিলান", action: ["কভার সোজা করে টেবিলে রাখুন।", "লম্বা, চওড়া ও চার জায়গায় উচ্চতা মাপুন।", "চেরা মুখের মাপ আবার দেখুন।"], dims: [`${bnr(size.length)} × ${bnr(size.width)} × ${cm(HIGH)}`, `চেরা মুখ ${bnr(SLOT.length)} × ${cm(SLOT.width)}`], diagram: { k: "view", product: "dawn", index: 0 }, result: "কভার টলে না, চার দিকের উচ্চতা প্রায় সমান।", mistakes: ["oneside", "bowl"] },
    }),
  ]),
  extraChecks: [
    { id: "slot", title: "চেরা মুখ মাঝখানে ও সোজা", detail: `${bnr(SLOT.length)} × ${cm(SLOT.width)}-এর কাছে, কিনারায় দুইবার সেলাই` },
    { id: "box", title: "বাক্স সহজে ঢোকে ও বেরোয়", detail: "জোর করতে হয় না" },
    { id: "tissue", title: "টিস্যু আটকায় না", detail: "পাঁচটি টেনে দেখা হয়েছে" },
  ],
};
