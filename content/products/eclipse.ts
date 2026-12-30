import { bn, cm } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import { frame, ovalBase, roundBase, scene, wallSteps } from "../builders";
import { M, measures } from "../common";
import { draw } from "../new/draw";
import { ABOVE, backWall, BELOW, big, COLOUR, DOWN, eclipse as data, eclipseBase as base, eclipseWall as wall, front, HANDLE, HIGH, ROWS, small, TOP } from "../new/eclipse";
import { CLOCK, words } from "../new/exact";
import { assembly, juteCord, juteFinish, juteMachine, juteTechnique, S, shapeStep } from "../new/jute";
import { cordsIn, juteMeasures, discEnd, juteFacts, juteSteps, juteTools } from "../new/jute-guide";
import { ringLong, ringWide } from "../new/paths";
import { ringSteps } from "../new/ring";
import type { Product } from "../types";

const { photo, ...facts } = juteFacts("eclipse", data, { w: 736, h: 736 }, [4, 8], "প্রাকৃতিক বাদামি ও আইভরি");
const at = (n: number) => `সারি ${bn(n)}: উচ্চতা ${cm(heightAt(wall, n))}, চারপাশ ${cm(aroundAt(wall, n))}`;
const around = aroundAt(wall, ROWS), ringW = ringWide(HANDLE), size = `${cm(TOP.length)} × ${cm(TOP.width)} × ${cm(HIGH)}`;
const disc = words([["তলা শেষ", "চাকতি শেষ"]]);
const j = { source: 7, topic: "joining" as const };
const thread = { text: "মোটা হাতের সুচ, শক্ত আইভরি সুতা" };
const attach = assembly("eclipse", "হ্যান্ডেল ও চাকতি", [
  S("mark", "সামনের মাঝখান ও তিনটি জায়গা দাগ দিন", "মুখের কিনারার মাঝখান থেকে সোজা নিচে।", ["পেছনের জোড়ার ঠিক উল্টো দিকে সামনের মাঝখান বের করুন।", `মাঝখান থেকে ${cm(DOWN)} নিচে ১ নম্বর, ${cm(BELOW)} নিচে ২ নম্বর দাগ দিন।`, `হ্যান্ডেলের জন্য মাঝখানের দুই পাশে ${cm(ringW / 2)} করে দাগ দিন।`], "তিন দাগ এক সোজা রেখায় কি না।", "সামনে পরিষ্কার দাগ, সব মাপ মিলে।", [draw(front({ marks: true }, "সামনের দেয়ালে দাগ"))], { ...j, needs: [{ text: "ফিতা, চক, পিন" }], dims: [`১ নম্বর ${cm(DOWN)} নিচে`, `২ নম্বর ${cm(BELOW)} নিচে`, `হ্যান্ডেল ${cm(ringW)} চওড়া`], count: "২টি মাঝখান", mistakes: ["oneside", "handles"] }),
  S("handle", "সামনের হ্যান্ডেল দাগে সেলাই করুন", "এক পায়ের মুখের কিনারা থেকে।", ["ওভালের নিচের গোল মাথা ১ নম্বর দাগ ঘিরে বসান, পিন দিন।", "এক পা ধরে নিচে নামুন, গোল মাথা ঘুরে অন্য পা ধরে মুখ পর্যন্ত উঠুন।", "প্রতি ১ সেমিতে একটি ফোঁড়, দেয়াল ভেদ করে।"], "দুই পা সমান লম্বা ও খাড়া কি না।", "হ্যান্ডেলের পা দেয়ালে বসে গেছে, ওপরে লম্বা ফাঁস।", [draw(front({ ring: true, seams: true }, "লাল দাগ: হ্যান্ডেলের সেলাই")), scene("handNeedle")], { ...j, topic: "handles", needs: [thread, { text: "সামনের হ্যান্ডেল" }], dims: [`মুখ থেকে ওপরে ${cm(ABOVE)}`], cord: "ওভালের মাঝের দড়ি দেয়ালের সারির ওপর খাড়া।", needle: "হ্যান্ডেলের মাঝের খাঁজ দিয়ে ঢুকে দেয়ালের ভেতরে, আবার বাইরে।", direction: "এক পা নিচে, গোল মাথা, অন্য পা ওপরে।", hold: "ভেতরে এক হাত দিয়ে দেয়াল সোজা রাখুন।", count: "প্রতি ১ সেমিতে ১টি ফোঁড়, দুবার ঘুরে", mistakes: ["weak", "handles"] }),
  S("lock", "মুখের কিনারায় দুই পা আরও শক্ত করুন", "এক পা যেখানে মুখ পার হয়েছে।", ["মুখের ওপরের দুই সারি ও হ্যান্ডেল একসাথে ধরে আটটি ফোঁড় দিন।", "যোগ চিহ্নের মতো আড়াআড়ি দিন।", "অন্য পায়েও একই কাজ করুন।"], "ফোঁড় দড়ি কেটে দিচ্ছে কি না, খুব টানবেন না।", "টান সবচেয়ে বেশি যেখানে, সেখানে দ্বিগুণ সেলাই।", [scene("crossLock"), draw(front({ ring: true, seams: true }, "মুখের কাছে বাড়তি সেলাই"))], { ...j, topic: "handles", needs: [thread], dims: ["মুখের নিচে ২ সেমি জুড়ে"], needle: "হ্যান্ডেল ও দেয়ালের দুই সারি ভেদ করে।", direction: "কোনাকুনি, তারপর উল্টো কোনাকুনি।", count: "প্রতি পায়ে ৮টি ফোঁড়", mistakes: ["weak"] }),
  S("big", "বড় চাকতি ১ নম্বর দাগে বসান", "চাকতির নিচের কিনারা থেকে।", ["চাকতির মাঝখান ১ নম্বর দাগে রাখুন, হ্যান্ডেলের গোল মাথার ভেতরে।", "চার দিকে পিন দিন।", "কিনারা ঘুরে প্রতি ১ সেমিতে লুকানো ফোঁড় দিন।"], "চাকতি হ্যান্ডেলের দুই পায়ের ঠিক মাঝে কি না।", "বড় আইভরি চাকতি হ্যান্ডেলের কোলে বসে আছে।", [draw(front({ ring: true, big: true }, "বড় চাকতি বসানো"))], { ...j, needs: [thread, { text: "বড় চাকতি, ৪টি পিন" }], dims: [`মাঝখান ${cm(DOWN)} নিচে`, `ব্যাস ${cm(10.4)}`], cord: "চাকতির শেষ পাক দেয়ালের গায়ে সমতল।", needle: "চাকতির শেষ পাকের পাশ দিয়ে দেয়ালের দড়ির ভেতরে।", direction: CLOCK, count: "প্রায় ৩৩টি ফোঁড়", mistakes: ["weak", "oneside"] }),
  S("small", "ছোট চাকতি ঠিক নিচে বসান", "চাকতির ওপরের কিনারা থেকে, যেখানে বড়টির কাছে।", ["ছোট চাকতির মাঝখান ২ নম্বর দাগে রাখুন।", "বড় চাকতির নিচে, এক সোজা রেখায়।", "কিনারা ঘুরে একইভাবে সেলাই করুন।"], "দুই চাকতির মাঝখান খাড়া এক রেখায় কি না।", "ছবির মতো বড়টির নিচে ছোটটি।", [draw(front({ ring: true, big: true, small: true }, "দুই চাকতি বসানো")), frame("eclipse", 7)], { ...j, needs: [thread, { text: "ছোট চাকতি, ৪টি পিন" }], dims: [`মাঝখান ${cm(BELOW)} নিচে`, `ব্যাস ${cm(8.8)}`], needle: "চাকতির শেষ পাকের পাশ দিয়ে দেয়ালের দড়ির ভেতরে।", direction: CLOCK, count: "প্রায় ২৮টি ফোঁড়", mistakes: ["weak", "oneside"] }),
  S("back", "পেছনে দ্বিতীয় হ্যান্ডেল একই মাপে বসান", "পেছনের মাঝখান থেকে।", ["পেছনেও একই মাপে দাগ দিন।", "হ্যান্ডেল বসিয়ে একইভাবে সেলাই ও মুখের কাছে শক্ত করুন।", "দুই হ্যান্ডেল একসাথে তুলে উচ্চতা মিলান।"], "সামনে ও পেছনের হ্যান্ডেল সমান উঁচু কি না।", "দুই হ্যান্ডেল একসাথে হাতে আসে।", [draw(backWall)], { ...j, topic: "handles", needs: [thread, { text: "দ্বিতীয় হ্যান্ডেল" }], dims: [`মুখ থেকে ওপরে ${cm(ABOVE)}`], needle: "হ্যান্ডেলের মাঝের খাঁজ দিয়ে দেয়ালের ভেতরে।", direction: "এক পা নিচে, গোল মাথা, অন্য পা ওপরে।", count: "সামনের সমান ফোঁড়", mistakes: ["handles", "weak"] }),
  S("test", "ব্যাগ অল্প ওজন দিয়ে তুলে দেখুন", "দুই হ্যান্ডেল একসাথে ধরে।", ["খালি ব্যাগ দশবার তুলুন।", "তারপর একটি ছোট বই রেখে আবার তুলুন।", "সেলাই খুলে গেলে আবার দিন, ফল রেকর্ডে লিখুন।"], "মুখের কাছে সেলাই ফাঁক হয় কি না।", "সোজা ঝোলে, কোনো ফোঁড় ঢিলা নয়।", [scene("pullTest"), scene("hang")], { ...j, topic: "safety", count: "১০ বার", warning: "কত ওজন নিতে পারবে, জানা নেই। পরীক্ষা শেষ না হওয়া পর্যন্ত ভারী জিনিস দেবেন না।", mistakes: ["weak"] }),
]);
const coil = (id: string, nameBn: string, name: string, b: typeof big, idx: number, r: RegExp): Product["components"][number] => ({ id, name, nameBn, disc: b, preview: { k: "part", product: "eclipse", index: idx }, dims: [`ব্যাস ${cm(b.turns * 0.8)}`, `${bn(b.turns)} পাক`], cords: cordsIn(data, r), start: "ঠিক মাঝখান থেকে।", position: "গায়ে গায়ে, সমতল।", direction: CLOCK, checkpoints: [5, b.turns].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "notround"], inspect: ["গোল ও সমতল", "শেষ মাথা মিশে গেছে"] });

export const eclipse: Product = {
  ...facts, name: "Eclipse Two-Tone Tote", kind: "দুই রঙের টোট ব্যাগ", groups: ["bags"], levels: ["advanced"], difficulty: "কঠিন", short: "নিচে বাদামি, ওপরে আইভরি, সামনে দুটি গোল চাকতি ও লম্বা আইভরি হ্যান্ডেল।", size,
  feasible: "সম্ভব মনে হয়, তবে দেয়াল উঁচু ও চওড়া। শেষের সারিগুলোতে মেশিনের ভেতরে জায়গা লাগবে, আর হ্যান্ডেলের শক্তি পরীক্ষা বাকি।",
  explain: ["ওভাল তলা বাদামি।", `দেয়াল ${bn(COLOUR)} সারি বাদামি, তারপর আইভরি, বাইরে হেলে ওঠে।`, "দুটি হ্যান্ডেলই লম্বা ওভাল, আলাদা বানিয়ে হাতে সেলাই।", "সামনে বড় ও ছোট দুটি আইভরি চাকতি।"],
  features: ["প্রাকৃতিক বাদামি ও আইভরি, ছবির মতো", `তলা ${cm(wall.bottomW)} লম্বা, ${bn(base.turns)} পাক`, `দেয়াল ${bn(ROWS)} সারি, ${cm(HIGH)} উঁচু`, `বড় চাকতি ${cm(10.4)}, ছোট চাকতি ${cm(8.8)}`, `হ্যান্ডেল মুখ থেকে ${cm(ABOVE)} ওপরে`],
  closeUps: [{ step: 4, label: "দুই রঙের দেয়াল" }, { step: 5, label: "চাকতি" }, { step: 7, label: "সামনের সাজ" }],
  measures: juteMeasures(measures([
    M.topW(TOP.length, "মুখের চওড়া", "সামনে-পেছনে চাপলে আরও চওড়া দেখায়।"), M.height(HIGH, ROWS), M.baseL(wall.bottomW, base.turns, base.straight), M.baseW(base.turns * 0.8, base.turns), M.around(around),
    M.handleH(ringLong(HANDLE), ABOVE), M.span(ringW - 1.2),
    M.dia("big", "বড় চাকতি", 10.4, 13, "চাকতির মাঝখান দিয়ে।"), M.dia("small", "ছোট চাকতি", 8.8, 11, "চাকতির মাঝখান দিয়ে।"),
    { id: "down", label: "বড় চাকতির জায়গা", value: cm(DOWN), what: "মুখের কিনারা থেকে চাকতির মাঝখান।", where: "সামনের মাঝখান ধরে, দেয়ালের গায়ে।", tool: "ফিতা", mark: `ছোট চাকতির মাঝখান ${cm(BELOW)} নিচে।`, check: "দুই মাঝখান খাড়া এক রেখায়।" },
  ])),
  base, walls: [{ label: "দেয়াল", spec: wall }], cordOrder: ["বাদামিতে তলা ও দেয়ালের সারি ৪৮ পর্যন্ত।", "আইভরিতে সারি ৪৯ থেকে ৭০।", "আইভরিতে দুই চাকতি।", "আইভরিতে দুই হ্যান্ডেল।"],
  components: [
    { id: "base", name: "Oval base", nameBn: "ওভাল তলা", preview: { k: "coil", base, from: 1, to: base.turns }, dims: [`${cm(wall.bottomW)} × ${cm(base.turns * 0.8)}`, `${bn(base.turns)} পাক`], cords: cordsIn(data, /^তলা/), start: `মাঝের ${cm(base.straight)} সোজা দড়ি থেকে।`, position: "সোজা দড়ির দুই পাশে পাক, সমতল।", direction: CLOCK, checkpoints: [2, 7, 14].map((n) => `${bn(n)} পাক: ${cm(base.straight + n * 0.8)} × ${cm(n * 0.8)}`), mistakes: ["ends", "bowl", "wave"], inspect: ["দুই মাথা সমান গোল", "টেবিলে সমতল"] },
    { id: "wall", name: "Two-tone wall", nameBn: "দুই রঙের দেয়াল", preview: { k: "part", product: "eclipse", index: 1 }, dims: [`উচ্চতা ${cm(HIGH)}`, `${bn(ROWS)} সারি`, `মুখের চারপাশ ${cm(around)}`], cords: cordsIn(data, /^দেয়াল/), start: "তলার শেষ পাকের পেছনের মাঝখান থেকে, দড়ি না কেটে।", position: "নতুন সারি আগের সারির ওপরে, বাইরে হেলে।", direction: "তলার মতোই একই দিকে।", checkpoints: [at(5), at(20), at(35), `${at(48)}, এখানে রঙ বদল`, at(70)], mistakes: ["fold", "leanin", "leanout", "oneside", "bulky"], inspect: ["চার জায়গায় উচ্চতা সমান", "রঙের জোড়া পেছনে"] },
    coil("big", "বড় গোল চাকতি", "Large disc", big, 2, /^বড়/), coil("small", "ছোট গোল চাকতি", "Small disc", small, 3, /^ছোট/),
    { id: "handle", name: "Long oval handles", nameBn: "দুই লম্বা হ্যান্ডেল", count: "২টি", preview: { k: "part", product: "eclipse", index: 4 }, dims: [`${cm(ringLong(HANDLE))} × ${cm(ringW)}`, `${bn(HANDLE.rows)} সারি`], cords: cordsIn(data, /^দুই লম্বা/), start: "এক সোজা পাশের মাঝখান থেকে।", position: "ছাঁচের চারপাশে, সারি পাশাপাশি।", direction: CLOCK, checkpoints: ["প্রথম সারি ছাঁচের গায়ে", `${bn(HANDLE.rows)} সারি: চওড়া ${cm(ringW)}`], mistakes: ["handles", "twist", "gap"], inspect: ["দুটি একই মাপের", "দুই পাশ সোজা"] },
  ],
  assemblyNote: "আগে সামনের হ্যান্ডেল, তারপর বড় চাকতি, তারপর ছোট চাকতি। চাকতি আগে বসালে হ্যান্ডেলের সেলাই ঢাকা যাবে না।",
  tools: [...juteTools, { id: "card", title: "শক্ত কাগজ ৫০ × ১৫ সেমি", detail: "হ্যান্ডেলের ছাঁচের জন্য" }, { id: "chalk", title: "চক", detail: "সামনের দাগের জন্য" }],
  origin: { photo, seen: ["চওড়া মুখের টোট, নিচে বাদামি ও ওপরে আইভরি।", "সামনে বড় চাকতি, তার নিচে ছোট চাকতি, দুটিই আইভরি।", "লম্বা আইভরি হ্যান্ডেল, পা বড় চাকতির দুই পাশে নামে।"], changed: ["রঙ, চাকতি ও হ্যান্ডেলের জায়গা ছবির মতো। মাপ ও সারির সংখ্যা ছবি দেখে আন্দাজ করা।"], unknown: ["আসল মাপ ও দড়ির মোটা।", "পেছন ও ভেতর।", "হ্যান্ডেলের পুরো লম্বা, মাথা ছবির বাইরে।", "হ্যান্ডেল চাকতির নিচ দিয়ে ঘুরেছে কি না।"] },
  steps: juteSteps([
    ...juteCord("eclipse", ["brown", "cream"], "তলা ও নিচের দেয়াল বাদামি, তাই লম্বা একটানা বাদামি দড়ি আগে নিন।", { brown: "তলা ও দেয়ালের সারি ৪৮ পর্যন্ত।", cream: "ওপরের দেয়াল, দুই চাকতি ও দুই হ্যান্ডেল।" }),
    ...juteMachine({ double: false, big: `দেয়াল ${cm(HIGH)} উঁচু হবে। শেষের সারিতে ব্যাগ মেশিনের বাঁ পাশে রেখে ঘোরাতে হবে।` }),
    ...juteTechnique("brown", "cream", []),
    ...ovalBase({ product: "eclipse", part: "base", what: "ব্যাগের ওভাল তলা", base, src: { start: 1, first: 1, grow: 2 } }),
    ...wallSteps({ product: "eclipse", part: "wall", what: "ব্যাগের দেয়াল", wall, shape: "oval", angle: 74, angleText: "প্রায় ৭৪° (বাইরে হেলানো)", src: { rise: 3, colour: 4, grow: 3, rim: 4 }, stops: { 7: `এখানে চারপাশ ${cm(aroundAt(wall, 7))}-এর বেশি হলে তলা আরও খাড়া ধরুন, কম হলে একটু শুইয়ে ধরুন।` } }),
    ...roundBase({ product: "eclipse", part: "big", what: "বড় চাকতি", base: big, frames: false, src: { start: 5, first: 5, grow: 5 } }).map(disc),
    ...discEnd({ product: "eclipse", part: "big", what: "বড় চাকতি" }, { cord: "cream", source: 5, size: `ব্যাস ${cm(10.4)}`, done: "বড় চাকতি সমতল, কিনারা মসৃণ।" }),
    ...roundBase({ product: "eclipse", part: "small", what: "ছোট চাকতি", base: small, frames: false, src: { start: 5, first: 5, grow: 5 } }).map(disc),
    ...discEnd({ product: "eclipse", part: "small", what: "ছোট চাকতি" }, { cord: "cream", source: 5, size: `ব্যাস ${cm(8.8)}`, done: "ছোট চাকতি সমতল, কিনারা মসৃণ।" }),
    ...ringSteps({ product: "eclipse", part: "handle", what: "লম্বা ওভাল হ্যান্ডেল" }, HANDLE, { source: 6, frame: 6, copies: 2 }),
    ...attach,
    ...juteFinish({ source: 8, shape: [shapeStep("ব্যাগ ভরে আকার ঠিক করুন", ["ভেতরে পরিষ্কার কাপড় বা কাগজ ভরুন, তলার কোণা পর্যন্ত।", "মুখ দুই পাশে আলতো টেনে ওভাল করুন।", "এক রাত দাঁড় করিয়ে রাখুন।"], "এক পাশ বেশি হেলে কি না।", "ব্যাগ নিজে দাঁড়ায়, মুখ সমান ওভাল।", [scene("stand"), { k: "view", product: "eclipse", index: 3 }], 8)], symmetry: { title: "মুখ, উচ্চতা ও হ্যান্ডেল মিলান", action: ["মুখের চারপাশ মাপুন।", "উচ্চতা চার জায়গায় মাপুন।", "দুই হ্যান্ডেল একসাথে ধরে মিলান।"], dims: [`চারপাশ ${cm(around)}`, `উচ্চতা ${cm(HIGH)}`, `হ্যান্ডেল ${cm(ABOVE)}`], diagram: { k: "view", product: "eclipse", index: 0 }, result: "দুই পাশ একই রকম, হ্যান্ডেল সমান।" } }),
  ]),
  extraChecks: [{ id: "discs", title: "দুই চাকতি এক খাড়া রেখায়", detail: "বড়টি ওপরে, ছোটটি নিচে" }, { id: "handles", title: "দুই হ্যান্ডেল সমান উঁচু", detail: `মুখ থেকে ${cm(ABOVE)}` }, { id: "colour", title: "নিচে বাদামি, ওপরে আইভরি", detail: "রঙ বদল ৪৮ সারির পরে, জোড়া পেছনে" }, { id: "load", title: "অল্প ওজনে টেনে দেখা", detail: "কত ওজন নেয় জানা নেই, ভারী জিনিস নয়" }],
};
