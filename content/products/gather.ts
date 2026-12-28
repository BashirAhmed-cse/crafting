import { bn, bnr, cm, metres } from "@/lib/bn";
import { aroundAt, heightAt, wallCm } from "@/lib/geometry";
import { asPart, frame, roundBase, scene, wallSteps } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { fresh } from "../new/adapt";
import { draw } from "../new/draw";
import { BOWL_LEAN, BOWL_ROWS, bowlBase, BOWLS, bowlTop, bowlWall, EXTRA, gather as data, gatherPalettes, HIGH, HOLE, hole, holePlan, nestCut, nestPlan, quarter, SPARE, TRAY_LEAN, TRAY_ROWS, trayBase as base, trayTop, trayWall as wall } from "../new/gather";
import { holdAngle, holdText } from "../new/round";
import { hoursOf, totalOf, weightOf } from "../new/spec";
import type { Diagram, Product, Step, WallSpec } from "../types";

const row = (part: RegExp) => data.cordTable.find((r) => part.test(r.part))!;
const at = (w: WallSpec) => (n: number) => `সারি ${bn(n)}: উচ্চতা ${cm(heightAt(w, n))}, চারপাশ ${cm(aroundAt(w, n))}`;
const dia = bowlTop.length;
const count = `${bn(BOWLS)}টি`;
/** Same steps for the small bowls, in their own words. */
const words = (pairs: [string, string][]) => (s: Step): Step => JSON.parse(pairs.reduce((t, [a, b]) => t.replaceAll(a, b), JSON.stringify(s)));
const bowlWords = words([["তলা শেষ", "বাটির তলা শেষ"], ["ঝুড়ির", "বাটির"]]);
const tilt = (lean: number): Diagram => scene("tilt", { angle: holdAngle(lean), wall: 0 });
const clearTilt = (lean: number, part: string) => (s: Step): Step => (s.id === `${part}-tilt` ? { ...s, diagrams: [tilt(lean), ...s.diagrams.slice(1)] } : s);

const holeWall = { source: 4, topic: "walls" as const, status: "prototype" as const };
const rowM = (from: number, to: number) => metres((wallCm(wall, from, to) + (to - from + 1) * 2 * EXTRA) / 100);
const holes: Step[] = asPart({ product: "gather", part: "wall", what: "ট্রের দেয়াল ও হাতের ফাঁক" }, [
  {
    ...holeWall, id: "hole-mark", title: "দুই পাশে হাতের ফাঁকের দাগ দিন", start: "পেছনের মাঝখানের দাগ থেকে।", action: [`সারি ১০-এর ওপর দিয়ে পেছনের দাগ থেকে দুই দিকে ${cm(quarter)} করে মাপুন। এই দুই জায়গা ফাঁকের মাঝখান।`, `প্রতি মাঝখান থেকে দুই দিকে ${cm(HOLE.width / 2)} করে দাগ দিন।`, "এক পাশে ১ ও ২ নম্বর, অন্য পাশেও ১ ও ২ নম্বর দাগ হবে।"],
    needs: [{ text: "ফিতা, রঙিন সুতা বা পিন" }], dims: [`ফাঁক ${cm(HOLE.width)} চওড়া`, `পেছনের দাগ থেকে মাঝখান ${cm(quarter)}`], cord: "কর্ড কাটবেন না, সুচ নিচে রেখে থামুন।", count: "২ পাশে মোট ৪টি দাগ", look: "দুই ফাঁক ঠিক মুখোমুখি কি না। উপর থেকে সোজা দাগ টেনে দেখুন।", result: "দুই পাশে সমান চওড়া দুটি জায়গা চিহ্ন করা।", mistakes: ["handles", "count"], diagrams: [draw(holePlan), draw(hole(HOLE.from, "সারি ১০ শেষে, বাইরে থেকে দেখা", true))],
  },
  {
    ...holeWall, id: "rows-11", title: "সারি ১১: ফাঁকের ওপর কর্ড সেলাই ছাড়া তুলে নিন", start: "পেছনের মাঝখানের দাগ থেকে, একই কর্ডে।", action: ["১ নম্বর দাগ পর্যন্ত আগের মতো সেলাই করুন। সেখানে ২ সেমি সামনে, পেছনে, আবার সামনে দিন, তারপর সুচ তুলুন।", `কর্ডটি ধনুকের মতো ${cm(HOLE.high)} উঁচু করে ২ নম্বর দাগে নামান, পিন দিন। এই অংশে সেলাই নেই।`, "২ নম্বর দাগে আবার ২ সেমি তিনবার সেলাই করে এগোন। অন্য পাশেও একই ভাবে করুন।"],
    needs: [{ cord: "mustard", text: `মাস্টার্ড কর্ড, এই সারিতে আনুমানিক ${rowM(11, 11)}` }, { text: "স্কেল, ৪টি পিন" }], dims: [`ফাঁক ${bnr(HOLE.width)} × ${cm(HOLE.high)}`, `প্রতি ধনুকে কর্ড ${cm(HOLE.width + EXTRA)}`], cord: "ফাঁকের বাইরে আগের সারির ওপরে, ফাঁকের জায়গায় শূন্যে ধনুকের মতো।", needle: "দাগের বাইরে দুই সারির খাঁজে। দাগের ভেতরে কোনো সেলাই নয়।", direction: "আগের মতোই একই দিকে।", hold: `তলা ${holdText(TRAY_LEAN)}। ধনুক ঠিক করার সময় সুচ তুলে রাখুন।`, count: "১ সারি, ২টি ধনুক", look: "দুই ধনুক একই উঁচু কি না, স্কেল দাঁড় করিয়ে মাপুন।", result: "দুই পাশে সমান দুটি ফাঁক, কর্ড কোথাও পাক খায়নি।", warning: "আসল ট্রেতে করার আগে অনুশীলনের নমুনাটি বানিয়ে নিন।", mistakes: ["handles", "twist", "weak"],
    diagrams: [draw(hole(11, "সারি ১১: ধনুকের নিচে সেলাই নেই")), { k: "wall", wall, from: 11, to: 11 }],
  },
  {
    ...holeWall, id: "rows-12", title: "সারি ১২: ধনুকের ওপর দিয়ে একটানা সেলাই করুন", start: "পেছনের মাঝখানের দাগ থেকে।", action: ["এবার পুরো পাক একটানা সেলাই হবে, ফাঁকের ওপরেও।", "ধনুকের কাছে এসে গতি কমান। ধনুকটি বাঁ হাতে ধরে ফুটের নিচে সোজা করে দিন, নতুন কর্ড তার গায়ে বসান।", "ধনুক পার হয়ে উচ্চতা আবার মাপুন।"],
    needs: [{ cord: "mustard", text: `মাস্টার্ড কর্ড, এই সারিতে আনুমানিক ${rowM(12, 12)}` }], dims: [`ফাঁকের উচ্চতা এখনো ${cm(HOLE.high)}`], cord: "সারি ১১-র ওপরে, ধনুকেও গায়ে গায়ে।", needle: "সারি ১১ ও ১২-র মাঝের খাঁজে।", direction: "একই দিকে।", hold: "ধনুকের দুই পাশে আঙুল রাখুন, সুচ থেকে ৩ সেমি দূরে। হাতের চাকা ঘুরিয়ে এগোন।", count: "১ সারি", look: "ধনুক চ্যাপ্টা হয়ে নিচে নেমে গেছে কি না।", result: "ধনুকে দুটি কর্ড পাশাপাশি জোড়া, ফাঁক খোলা আছে।", mistakes: ["miss", "gap", "handles"],
    diagrams: [draw(hole(12, "সারি ১২: ধনুকেও সেলাই চলে")), { k: "wall", wall, from: 12, to: 12 }],
  },
  {
    ...holeWall, id: "rows-14", title: "সারি ১৩ ও ১৪ দিয়ে হাতল মোটা করুন", start: "পেছনের মাঝখানের দাগ থেকে।", action: ["একই ভাবে আরও দুই সারি দিন।", `শেষে ধনুকে চারটি কর্ড হবে, চওড়া প্রায় ${cm(1.6)}।`, `মাপুন: দেয়াল ${cm(HIGH)}, ফাঁকের ওপরে ${cm(HIGH + HOLE.high)}।`],
    needs: [{ cord: "mustard", text: `মাস্টার্ড কর্ড, দুই সারিতে আনুমানিক ${rowM(13, 14)}` }, { text: "স্কেল" }], dims: [`দেয়াল ${cm(HIGH)}`, `ফাঁকের ওপরে ${cm(HIGH + HOLE.high)}`, `চারপাশ ${cm(aroundAt(wall, TRAY_ROWS))}`], cord: "প্রতি সারি আগের সারির ওপরে।", needle: "শেষ দুই সারির মাঝের খাঁজে।", direction: "একই দিকে।", hold: `তলা ${holdText(TRAY_LEAN)}, ধনুকে ধীরে।`, count: "২ সারি, মোট ১৪", look: "দুই পাশের ধনুক সমান উঁচু কি না।", result: "দুটি হাতল, প্রতিটিতে চারটি কর্ড, চার আঙুল ঢোকে।", mistakes: ["handles", "oneside", "gap"],
    diagrams: [draw(hole(TRAY_ROWS, "চার সারির হাতল")), { k: "wall", wall, from: 13, to: 14 }, frame("gather", 4)],
  },
  {
    ...holeWall, id: "hole-ends", title: "ফাঁকের চার কোণে মজবুত সেলাই দিন", start: "এক ফাঁকের ১ নম্বর দাগ থেকে।", action: ["কর্ড কাটার আগে সুচ তুলে ফাঁকের এক কোণে আনুন।", "যেখানে ধনুক দেয়াল ছেড়ে উঠেছে, সেখানে ২ সেমি জায়গায় সারি ১০ ও ১১-র খাঁজে তিনবার সেলাই দিন।", "বাকি তিন কোণেও দিন।"], dims: ["প্রতি কোণে ২ সেমি, তিনবার"], cord: "এই ধাপে নতুন কর্ড লাগে না।", needle: "সারি ১০ ও ১১-র মাঝের খাঁজে।", direction: "সামনে, পেছনে, আবার সামনে।", count: "৪ কোণ", look: "আঙুল দিয়ে ধনুক ওপরে টানুন, কোণ খুলছে কি না।", result: "চার কোণ শক্ত, ফাঁক বড় হয় না।", mistakes: ["weak"], diagrams: [draw(hole(TRAY_ROWS, "১ ও ২ নম্বর কোণে মজবুত সেলাই", true))],
  },
]);

const tray = wallSteps({ product: "gather", part: "wall", what: "ট্রের দেয়াল ও হাতের ফাঁক", wall: { ...wall, segs: [{ cord: "mustard", from: 1, to: HOLE.from }, { cord: "mustard", from: HOLE.from + 1, to: TRAY_ROWS }] }, shape: "round", angle: 75, angleText: holdText(TRAY_LEAN), src: { rise: 3, colour: 3, grow: 3, rim: 4 } })
  .filter((s) => !s.id.startsWith("wall-colour-"))
  .map(clearTilt(TRAY_LEAN, "wall"));
const cut = tray.findIndex((s) => s.id === "wall-rows-14");
const trayAll = [...tray.slice(0, cut), ...holes, ...tray.slice(cut + 1)];

const bowlFloor = roundBase({ product: "gather", part: "bowlbase", what: "ছোট বাটির তলা", base: bowlBase, frames: false, src: { start: 5, first: 5, grow: 5 } }).map(bowlWords);
const bowlSides = wallSteps({
  product: "gather", part: "bowlwall", what: "ছোট বাটির দেয়াল", wall: bowlWall, shape: "round", angle: 60, angleText: holdText(BOWL_LEAN), src: { rise: 6, colour: 6, grow: 6, rim: 6 }, rim: "short",
  stops: { 3: `বাটি ছোট, তাই প্রতি ২ সেলাই পর একটু ঘোরান। শেষে মুখ ${cm(dia)}-এর বেশি হলে পাঁচটি বাটি ট্রেতে বসবে না।` },
}).map(bowlWords).map(clearTilt(BOWL_LEAN, "bowlwall")).map((s) => ({ ...s, status: "prototype" as const }));
const repeat: Step[] = asPart({ product: "gather", part: "bowlwall", what: "ছোট বাটির দেয়াল" }, [
  {
    id: "try", title: "প্রথম বাটি ট্রেতে বসিয়ে মাপ মিলান", start: "প্রথম বাটির মুখ থেকে।", action: [`বাটির মুখ তিন দিকে মাপুন, ${cm(dia)}-এর কাছে হবে।`, "বাটিটি ট্রেতে দেয়াল ঘেঁষে বসান।", `বড় হলে পরের বাটির দেয়ালে তলা আরও খাড়া ধরুন। ছোট হলে ঠিক আছে, তবে বাকি চারটিও একই রাখুন।`], needs: [{ text: "ট্রে, প্রথম বাটি, স্কেল" }], dims: [`মুখ ${cm(dia)}`, `উচ্চতা ${cm(bowlTop.height)}`], look: "বাটির কিনারা ট্রের কিনারার নিচে থাকে কি না।", result: "প্রথম বাটির আসল মাপ খাতায় লেখা।", warning: "এই মাপ না মিলিয়ে বাকি চারটি শুরু করবেন না।", mistakes: ["leanout", "count"], diagrams: [draw(nestPlan(1, "প্রথম বাটি ট্রেতে")), draw(nestCut)], source: 6, topic: "quality", status: "prototype",
  },
  {
    id: "more", title: "একই মাপে আরও চারটি বাটি বানান", start: "প্রতিটি বাটির তলার মাঝখান থেকে।", action: ["তলা ৮ পাক, দেয়াল ৯ সারি পর্যন্ত সাদা, শেষ ২ সারি মাস্টার্ড।", "প্রতিটি শেষ হলে প্রথম বাটির পাশে রেখে উচ্চতা ও মুখ মিলান।", "একটি বানিয়ে বিরতি নিন, তারপর পরেরটি।"], needs: [{ cord: "ivory", text: `সাদা কর্ড, প্রতি বাটিতে আনুমানিক ${metres((row(/বাটির তলা/).ivory + row(/বাটির দেয়াল/).ivory) / BOWLS)}` }, { cord: "mustard", text: `মাস্টার্ড কর্ড, প্রতি বাটিতে আনুমানিক ${metres(row(/বাটির দেয়াল/).mustard / BOWLS)}` }], dims: [`মুখ ${cm(dia)}`, `উচ্চতা ${cm(bowlTop.height)}`], count: "আরও ৪টি, মোট ৫", look: "পাঁচটির মুখের পার্থক্য ০.৫ সেমির কম কি না।", result: "পাঁচটি একই মাপের বাটি, মাস্টার্ড কিনারা এক লাইনে।", mistakes: ["count", "leanout", "oneside"], diagrams: [frame("gather", 7), { k: "wall", wall: bowlWall, from: 1, to: BOWL_ROWS }], source: 7, topic: "walls", status: "prototype",
  },
]);

const join = { stage: "assembly" as const, making: "ট্রে ও বাটির সেট", topic: "quality" as const, source: 8, status: "prototype" as const };
const assembly: Step[] = [
  {
    ...join, id: "place", title: "পাঁচ বাটি ট্রেতে গোল করে সাজান", start: "ট্রের পেছনের দিকের ১ নম্বর জায়গা থেকে।", action: ["প্রথম বাটি পেছনের মাঝখানে দেয়াল ঘেঁষে রাখুন।", "ঘড়ির কাঁটার দিকে একটির পাশে একটি করে বাকি চারটি বসান।", "মাঝখানে একটু ফাঁকা থাকবে, সেটি ঠিক আছে।"], needs: [{ text: "শেষ করা ট্রে ও পাঁচটি বাটি" }], dims: [`ট্রের ভেতরে চারপাশে প্রায় ${cm(SPARE)} ফাঁকা`], direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে।", count: "৫টি বাটি", look: "কোনো বাটি অন্যটির ওপর উঠে গেছে কি না।", result: "পাঁচ বাটি সমতল বসেছে, চাপাচাপি নেই।", mistakes: ["count", "leanout"], diagrams: [draw(nestPlan(BOWLS, "বাটি বসানোর ক্রম")), frame("gather", 8)],
  },
  {
    ...join, id: "clear", title: "কিনারার উচ্চতা ও ফাঁক দেখুন", start: "ট্রের সামনের দিক থেকে।", action: ["চোখ ট্রের সমান উচ্চতায় আনুন।", "বাটির কিনারা ট্রের কিনারার চেয়ে নিচে কি না দেখুন।", "হাতের ফাঁকে আঙুল ঢুকিয়ে দেখুন বাটিতে ঠেকে কি না।"], dims: [`ট্রে ${cm(HIGH)}, বাটি ${cm(bowlTop.height)}`], look: "হাত ঢোকালে বাটি সরে যায় কি না।", result: "বাটি নিচে থাকে, হাত ঢোকে।", mistakes: ["oneside", "handles"], diagrams: [draw(nestCut), { k: "view", product: "gather", index: 2 }],
  },
  {
    ...join, id: "lift", title: "খালি সেট, তারপর আধা কেজি দিয়ে তুলে দেখুন", start: "দুই হাতল একসাথে ধরে।", action: ["দুই ফাঁকে চার আঙুল ঢুকিয়ে খালি সেট তুলুন, নামান। দশবার করুন।", "তারপর পাঁচ বাটিতে ভাগ করে মোট ০.৫ কেজি রেখে তুলুন, ৫ মিনিট ধরে রাখুন।", "ফাঁকের চার কোণ দেখুন, ফলটি খাতায় লিখুন।"], needs: [{ text: "মোট ০.৫ কেজি শুকনো জিনিস, ঘড়ি" }], dims: ["খালি ১০ বার", "০.৫ কেজি, ৫ মিনিট"], count: "১০ বার", look: "তলা মাঝখানে ঝুলে যায় কি না, কোণের সেলাই খোলে কি না।", result: "সেলাই নড়েনি, তলা মোটামুটি সমতল।", warning: "এটি পরীক্ষার মান, বহন ক্ষমতার নিশ্চয়তা নয়। গরম বা ভরা পাত্র এতে বহন করবেন না।", mistakes: ["weak", "bowl"], diagrams: [draw(hole(TRAY_ROWS, "তোলার সময় এই চার সারিতে টান পড়ে")), draw(holePlan)],
  },
];

export const gather: Product = {
  id: "gather", name: "Gather Bowl Tray Set", kind: "ট্রে ও পাঁচ বাটির সেট", groups: ["dining", "decor"], levels: ["advanced"], difficulty: "কঠিন",
  short: "হাতের ফাঁকসহ মাস্টার্ড গোল ট্রে, ভেতরে পাঁচটি ছোট সাদা বাটি।",
  size: `ট্রে ${cm(trayTop.length)}, বাটি ${cm(dia)}`, hours: hoursOf(data.cordTable, [2, 3.5]), weight: weightOf(data.cordTable), cordM: totalOf(data.cordTable), threadM: data.threadM,
  hero: { src: "/new/gather.jpg", w: 1100, h: 1000 },
  feasible: "সম্ভব মনে হয়। দুটি পরীক্ষা জরুরি: দেয়ালে হাতের ফাঁক, আর খুব ছোট বাটি সেলাই। সময় বেশি লাগবে, কারণ ছয়টি আলাদা জিনিস।",
  explain: ["ট্রে একটি নিচু গোল ঝুড়ির মতো। দুই পাশে কর্ড ধনুকের মতো তুলে হাতের ফাঁক হয়, আলাদা হাতল জোড়া দিতে হয় না।", "ভেতরে পাঁচটি একই মাপের ছোট বাটি বসে। প্রতিটি আলাদা তোলা যায়।", "বাটির কিনারা মাস্টার্ড, তাই ট্রের সাথে মেলে।"],
  features: [`ট্রের তলা ৩৬ পাক, ব্যাস ${cm(28.8)}`, `ট্রের দেয়াল ${bn(TRAY_ROWS)} সারি, উচ্চতা ${cm(HIGH)}`, `হাতের ফাঁক ২টি, ${bnr(HOLE.width)} × ${cm(HOLE.high)}`, `৫টি বাটি, মুখ ${cm(dia)}, উচ্চতা ${cm(bowlTop.height)}`, "কাঠ, চামড়া বা ধাতু নেই"],
  closeUps: [{ step: 4, label: "হাতের ফাঁক" }, { step: 6, label: "একটি ছোট বাটি" }, { step: 7, label: "পাঁচটি বাটি" }],
  measures: measures([
    M.dia("base", "ট্রের তলার ব্যাস", 28.8, 36, "উল্টো করে তলার মাঝখান দিয়ে।"),
    M.height(HIGH, TRAY_ROWS, "ট্রের দেয়ালের উচ্চতা"),
    M.dia("top", "ট্রের মুখের ব্যাস", trayTop.length, null, "মুখের এক কিনারা থেকে উল্টো কিনারা, ফাঁকের জায়গা বাদে।"), M.around(aroundAt(wall, TRAY_ROWS), "ট্রের মুখের চারপাশ"),
    { id: "hole", label: "হাতের ফাঁক", value: `${bnr(HOLE.width)} × ${cm(HOLE.high)}`, what: "দেয়ালে কর্ড ছাড়া খোলা জায়গা।", where: "দুই পাশে, সারি ১০-এর ওপরে।", tool: "স্কেল", mark: `পেছনের দাগ থেকে ফাঁকের মাঝখান ${cm(quarter)}।`, check: "দুই ফাঁক মুখোমুখি ও সমান।" },
    M.dia("bowlBase", "বাটির তলার ব্যাস", 6.4, 8, "বাটি উল্টে, মাঝখান দিয়ে।"),
    { ...M.height(bowlTop.height, BOWL_ROWS, "বাটির উচ্চতা"), id: "bowlHeight", mark: `দেয়াল হেলানো, তাই ১১ সারিতে ${cm(bowlTop.height)}।`, check: "পাঁচ বাটি একই উঁচু।" },
    { ...M.dia("bowlTop", "বাটির মুখের ব্যাস", dia, null, "মুখের এক কিনারা থেকে উল্টো কিনারা।"), check: `${cm(dia)}-এর বেশি হলে পাঁচটি ট্রেতে বসবে না।` },
  ]),
  base, walls: [{ label: "ট্রের দেয়াল", spec: wall }, { label: "বাটির দেয়াল", spec: bowlWall, part: "bowlwall", count: BOWLS }],
  cordOrder: ["ট্রের তলার ৩৬ পাক মাস্টার্ড, মাঝখান থেকে একটানা।", "একই মাস্টার্ড কর্ডে ট্রের দেয়ালের সারি ২ থেকে ১৪, ফাঁকের ধনুকসহ।", "সাদা কর্ডে প্রতি বাটির তলার ৮ পাক ও দেয়ালের সারি ৯ পর্যন্ত।", "মাস্টার্ড কর্ডে প্রতি বাটির শেষ ২ সারি।"],
  components: [
    { id: "base", name: "Tray base", nameBn: "ট্রের গোল তলা", preview: { k: "coil", base, from: 1, to: 36 }, dims: ["ব্যাস ২৮.৮ সেমি", "৩৬ পাক"], cords: [{ cord: "mustard", meters: row(/^তলা/).mustard }], start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [9, 18, 27, 36].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "wave", "notround"], inspect: ["তিন দিকে ব্যাস ২৮.৮ সেমির কাছে", "টেবিলে পুরো সমতল, না হলে বাটি টলবে"] },
    { id: "wall", name: "Tray wall with hand-holes", nameBn: "ট্রের দেয়াল ও হাতের ফাঁক", preview: { k: "part", product: "gather", index: 1 }, dims: [`উচ্চতা ${cm(HIGH)}`, `${bn(TRAY_ROWS)} সারি, এর মধ্যে নতুন ${bn(TRAY_ROWS - 1)}`, `ফাঁক ${bnr(HOLE.width)} × ${cm(HOLE.high)}, ২টি`], cords: [{ cord: "mustard", meters: row(/দেয়াল/).mustard }], start: "তলার শেষ পাকের পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: "আগের সারির ওপরে একটু বাইরে। ফাঁকের জায়গায় ধনুকের মতো উঁচু।", direction: "তলার মতোই একই দিকে।", checkpoints: [5, 10, 14].map(at(wall)), mistakes: ["fold", "leanout", "oneside", "handles", "rimstep"], inspect: ["চারপাশের মাপ টেবিলের সাথে মেলে", "দুই ফাঁক মুখোমুখি ও সমান", "ফাঁকের চার কোণ শক্ত"] },
    { id: "bowlbase", name: "Bowl bases", nameBn: "ছোট বাটির তলা", count, preview: { k: "coil", base: bowlBase, from: 1, to: 8 }, disc: bowlBase, dims: ["ব্যাস ৬.৪ সেমি", "৮ পাক"], cords: [{ cord: "ivory", meters: row(/বাটির তলা/).ivory }], start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [3, 5, 8].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "notround"], inspect: ["ব্যাস ৬.৪ সেমি", "মাঝে ফুটো নেই"] },
    { id: "bowlwall", name: "Bowl walls", nameBn: "ছোট বাটির দেয়াল", count, preview: { k: "part", product: "gather", index: 4 }, dims: [`উচ্চতা ${cm(bowlTop.height)}`, `মুখ ${cm(dia)}`, "১১ সারি, শেষ ২ সারি মাস্টার্ড"], cords: [{ cord: "ivory", meters: row(/বাটির দেয়াল/).ivory }, { cord: "mustard", meters: row(/বাটির দেয়াল/).mustard }], start: "বাটির তলার শেষ পাক থেকে, কর্ড না কেটে।", position: "প্রতি সারি আগের সারির ওপরে একটু বাইরে।", direction: "তলার মতোই একই দিকে।", checkpoints: [5, 9, 11].map(at(bowlWall)), mistakes: ["fold", "leanout", "leanin", "count"], inspect: [`পাঁচটির মুখ ${cm(dia)}-এর কাছে`, "পাঁচটি একই উঁচু", "মাস্টার্ড কিনারা ঠিক ২ সারি"] },
  ],
  assemblyNote: "ট্রে ও বাটি একসাথে সেলাই হয় না। বাটিগুলো ট্রেতে শুধু বসানো থাকে। তাই এই পর্বে মাপ মেলে কি না আর হাতল শক্ত কি না, সেটিই দেখা হয়।",
  tools: [{ id: "mark", title: "রঙিন সুতা বা ৮টি পিন", detail: "হাতের ফাঁকের দাগের জন্য" }, { id: "liner", title: "গোল কাগজ বা ছোট পাত্র", detail: "খোলা খাবার রাখতে চাইলে বাটির ভেতরে দেবেন" }],
  palettes: gatherPalettes,
  origin: {
    photo: { src: "/new/ref/gather.webp", w: 720, h: 720 },
    seen: ["নিচু গোল ট্রে, দুই পাশে দেয়ালে কাটা হাতের ফাঁক।", "ভেতরে পাঁচটি একই রকম ছোট বাটি।", "ট্রের তলায় মসৃণ, কাঠের মতো একটি পাত।", "ট্রে ও বাটির কিনারায় ছোট চামড়ার ফিতা।"],
    changed: ["পাটের রঙের জায়গায় মাস্টার্ড ট্রে ও সাদা বাটি।", "কাঠের মতো পাতটি বাদ, তলা কর্ডের কয়েল। তাই তলা ছবির চেয়ে নরম হবে।", "চামড়ার ফিতা বাদ, তার বদলে বাটিতে দুই সারি মাস্টার্ড কিনারা।"],
    unknown: ["আসল মাপ।", "তলার পাতটি ঠিক কী দিয়ে তৈরি ও কীভাবে আটকানো।", "হাতের ফাঁকের কোণ কীভাবে মজবুত করা।"],
  },
  steps: fresh([
    ...cordSteps("gather", ["mustard", "ivory"], "ট্রে পুরো মাস্টার্ড, বাটি সাদা। বাটির কিনারার জন্য কিছু মাস্টার্ড আলাদা রাখুন।", { mustard: "ট্রের তলা ও দেয়াল একটানা, তারপর পাঁচ বাটির কিনারা।", ivory: "পাঁচটি বাটি, একটি একটি করে।" }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([{
      id: "arch", title: "ছোট টুকরায় একটি হাতের ফাঁক বানান", making: "হাতের ফাঁকের নমুনা", start: "ছয় সারির সোজা টুকরার এক মাথা থেকে।", action: ["ছয় সারির টুকরায় ১২ সেমি দূরে দুটি দাগ দিন।", "নতুন কর্ড প্রথম দাগ পর্যন্ত সেলাই করুন, দাগের মাঝে ২.৫ সেমি উঁচু ধনুক রাখুন, দ্বিতীয় দাগ থেকে আবার সেলাই করুন।", "তার ওপর আরও তিন সারি একটানা দিন, আঙুল ঢুকিয়ে টানুন।"], needs: [{ text: "ছয় সারির টুকরা, ২০ সেমি লম্বা, আর যেকোনো রঙের ১.২ মিটার কর্ড" }, { text: "স্কেল, ৪টি পিন" }], dims: [`ফাঁক ${bnr(HOLE.width)} × ${cm(HOLE.high)}`, `ধনুকের কর্ড প্রায় ${cm(HOLE.width + EXTRA)}`], cord: "দাগের বাইরে গায়ে গায়ে, দাগের মাঝে উঁচু।", needle: "দাগের বাইরে খাঁজে, ধনুকে শুধু দ্বিতীয় সারি থেকে।", direction: "এক মাথা থেকে অন্য মাথা।", hold: "ধনুকের জায়গায় চাকা হাতে ঘুরিয়ে।", count: "৪ সারি", look: "ধনুক চ্যাপ্টা হয়ে যায় কি না, কোণ খোলে কি না।", result: "চার আঙুল ঢোকে, টানলে কোণ খোলে না।", warning: "নমুনা ঠিক না হলে ট্রের ফাঁক করবেন না। তখন ফাঁক ছাড়া সাধারণ দেয়াল দিন, ট্রে দুই হাতে নিচ থেকে ধরবেন।", mistakes: ["weak", "gap", "handles"], diagrams: [draw(hole(TRAY_ROWS, "নমুনার ধনুক")), draw(hole(11, "প্রথম সারি: ধনুকের নিচে সেলাই নেই"))], topic: "walls", status: "prototype",
    }]),
    ...roundBase({ product: "gather", part: "base", what: "ট্রের গোল তলা", base, size: 7, src: { start: 1, first: 1, grow: 2 } }),
    ...trayAll,
    ...bowlFloor,
    ...bowlSides,
    ...repeat,
    ...assembly,
    ...finishSteps({
      source: 8, shape: [ironStep("ট্রের তলা", 8), {
        id: "shape", title: "পাঁচ বাটির মুখ হাতে গোল করুন", making: "শেষ যত্ন", action: ["দুই বুড়ো আঙুল ভেতরে দিয়ে মুখ আলতো বাইরে চাপুন, বাটি ঘোরান।", "পাঁচটি পাশাপাশি রেখে মিলান।"], dims: [`মুখ ${cm(dia)}`], hold: "দুই হাতে, আলতো চাপ।", count: "৫টি বাটি", look: "কোনোটি লম্বাটে হয়ে গেছে কি না।", result: "পাঁচটি মুখ একই রকম গোল।", mistakes: ["notround"], diagrams: [frame("gather", 7)], source: 7, topic: "quality", status: "prototype",
      }],
      symmetry: { title: "ট্রে, ফাঁক ও বাটি মিলান", action: ["ট্রের মুখ তিন দিকে মাপুন।", "দুই ফাঁকের চওড়া ও উচ্চতা মাপুন।", "পাঁচ বাটির উচ্চতা মাপুন।"], dims: [`ট্রের মুখ ${cm(trayTop.length)}`, `ফাঁক ${bnr(HOLE.width)} × ${cm(HOLE.high)}`, `বাটি ${cm(bowlTop.height)}`], diagram: { k: "view", product: "gather", index: 3 }, result: "দুই ফাঁক সমান, পাঁচ বাটির পার্থক্য ০.৫ সেমির কম।", mistakes: ["notround", "handles", "oneside"] },
    }),
  ]),
  extraChecks: [
    { id: "holes", title: "দুই হাতের ফাঁক মুখোমুখি", detail: `দুটিই ${bnr(HOLE.width)} × ${cm(HOLE.high)}` },
    { id: "nest", title: "পাঁচ বাটি একসাথে ট্রেতে বসে", detail: "কোনোটি অন্যটির ওপর ওঠে না" },
    { id: "same", title: "পাঁচ বাটি একই মাপের", detail: "উচ্চতা ও মুখের পার্থক্য ০.৫ সেমির কম" },
  ],
};
