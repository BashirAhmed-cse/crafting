import { bn, cm } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import { frame, ovalBase, scene, wallSteps } from "../builders";
import { M, measures } from "../common";
import { draw } from "../new/draw";
import { ABOVE, cradle as data, cradleBase as base, cradleWall as wall, DISC, disc, DOWN, front, HANDLE, HIGH, ROWS, TOP } from "../new/cradle";
import { CLOCK, words } from "../new/exact";
import { assembly, juteCord, juteFinish, juteMachine, juteTechnique, S, shapeStep } from "../new/jute";
import { cordsIn, juteMeasures, discEnd, juteFacts, juteSteps, juteTools } from "../new/jute-guide";
import { ringLong, ringWide } from "../new/paths";
import { ringSteps } from "../new/ring";
import type { Product } from "../types";

const { photo, ...facts } = juteFacts("cradle", data, { w: 736, h: 736 }, [3, 6], "হালকা প্রাকৃতিক পাট ও বাদামি");
const at = (n: number) => `সারি ${bn(n)}: উচ্চতা ${cm(heightAt(wall, n))}, চারপাশ ${cm(aroundAt(wall, n))}`;
const around = aroundAt(wall, ROWS), W = ringWide(HANDLE), oval = `${cm(DISC.length)} × ${cm(DISC.width)}`;
const thread = { text: "মোটা হাতের সুচ, শক্ত বাদামি সুতা" };
const j = { source: 6, topic: "handles" as const };
const attach = assembly("cradle", "হ্যান্ডেল ও চাকতি", [
  S("mark", "সামনে ও পেছনে মাঝখান দাগ দিন", "পেছনের জোড়ার জায়গা থেকে।", ["ব্যাগ চাপা দিয়ে সামনের ও পেছনের মাঝখান বের করুন।", `মুখ থেকে ${cm(DOWN)} নিচে একটি দাগ দিন।`, `দুই পাশে ${cm(W / 2)} করে হ্যান্ডেলের কিনারা দাগ দিন।`], "সামনে ও পেছনে একই মাপ কি না।", "দুই দিকে একই দাগ।", [draw(front({ marks: true }, "সামনের দেয়ালে দাগ"))], { ...j, needs: [{ text: "ফিতা, চক, পিন" }], dims: [`মাঝের দাগ ${cm(DOWN)} নিচে`, `হ্যান্ডেল ${cm(W)} চওড়া`], count: "সামনে ও পেছনে", mistakes: ["oneside", "handles"] }),
  S("ring", "সামনের ওভাল হ্যান্ডেল বসিয়ে সেলাই করুন", "এক পায়ের মুখের কিনারা থেকে।", ["ওভালের নিচের অর্ধেক দাগ ধরে বসান, আটটি পিন দিন।", "ফিতার মাঝের খাঁজ ধরে নিচে, গোল মাথা ঘুরে, অন্য পা ধরে ওপরে যান।", "আরেকবার বাইরের কিনারা ঘুরে একই সেলাই দিন।"], "গোল মাথা দাগের মাঝখানে কি না।", "ওভালের নিচের অংশ দেয়ালে, ওপরের অংশ হাতল।", [draw(front({ ring: true, seams: true }, "লাল দাগ: হ্যান্ডেলের সেলাই")), scene("handNeedle")], { ...j, needs: [thread, { text: "একটি হ্যান্ডেল, ৮টি পিন" }], dims: [`মুখ থেকে ওপরে ${cm(ABOVE)}`], cord: "ছয় দড়ির ফিতা দেয়ালের গায়ে সমতল।", needle: "হ্যান্ডেলের দুই দড়ির মাঝ দিয়ে ঢুকে দেয়ালের ভেতরে, আবার বাইরে।", direction: "এক পা নিচে, গোল মাথা, অন্য পা ওপরে।", hold: "ভেতরে এক হাত রেখে দেয়াল ধরে রাখুন।", count: "প্রতি ১ সেমিতে ১টি ফোঁড়, দুবার ঘুরে", mistakes: ["weak", "handles"] }),
  S("wrap", "মুখের কিনারায় হ্যান্ডেল পেঁচিয়ে বাঁধুন", "মুখের কিনারার ঠিক নিচ থেকে।", ["৬০ সেমি বাদামি দড়ি মোটা সুচে গাঁথুন।", "হ্যান্ডেলের পা ও দেয়াল একসাথে ধরে চার পাক দিন, দেয়াল ভেদ করে।", "মাথা ভেতরে লুকিয়ে তিনটি ফোঁড় দিন। অন্য পায়েও একই কাজ।"], "চার পাক গায়ে গায়ে কি না।", "ছবির মতো মুখের কাছে ছোট প্যাঁচ, জোড়াও শক্ত।", [draw(front({ ring: true, wrap: true }, "দুই পায়ে চার পাক"))], { ...j, needs: [{ cord: "brown", text: "বাদামি দড়ি প্রায় ৬০ সেমি, প্রতি পায়ে অর্ধেক" }, { text: "খুব মোটা সুচ" }], dims: ["প্যাঁচ ১.৬ সেমি চওড়া"], needle: "হ্যান্ডেলের দুই পাশে, দেয়াল পুরো ভেদ করে।", direction: "সামনে থেকে ভেতরে, পাশ ঘুরে আবার সামনে।", count: "প্রতি পায়ে ৪ পাক", warning: "দড়ি দেয়ালের ভেতর দিয়ে না গেলে দড়ির পাক খুলে সরু গোছা নিন।", mistakes: ["count", "weak", "bulky"] }),
  S("disc", "ওভাল চাকতি হ্যান্ডেলের কোলে বসান", "চাকতির নিচের কিনারা থেকে।", ["চাকতির মাঝখান মাঝের দাগে রাখুন, লম্বা দিক আড়াআড়ি।", "চার দিকে পিন দিন।", "কিনারা ঘুরে প্রতি ১ সেমিতে লুকানো ফোঁড় দিন।"], "চাকতি আর হ্যান্ডেলের মাঝের ফাঁক দুই পাশে সমান কি না।", "ওভাল চাকতি হ্যান্ডেলের ভেতরে, ছবির মতো।", [draw(front({ ring: true, disc: true, wrap: true }, "চাকতি বসানো")), frame("cradle", 6)], { ...j, topic: "joining", needs: [thread, { text: "ওভাল চাকতি, ৪টি পিন" }], dims: [oval, `মাঝখান ${cm(DOWN)} নিচে`], needle: "চাকতির শেষ পাকের পাশ দিয়ে দেয়ালের দড়ির ভেতরে।", direction: CLOCK, count: "প্রায় ২৬টি ফোঁড়", mistakes: ["weak", "oneside"] }),
  S("back", "পেছনে দ্বিতীয় হ্যান্ডেল বসান", "পেছনের মাঝখানের দাগ থেকে।", ["একই মাপে বসান ও দুবার ঘুরে সেলাই করুন।", "মুখের কাছে চার পাক প্যাঁচ দিন।", "দুই হ্যান্ডেল একসাথে তুলে মিলান।"], "দুই হ্যান্ডেল সমান উঁচু কি না।", "সামনে ও পেছনের হ্যান্ডেল মুখোমুখি।", [draw(front({ ring: true, wrap: true }, "পেছনের দেয়াল, চাকতি ছাড়া"))], { ...j, needs: [thread, { cord: "brown", text: "বাদামি দড়ি প্রায় ৬০ সেমি" }, { text: "দ্বিতীয় হ্যান্ডেল" }], dims: [`মুখ থেকে ওপরে ${cm(ABOVE)}`], needle: "হ্যান্ডেলের দুই দড়ির মাঝ দিয়ে দেয়ালের ভেতরে।", direction: "এক পা নিচে, গোল মাথা, অন্য পা ওপরে।", count: "সামনের সমান ফোঁড়", mistakes: ["handles", "weak"] }),
  S("test", "অল্প ওজন দিয়ে তুলে দেখুন", "দুই হ্যান্ডেল একসাথে ধরে।", ["খালি ব্যাগ দশবার তুলুন।", "একটি ছোট বই রেখে আবার তুলুন।", "ঢিলা জায়গায় আবার সেলাই দিন, ফল রেকর্ডে লিখুন।"], "মুখের কাছে দেয়াল টেনে লম্বা হয় কি না।", "সোজা ঝোলে, সেলাই ঢিলা নয়।", [scene("pullTest"), scene("hang")], { ...j, topic: "safety", count: "১০ বার", warning: "কত ওজন নিতে পারবে, জানা নেই। পরীক্ষা শেষ না হওয়া পর্যন্ত ভারী জিনিস দেবেন না।", mistakes: ["weak"] }),
]);

export const cradle: Product = {
  ...facts, name: "Cradle Loop Tote", kind: "টোট ব্যাগ", groups: ["bags"], levels: ["intermediate"], difficulty: "মাঝারি", short: "হালকা পাটের দেয়াল, সামনে বাদামি ওভাল চাকতি ঘিরে নেমে আসা চওড়া বাদামি হ্যান্ডেল।", size: `${cm(TOP.length)} × ${cm(TOP.width)} × ${cm(HIGH)}`,
  feasible: "সম্ভব মনে হয়। তলা ও দেয়াল সাধারণ ওভাল কাজ। আসল পরীক্ষা হ্যান্ডেলের জোড়া কত ওজন নেয়।",
  explain: ["ওভাল তলা ও হেলানো দেয়াল একটানা হালকা দড়িতে।", "দুটি হ্যান্ডেলই লম্বা ওভাল, ছয় দড়ির চওড়া ফিতা।", "সামনের হ্যান্ডেলের নিচের অংশ চাকতির নিচ দিয়ে ঘুরে যায়।", "হ্যান্ডেল ও চাকতি হাতে সেলাই।"],
  features: ["হালকা প্রাকৃতিক পাটের দেয়াল", "বাদামি হ্যান্ডেল ও চাকতি", `দেয়াল ${bn(ROWS)} সারি, ${cm(HIGH)} উঁচু`, `ওভাল চাকতি ${oval}`, "মুখের কাছে হ্যান্ডেলে ছোট প্যাঁচ"],
  closeUps: [{ step: 4, label: "শেষ করা দেয়াল" }, { step: 5, label: "ওভাল হ্যান্ডেল" }, { step: 6, label: "সামনের চাকতি" }],
  measures: juteMeasures(measures([
    M.topW(TOP.length, "মুখের চওড়া", "ব্যাগ দাঁড় করিয়ে।"), M.height(HIGH, ROWS), M.baseL(wall.bottomW, base.turns, base.straight), M.baseW(base.turns * 0.8, base.turns), M.around(around), M.handleH(ringLong(HANDLE), ABOVE), M.span(W - 2.4),
    { id: "disc", label: "ওভাল চাকতি", value: oval, what: "চাকতির লম্বা ও চওড়া।", where: "মাঝখান দিয়ে, দুই দিকে।", tool: "স্কেল", mark: "৯ পাক।", check: "লম্বা দিক চওড়ার চেয়ে ১.৬ সেমি বেশি।" },
    { id: "down", label: "চাকতির জায়গা", value: cm(DOWN), what: "মুখের কিনারা থেকে চাকতির মাঝখান।", where: "সামনের মাঝখান ধরে, দেয়ালের গায়ে।", tool: "ফিতা", mark: "হ্যান্ডেলের নিচের গোল মাথার মাঝখানও এখানেই।", check: "দুই পাশে ফাঁক সমান।" },
  ])),
  base, walls: [{ label: "দেয়াল", spec: wall }], cordOrder: ["হালকা দড়িতে তলা ও পুরো দেয়াল, একটানা।", "বাদামিতে ওভাল চাকতি।", "বাদামিতে দুই হ্যান্ডেল ও প্যাঁচ।"],
  components: [
    { id: "base", name: "Oval base", nameBn: "ওভাল তলা", preview: { k: "coil", base, from: 1, to: base.turns }, dims: [`${cm(wall.bottomW)} × ${cm(base.turns * 0.8)}`, `${bn(base.turns)} পাক`], cords: cordsIn(data, /^তলা/), start: `মাঝের ${cm(base.straight)} সোজা দড়ি থেকে।`, position: "সোজা দড়ির দুই পাশে পাক, সমতল।", direction: CLOCK, checkpoints: [2, 7, 14].map((n) => `${bn(n)} পাক: ${cm(base.straight + n * 0.8)} × ${cm(n * 0.8)}`), mistakes: ["ends", "bowl", "wave"], inspect: ["দুই মাথা সমান গোল", "টেবিলে সমতল"] },
    { id: "wall", name: "Wall", nameBn: "দেয়াল", preview: { k: "part", product: "cradle", index: 1 }, dims: [`উচ্চতা ${cm(HIGH)}`, `${bn(ROWS)} সারি`, `মুখের চারপাশ ${cm(around)}`], cords: cordsIn(data, /^দেয়াল/), start: "তলার শেষ পাকের পেছনের মাঝখান থেকে, দড়ি না কেটে।", position: "নতুন সারি আগের সারির ওপরে, বাইরে হেলে।", direction: "তলার মতোই একই দিকে।", checkpoints: [5, 15, 30, 45, ROWS].map(at), mistakes: ["fold", "leanin", "leanout", "oneside"], inspect: ["চার জায়গায় উচ্চতা সমান", "মুখ সমান"] },
    { id: "disc", name: "Oval disc", nameBn: "ওভাল চাকতি", disc, preview: { k: "coil", base: disc, from: 1, to: 9 }, dims: [oval, "৯ পাক"], cords: cordsIn(data, /^ওভাল চাকতি/), start: `মাঝের ${cm(disc.straight)} সোজা দড়ি থেকে।`, position: "ছোট সোজা দড়ির চারপাশে, সমতল।", direction: CLOCK, checkpoints: [3, 6, 9].map((n) => `${bn(n)} পাক: ${cm(disc.straight + n * 0.8)} × ${cm(n * 0.8)}`), mistakes: ["ends", "bowl"], inspect: ["ওভাল দুই মাথায় সমান", "সমতল"] },
    { id: "handle", name: "Oval handles", nameBn: "দুই ওভাল হ্যান্ডেল", count: "২টি", preview: { k: "part", product: "cradle", index: 3 }, dims: [`${cm(ringLong(HANDLE))} × ${cm(W)}`, `${bn(HANDLE.rows)} সারি`], cords: cordsIn(data, /^দুই ওভাল/), start: "এক সোজা পাশের মাঝখান থেকে।", position: "ছাঁচের চারপাশে, সারি পাশাপাশি।", direction: CLOCK, checkpoints: ["প্রথম সারি ছাঁচের গায়ে", `${bn(HANDLE.rows)} সারি: চওড়া ${cm(W)}`], mistakes: ["handles", "bowl", "gap"], inspect: ["দুটি একই মাপের", "সমতল"] },
  ],
  assemblyNote: "আগে হ্যান্ডেল, তারপর মুখের প্যাঁচ, শেষে চাকতি। ব্যাগের ভেতরে হাত ঢুকিয়ে সব সেলাই হাতে হবে।",
  tools: [...juteTools, { id: "card", title: "শক্ত কাগজ ৩০ × ১৫ সেমি", detail: "হ্যান্ডেলের ছাঁচের জন্য" }, { id: "chalk", title: "চক", detail: "সামনের দাগের জন্য" }],
  origin: { photo, seen: ["হালকা রঙের হেলানো দেয়ালের টোট।", "সামনে বাদামি ওভাল চাকতি।", "চওড়া বাদামি হ্যান্ডেল চাকতির নিচ দিয়ে ঘুরে গেছে।", "মুখের কিনারায় হ্যান্ডেলের ওপর ছোট প্যাঁচ।"], changed: ["রঙ, চাকতি ও হ্যান্ডেল ছবির মতো। হ্যান্ডেলে ছয় দড়ি ধরা, ছবির চওড়া মিলাতে।"], unknown: ["আসল মাপ।", "পেছন ও ভেতর।", "হ্যান্ডেলের ভেতরে অন্য কিছু আছে কি না।", "প্যাঁচ শুধু সাজ নাকি জোড়া।"] },
  steps: juteSteps([
    ...juteCord("cradle", ["pale", "brown"], "তলা ও পুরো দেয়াল হালকা রঙের, তাই লম্বা একটানা দড়ি আগে নিন।", { pale: "তলা ও দেয়াল, একটানা।", brown: "চাকতি, দুই হ্যান্ডেল ও প্যাঁচ।" }),
    ...juteMachine({ double: false, big: `দেয়াল ${cm(HIGH)} উঁচু হবে। শেষের সারিতে ব্যাগ মেশিনের বাঁ পাশে রেখে ঘোরাতে হবে।` }),
    ...juteTechnique("pale", null, []),
    ...ovalBase({ product: "cradle", part: "base", what: "ব্যাগের ওভাল তলা", base, src: { start: 1, first: 1, grow: 2 } }),
    ...wallSteps({ product: "cradle", part: "wall", what: "ব্যাগের দেয়াল", wall, shape: "oval", angle: 77, angleText: "প্রায় ৭৭° (একটু বাইরে হেলানো)", src: { rise: 3, grow: 3, rim: 4 }, stops: { 7: `এখানে চারপাশ ${cm(aroundAt(wall, 7))}-এর বেশি হলে তলা আরও খাড়া ধরুন, কম হলে একটু শুইয়ে ধরুন।` } }),
    ...ovalBase({ product: "cradle", part: "disc", what: "ওভাল চাকতি", base: disc, frames: false, src: { start: 6, first: 6, grow: 6 } }).map(words([["তলা শেষ", "চাকতি শেষ"], ["তলার লম্বা", "চাকতির লম্বা"], ["তলার চওড়া", "চাকতির চওড়া"]])),
    ...discEnd({ product: "cradle", part: "disc", what: "ওভাল চাকতি" }, { cord: "brown", source: 6, size: oval, done: "চাকতি সমতল, কিনারা মসৃণ।" }),
    ...ringSteps({ product: "cradle", part: "handle", what: "ওভাল হ্যান্ডেল" }, HANDLE, { source: 5, frame: 5, copies: 2 }),
    ...attach,
    ...juteFinish({ source: 7, shape: [shapeStep("ব্যাগ ভরে আকার ঠিক করুন", ["ভেতরে পরিষ্কার কাপড় বা কাগজ ভরুন।", "মুখ দুই পাশে আলতো টেনে ওভাল করুন।", "এক রাত দাঁড় করিয়ে রাখুন।"], "এক পাশ বেশি হেলে কি না।", "ব্যাগ নিজে দাঁড়ায়, মুখ সমান ওভাল।", [scene("stand"), { k: "view", product: "cradle", index: 3 }], 7)], symmetry: { title: "মুখ, উচ্চতা ও হ্যান্ডেল মিলান", action: ["মুখের চারপাশ মাপুন।", "উচ্চতা চার জায়গায় মাপুন।", "দুই হ্যান্ডেল একসাথে ধরে মিলান।"], dims: [`চারপাশ ${cm(around)}`, `উচ্চতা ${cm(HIGH)}`, `হ্যান্ডেল ${cm(ABOVE)}`], diagram: { k: "view", product: "cradle", index: 0 }, result: "দুই পাশ একই রকম, হ্যান্ডেল সমান।" } }),
  ]),
  extraChecks: [{ id: "disc", title: "চাকতি হ্যান্ডেলের ঠিক মাঝে", detail: "দুই পাশের ফাঁক সমান" }, { id: "wrap", title: "চার পায়ে প্যাঁচ শক্ত", detail: "প্রতি পায়ে ৪ পাক, ভেতরে মাথা লুকানো" }, { id: "handles", title: "দুই হ্যান্ডেল সমান উঁচু", detail: `মুখ থেকে ${cm(ABOVE)}` }, { id: "load", title: "অল্প ওজনে টেনে দেখা", detail: "কত ওজন নেয় জানা নেই, ভারী জিনিস নয়" }],
};
