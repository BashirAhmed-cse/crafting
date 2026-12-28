import { bn, bnr, cm, metres } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import { asPart, frame, rimSteps, roundBase, scene, sym, wallSteps } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { fresh } from "../new/adapt";
import { arch, BELLY, HIGH, lean, LID, lid, lidCut, LOOP, loopFlat, loopPlan, loopSide, MOUTH, orb as data, orbBase as base, orbPalettes, orbWall as wall, RING, ringCm, ringPlan, ROWS, TOP } from "../new/orb";
import { draw } from "../new/draw";
import { holdText, roundedWall } from "../new/round";
import { hoursOf, totalOf, weightOf } from "../new/spec";
import type { Product, Step } from "../types";

const row = (part: RegExp) => data.cordTable.find((r) => part.test(r.part))!;
const at = (n: number) => `সারি ${bn(n)}: উচ্চতা ${cm(heightAt(wall, n))}, চারপাশ ${cm(aroundAt(wall, n))}`;
const wide = cm(LOOP.rows * 0.4);
const proto = { status: "prototype" as const };

/** The lid is a second flat coil, so the shared steps must not call it the base. */
const lidWords = (s: Step): Step => JSON.parse(JSON.stringify(s).replaceAll("তলা শেষ", "ঢাকনা শেষ").replaceAll("তলার", "ঢাকনার").replaceAll("তলা ", "ঢাকনা "));

const loop: Step[] = asPart({ product: "orb", part: "loop", what: "ঢাকনার লুপ" }, [
  {
    ...proto, source: 7, topic: "handles", id: "row1", title: `${cm(LOOP.len)} মেপে প্রথম দুই সারি জোড়া দিন`, start: "ফালির বাঁ মাথা থেকে।",
    action: [`মাস্টার্ড কর্ড সোজা রেখে ${cm(LOOP.len)} মেপে দাগ দিন।`, "দাগে কর্ড ঘুরিয়ে প্রথম সারির গায়ে ফিরিয়ে আনুন, কাটবেন না।", "মাঝের খাঁজে জিগজ্যাগ দিন। দুই মাথায় ১ সেমি পেছনে, আবার সামনে।"],
    needs: [{ cord: "mustard", text: `মাস্টার্ড কর্ড, পুরো লুপে আনুমানিক ${metres(row(/লুপ/).mustard)}` }, { text: "স্কেল, ৩টি পিন" }], dims: [`লম্বা ${cm(LOOP.len)}`, "দুই সারিতে চওড়া ০.৮ সেমি"], cord: "দুই কর্ড সোজা, গায়ে গায়ে, টেবিলের ওপর।", needle: "দুই কর্ডের মাঝের খাঁজে।", direction: "এক মাথা থেকে অন্য মাথা।", hold: "সোজা অংশে শুধু ধরে রাখুন, মেশিন নিজে টানবে।", count: `২ সারি, মোট ${bn(LOOP.rows)} সারির মধ্যে`, look: "কর্ড টেনে লম্বা করে মাপেননি তো।", result: "সোজা একটি জোড়া সারি।", mistakes: ["miss", "gap"], diagrams: [draw(loopFlat(2)), sym("strap")],
  },
  {
    ...proto, source: 7, topic: "handles", id: "rows", title: "কাজ উল্টে সারি ৩ ও ৪ যোগ করুন", start: "যে মাথায় সারি ২ শেষ হয়েছে।",
    action: ["সারি শেষে সুচ ও ফুট তুলে ফালিটি উল্টে দিন, যেন নতুন কর্ড আবার ডানে পড়ে।", "সারি ৩ সেলাই করুন, আবার উল্টান, সারি ৪ সেলাই করুন।", "কর্ড কেটে শেষ মাথা ফালির মাথায় মিলিয়ে দিন।"],
    needs: [{ cord: "mustard", text: "একই মাস্টার্ড কর্ড" }, { text: "কাঁচি" }], dims: [`পুরো ফালি ${bnr(LOOP.len)} × ${wide}`], cord: "নতুন কর্ড আগের সারির গায়ে, ফুটের ডান পাশে।", needle: "শেষ দুই সারির মাঝের খাঁজে।", direction: "একবার যাওয়া, একবার ফেরা।", hold: "প্রতি সারির মাথায় হাতের চাকা ঘুরিয়ে থামুন।", count: "২ সারি, মোট ৪", look: "ফালি পাক খাচ্ছে কি না।", result: `সোজা ফালি, চওড়া ${wide}।`, mistakes: ["twist", "gap"], diagrams: [draw(loopFlat()), sym("handle")],
  },
  {
    ...proto, source: 7, topic: "edges", id: "ends", title: "দুই মাথা ঘন জিগজ্যাগে আটকান", start: "ফালির এক মাথার কোণ থেকে।",
    action: ["মাথা থেকে ০.৩ সেমি ভেতরে আড়াআড়ি ঘন জিগজ্যাগ দিন।", "একই জায়গায় ফিরে আসুন।", "অন্য মাথায় একই ভাবে করুন, আলগা সুতা কাটুন।"], dims: ["মাথা থেকে ০.৩ সেমি ভেতরে", `সেলাই ${wide}, দুইবার`], needle: "চারটি কর্ডের ওপর দিয়ে আড়াআড়ি।", direction: "এক পাশ থেকে অন্য পাশ, আবার ফিরে।", count: "২ মাথা", look: "কাটা মাথাগুলো সেলাইয়ে ধরা পড়েছে কি না।", result: "মাথা খোলে না, আঁশ বেরিয়ে নেই।", mistakes: ["miss", "weak"], diagrams: [draw({ ...loopFlat(), caption: "দুই মাথায় আড়াআড়ি ঘন সেলাই", inner: loopFlat().inner + [-LOOP.len / 2 + 0.5, LOOP.len / 2 - 0.5].map((x) => `<path d="M${x} 0.1${Array.from({ length: 9 }, (_, i) => `L${x + (i % 2 ? 0.25 : -0.25)} ${-0.2 * i}`).join("")}" fill="none" stroke="#12303f" stroke-width="0.1"/>`).join("") })],
  },
]);

const join = { stage: "assembly" as const, source: 7, status: "prototype" as const };
const loopJoin = { ...join, making: "ঢাকনায় লুপ বসানো", topic: "handles" as const };
const ringJoin = { ...join, making: "ঢাকনার নিচে রিং বসানো", topic: "joining" as const, source: 8 };
const assembly: Step[] = [
  {
    ...loopJoin, id: "attach-mark", title: "ঢাকনার মাঝখানে লুপের জায়গা দাগ দিন", start: "ঢাকনার ঠিক মাঝখান থেকে।", action: ["ঢাকনার ভালো পিঠ ওপরে রাখুন। এই পিঠই বাইরে থাকবে।", "মাঝখান দিয়ে সোজা একটি দাগ দিন।", `মাঝখান থেকে দুই দিকে ${cm(LOOP.gap / 2)} করে দাগ দিন। সেখান থেকে বাইরে ${cm(LOOP.foot)} পর্যন্ত লুপের মাথা বসবে।`],
    needs: [{ text: "স্কেল, পিন বা রঙিন সুতা" }], dims: [`দুই মাথার মাঝে ফাঁক ${cm(LOOP.gap)}`, `প্রতি মাথা ${bnr(LOOP.foot)} × ${wide}`], look: "দুই দাগ মাঝখান থেকে সমান দূরে কি না।", result: "মাঝখানের দুই পাশে দুটি সমান ঘর।", mistakes: ["handles"], diagrams: [draw(loopPlan(0))],
  },
  {
    ...loopJoin, id: "attach-pin", title: "লুপের দুই মাথা পিন দিয়ে আটকান", start: "১ নম্বর ঘর থেকে।", action: ["ফালির এক মাথা ১ নম্বর ঘরে রাখুন, পিন দিন।", "ফালিটি পাক না খাইয়ে ওপরে তুলে অন্য মাথা ২ নম্বর ঘরে আনুন, পিন দিন।", "লুপের নিচে দুই আঙুল ঢুকিয়ে দেখুন।"],
    needs: [{ text: "ঢাকনা, মাস্টার্ড লুপ, ৪টি পিন" }], dims: [`লুপের উচ্চতা প্রায় ${cm(arch.high)}`], cord: "মাথা দুটির কর্ড একই দিকে সোজা।", look: "লুপ পাশ থেকে সোজা দাঁড়ায় কি না।", result: "আঙুল সহজে ঢোকে, লুপ মাঝখানে।", mistakes: ["twist", "handles"], diagrams: [draw(loopSide), draw(loopPlan(1))],
  },
  {
    ...loopJoin, id: "attach-sew", title: "প্রতি মাথায় চারকোনা ঘর ও ক্রস সেলাই করুন", start: "১ নম্বর মাথার বাইরের কোণ থেকে।", action: ["ঢাকনা টেবিলে সমতল রাখুন, লুপটি হাত দিয়ে অন্য দিকে কাত করে ধরুন।", "হাতের চাকা এক পাক ঘুরিয়ে দেখুন সুচ দুই স্তর ভেদ করে কি না।", "পিন খুলে চার পাশ ঘুরে ঘর, তারপর ভেতরে ক্রস সেলাই করুন। অন্য মাথায় একই ভাবে করুন।"],
    needs: [{ text: "মেশিন, সেলাই সুতা" }], dims: ["দুই স্তর, প্রায় ০.৮ সেমি", `ঘর প্রায় ১.৮ × ১.১ সেমি`], needle: "লুপের মাথা ও ঢাকনা, দুই স্তরের ভেতর দিয়ে।", direction: "এক কোণ থেকে চার পাশ ঘুরে সেই কোণে, তারপর কোনাকুনি দুইবার।", hold: "এক হাতে ঢাকনা, অন্য হাতে লুপ সরিয়ে রাখুন। চাকা ঘুরিয়ে ধীরে।", count: "২ মাথা", look: "নিচের পিঠে ঘর ও ক্রস দুটোই এসেছে কি না।", result: "লুপ দুই মাথায় শক্ত, ঢাকনা কুঁচকে যায়নি।",
    warning: "ফুট দুই স্তরে না নামলে জোর করবেন না। তখন মোটা হাতের সুচে শক্ত সুতা দিয়ে একই ঘর সেলাই করুন।", mistakes: ["weak", "foot"], diagrams: [draw(loopPlan(2)), sym("box"), frame("orb", 7)],
  },
  {
    ...loopJoin, id: "attach-lift", title: "লুপ ধরে শুধু ঢাকনা দশবার তুলুন", start: "লুপের ঠিক মাঝখান ধরে।", action: ["লুপ ধরে ঢাকনা তুলুন, নামান। দশবার করুন।", "তারপর দুই মাথার সেলাই দেখুন।"], count: "১০ বার", look: "মাথা সরে গেছে কি না, ঢাকনা মাঝখানে উঁচু হয়ে গেছে কি না।", result: "সেলাই একই রকম আছে।", warning: "লুপ ধরে পুরো ঝুড়ি তুলবেন না।", mistakes: ["weak"], diagrams: [draw(loopSide)],
  },
  {
    ...ringJoin, id: "ring-measure", title: "মুখের ভেতরের মাপ নিন", start: "মুখের এক পাশের ভেতরের কিনারা থেকে।", action: ["ঝুড়ির মুখের ভেতরের ব্যাস তিন দিকে মাপুন।", `সবচেয়ে ছোট মাপ থেকে ১ সেমি বাদ দিন। নকশা অনুযায়ী রিং হবে ${cm(RING)}।`, "আপনার মাপ আলাদা হলে আপনার মাপই ধরুন।"], needs: [{ text: "স্কেল, কাগজ, কলম" }], dims: [`মুখের ভেতর প্রায় ${cm(MOUTH - 0.8)}`, `রিং-এর বাইরের মাপ ${cm(RING)}`], look: "তিন মাপের পার্থক্য কত।", result: "রিং-এর মাপ লেখা আছে।", mistakes: ["notround"], diagrams: [draw(lidCut)],
  },
  {
    ...ringJoin, id: "ring-pin", title: "ঢাকনার নিচে রিং বসিয়ে পিন দিন", start: "ঢাকনার নিচের পিঠের পেছন দিক থেকে।", action: ["ঢাকনা উল্টে রাখুন, লুপ যেন চেপে না যায়, নিচে ভাঁজ করা তোয়ালে দিন।", `মাঝখান থেকে ${cm(RING / 2)} দূরে আটটি দাগ দিন।`, `সাদা কর্ড ${cm(ringCm)} কেটে দাগ ধরে গোল করে বসান। দুই মাথা মুখোমুখি মিলবে।`],
    needs: [{ cord: "ivory", text: `সাদা কর্ড, আনুমানিক ${cm(ringCm)}` }, { text: "৮টি পিন, স্কেল, তোয়ালে" }], dims: [`রিং-এর বাইরের মাপ ${cm(RING)}`, `কর্ড ${cm(ringCm)}`], cord: "একটি কর্ড, দাগের ঠিক ভেতরে। দুই মাথা ঠেকে থাকবে, একটির ওপর আরেকটি নয়।", direction: "ঘুরে আবার শুরুর জায়গায়।", count: "১ পাক, ৮টি পিন", look: "রিং ঢাকনার ঠিক মাঝখানে কি না। কিনারা থেকে চার দিকে সমান দূরে হবে।", result: "গোল একটি রিং, পিনে আটকানো।", mistakes: ["notround", "count"], diagrams: [draw(ringPlan())],
  },
  {
    ...ringJoin, id: "ring-needle", title: "মোটা হাতের সুচে দুই ফালি সুতা পরান", start: "সুতার এক মাথা থেকে।", action: ["মোটা হাতের সুচে শক্ত সাদা সুতা পরান।", "সুতা দুই ফালি করে মাথায় গিঁট দিন।"], needs: [{ text: "মোটা হাতের সুচ, থিম্বল, শক্ত সাদা সুতা" }], look: "সুচ কর্ড ভেদ করতে পারে কি না।", result: "হাতের সেলাইয়ের জন্য সুচ তৈরি।", mistakes: ["weak"], diagrams: [scene("handNeedle")],
  },
  {
    ...ringJoin, id: "ring-sew", title: "রিং হাতে সেলাই করে আটকান", start: "রিং-এর দুই মাথা যেখানে মিলেছে।", action: ["ঢাকনার একটি কর্ডের নিচ দিয়ে সুচ নিন, তারপর রিং-এর কর্ডের ভেতর দিয়ে তুলুন।", "প্রতি ১ সেমিতে একটি ফোঁড় দিয়ে পুরো রিং ঘুরে আসুন।", "শুরুর জায়গায় তিনটি বাড়তি ফোঁড় দিয়ে গিঁট দিন।"],
    needs: [{ text: "শক্ত সাদা সুতা, দুই ফালি" }], dims: ["ফোঁড় প্রতি ১ সেমি"], needle: "ঢাকনার কর্ডের ভেতর দিয়ে। ওপরের পিঠে যেন সুতা না দেখা যায়।", direction: "একই দিকে পুরো এক পাক।", hold: "ফোঁড় খুব টানবেন না, ঢাকনা কুঁচকে যাবে।", count: "প্রায় ৬০ ফোঁড়", look: "ঢাকনা উল্টে দেখুন, ওপরে সুতা দেখা যায় কি না।", result: "রিং শক্ত, ঢাকনা এখনো সমতল।", mistakes: ["weak", "bowl"], diagrams: [draw(ringPlan(true))],
  },
  {
    ...ringJoin, id: "lid-fit", title: "ঢাকনা বসিয়ে হালকা ঠেলে দেখুন", start: "মুখের পেছনের দিক থেকে।", action: ["ঢাকনা মুখের ওপর নামান, রিং যেন মুখের ভেতরে ঢোকে।", "আঙুলে চার দিক থেকে আস্তে ঠেলুন।", "আটকে গেলে রিং ছোট করতে হবে, বেশি নড়লে বড়।"], dims: [`ঢাকনা মুখের চেয়ে চারপাশে প্রায় ${cm((LID - MOUTH) / 2)} বড়`], look: "কোনো পাশে ঢাকনা ভেসে আছে কি না।", result: "ঢাকনা মুখে সমান বসে, ঠেললে পড়ে যায় না।", mistakes: ["notround", "oneside"], diagrams: [draw(lidCut), frame("orb", 8)], topic: "quality",
  },
];

export const orb: Product = {
  id: "orb", name: "Orb Lidded Basket", kind: "ঢাকনাসহ গোল ঝুড়ি", groups: ["storage", "decor"], levels: ["advanced"], difficulty: "কঠিন",
  short: "পেট ফোলা সাদা ঝুড়ি, সমতল ঢাকনা, মাঝে ছোট মাস্টার্ড লুপ।",
  size: `পেট ${cm(BELLY.width)}, উচ্চতা ${cm(HIGH)}`, hours: hoursOf(data.cordTable, [1, 2]), weight: weightOf(data.cordTable), cordM: totalOf(data.cordTable), threadM: data.threadM,
  hero: { src: "/new/orb.jpg", w: 1100, h: 1000 },
  feasible: "সম্ভব মনে হয়, তবে সহজ নয়। দেয়াল আগে বাইরে, পরে ভেতরে ঘোরে। আগে Halo বা Haven বানিয়ে হাত পাকান।",
  explain: ["ছোট গোল তলা থেকে দেয়াল বাটির মতো বাইরে ছড়ায়, মাঝখানে সবচেয়ে চওড়া হয়, তারপর মুখের দিকে ভেতরে ফিরে আসে।", "ঢাকনা আলাদা একটি সমতল গোল। নিচে একটি কর্ডের রিং আছে, সেটি মুখের ভেতরে বসে ঢাকনাকে ধরে রাখে।", "চামড়ার লুপের বদলে মাস্টার্ড কর্ডের চার সারির ছোট ফালি।"],
  features: [`তলা ২২ পাক, ব্যাস ${cm(17.6)}`, `দেয়াল ${bn(ROWS)} সারি, উচ্চতা ${cm(HIGH)}`, `সবচেয়ে চওড়া ${cm(BELLY.width)}, মুখ ${cm(MOUTH)}`, `ঢাকনা ৩১ পাক, ব্যাস ${cm(LID)}`, "লুপ ও রিং কর্ডের, চামড়া বা ধাতু নেই"],
  closeUps: [{ step: 4, label: "পেট সবচেয়ে চওড়া" }, { step: 5, label: "মুখ ভেতরে ঘোরে" }, { step: 7, label: "ঢাকনার লুপ" }],
  measures: measures([
    M.dia("base", "তলার ব্যাস", 17.6, 22, "উল্টো করে তলার মাঝখান দিয়ে।"),
    { ...M.height(HIGH, ROWS, "দেয়ালের উচ্চতা"), mark: `দেয়াল বাঁকা, তাই ১০ সারিতে ৪ সেমি বাড়ে না। টেবিল দেখে মিলান। মোট ${bn(ROWS)} সারি।` },
    { ...M.dia("belly", "সবচেয়ে চওড়া জায়গা", BELLY.width, null, `টেবিল থেকে প্রায় ${cm(BELLY.height)} ওপরে।`), mark: `প্রায় ${bn(30)} নম্বর সারিতে। এখান থেকে দেয়াল ভেতরে ঘোরে।` },
    { ...M.around(aroundAt(wall, 30), "পেটের চারপাশ"), id: "bellyAround", where: "সবচেয়ে চওড়া জায়গায়, ফিতা এক পাক ঘুরিয়ে।" },
    M.dia("top", "মুখের ব্যাস", MOUTH, null, "মুখের এক কিনারা থেকে উল্টো কিনারা।"), M.around(aroundAt(wall, ROWS)),
    M.dia("lid", "ঢাকনার ব্যাস", LID, 31, "ঢাকনা টেবিলে রেখে, মাঝখান দিয়ে।"),
    { ...M.dia("ring", "ঢাকনার নিচের রিং", RING, null, "রিং-এর এক বাইরের কিনারা থেকে উল্টো কিনারা।"), mark: "মুখের ভেতরের মাপ থেকে ১ সেমি ছোট।", check: "আগে আপনার ঝুড়ির মুখ মাপুন, তারপর রিং কাটুন।" },
    { id: "loop", label: "লুপের ফালি", value: `${bnr(LOOP.len)} × ${wide}`, what: "ঢাকনার লুপ, সমতল অবস্থায়।", where: "সেলাই করে বসানোর আগে, টেবিলে।", tool: "স্কেল", mark: `দুই মাথার ${cm(LOOP.foot)} করে ঢাকনায় বসে, বাকিটা ওপরে।`, check: `বসানোর পর উচ্চতা প্রায় ${cm(arch.high)}।` },
  ]),
  base, walls: [{ label: "দেয়াল", spec: wall }],
  cordOrder: ["তলার ২২ পাক সাদা, মাঝখান থেকে একটানা।", `একই সাদা কর্ডে দেয়ালের সারি ২ থেকে ${bn(ROWS)}।`, "আলাদা সাদা কর্ডে ঢাকনার ৩১ পাক।", "মাস্টার্ড কর্ডে লুপের ৪ সারি।", "সবশেষে ঢাকনার নিচের রিং, এক টুকরা সাদা কর্ড।"],
  components: [
    { id: "base", name: "Base", nameBn: "গোল তলা", preview: { k: "coil", base, from: 1, to: 22 }, dims: ["ব্যাস ১৭.৬ সেমি", "২২ পাক"], cords: [{ cord: "ivory", meters: row(/^তলা/).ivory }], start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [6, 12, 18, 22].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "wave", "notround"], inspect: ["তিন দিকে ব্যাস ১৭.৬ সেমির কাছে", "টেবিলে সমতল"] },
    { id: "wall", name: "Rounded wall", nameBn: "পেট ফোলা দেয়াল", preview: { k: "part", product: "orb", index: 1 }, dims: [`উচ্চতা ${cm(HIGH)}`, `${bn(ROWS)} সারি, এর মধ্যে নতুন ${bn(ROWS - 1)}`, `সবচেয়ে চওড়া ${cm(BELLY.width)}`], cords: [{ cord: "ivory", meters: row(/দেয়াল/).ivory }], start: "তলার শেষ পাকের পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: "সারি ৩০ পর্যন্ত আগের সারির ওপরে একটু বাইরে, তারপর একটু ভেতরে।", direction: "তলার মতোই একই দিকে।", checkpoints: [10, 20, 30, 40, 50].map(at), mistakes: ["fold", "leanout", "leanin", "oneside", "rimstep"], inspect: ["চারপাশের মাপ টেবিলের সাথে মেলে, পার্থক্য ২ সেমির কম", "পেট চারদিকে সমান গোল", "মুখ গোল, ঢেউ নেই"] },
    { id: "lid", name: "Lid", nameBn: "সমতল ঢাকনা", preview: { k: "coil", base: lid, from: 1, to: 31 }, disc: lid, dims: [`ব্যাস ${cm(LID)}`, "৩১ পাক"], cords: [{ cord: "ivory", meters: row(/^ঢাকনা$/).ivory }], start: "ঠিক মাঝখান থেকে, নতুন কর্ডে।", position: "প্রতিটি পাক আগের পাকের গায়ে, পুরো সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [10, 20, 31].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["bowl", "wave", "notround", "rimstep"], inspect: ["টেবিলে পুরো সমতল", `মুখের চেয়ে চারপাশে প্রায় ${cm((LID - MOUTH) / 2)} বড়`] },
    { id: "loop", name: "Lid loop", nameBn: "ঢাকনার লুপ", preview: draw(loopFlat()), dims: [`${bnr(LOOP.len)} × ${wide}`, "৪ সারি"], cords: [{ cord: "mustard", meters: row(/লুপ/).mustard }], start: "ফালির বাঁ মাথা থেকে।", position: "সোজা সারি, একটির পাশে একটি।", direction: "এক সারি যায়, পরের সারি ফেরে।", checkpoints: ["২ সারি: চওড়া ০.৮ সেমি", `৪ সারি: চওড়া ${wide}`], mistakes: ["twist", "gap", "weak"], inspect: [`লম্বা ${cm(LOOP.len)}`, "দুই মাথা ঘন সেলাইয়ে আটকানো"] },
  ],
  assemblyNote: "আগে লুপ ঢাকনায়, তারপর ঢাকনার নিচে রিং, সবশেষে ঢাকনা মুখে বসিয়ে দেখা। ঝুড়ির মুখ মাপার আগে রিং কাটবেন না।",
  tools: [{ id: "hand", title: "মোটা হাতের সুচ ও থিম্বল", detail: "ঢাকনার নিচের রিং বসানোর জন্য" }, { id: "towel", title: "ভাঁজ করা তোয়ালে", detail: "ঢাকনা উল্টে সেলাইয়ের সময় লুপ বাঁচাতে" }],
  palettes: orbPalettes,
  origin: {
    photo: { src: "/new/ref/orb.webp", w: 720, h: 900 },
    seen: ["একরঙা সাদা গোল ঝুড়ি, মাঝখানে ফোলা, মুখের দিকে সরু।", "সমতল গোল ঢাকনা, মুখের চেয়ে একটু বড়।", "ঢাকনায় চামড়ার লুপ, ধাতুর বোতামে আটকানো।", "মুখের পাশে চামড়ার লেবেল।"],
    changed: ["চামড়ার লুপ ও ধাতুর বোতামের বদলে মাস্টার্ড কর্ডের লুপ, দুই মাথা ঢাকনায় সেলাই করা।", "চামড়ার লেবেল বাদ।", "ঢাকনার নিচে কর্ডের একটি রিং যোগ করা হয়েছে, যেন ঢাকনা সরে না যায়।"],
    unknown: ["আসল মাপ।", "ঢাকনার নিচের দিক। তাই ছবির ঢাকনা কীভাবে আটকে থাকে তা জানা যায় না।", "ভেতরে কাপড় আছে কি না। ভেতরটা ছবিতে কালো দেখায়।"],
  },
  steps: fresh([
    ...cordSteps("orb", ["ivory", "mustard"], "ঝুড়ি ও ঢাকনা দুটোই সাদা, তাই সাদা কর্ড সবচেয়ে বেশি লাগবে।", { ivory: "তলা ও দেয়াল একটানা, তারপর আলাদা ঢাকনা, শেষে রিং।", mustard: "শুধু ঢাকনার লুপ।" }),
    ...machineSteps({ double: true }),
    ...techniqueSteps([{
      id: "bowl", title: "ছোট বাটি বানিয়ে কোণ বদলানো শিখুন", making: "ফোলা দেয়ালের নমুনা", start: "৬ পাকের ছোট গোলটির কিনারা থেকে।", action: ["অনুশীলনের ৬ পাকের গোলটি নিন, আরও ৪ পাক দিন।", "তলা প্রায় ৪৫° তুলে ৪ সারি দিন। দেয়াল বাইরে ছড়াবে।", "তারপর তলা প্রায় ৯০°, শেষে ১১০° তুলে ৪ সারি করে দিন। দেয়াল ভেতরে ফিরবে।"], needs: [{ text: "যেকোনো রঙের কর্ড, আনুমানিক ৬ মিটার" }, { text: "ফিতা" }], dims: ["১০ পাকে তলা ৮ সেমি", "৪ সারি বাইরে, ৪ সারি খাড়া, ৪ সারি ভেতরে"], cord: "নতুন কর্ড আগের সারির ওপরে, টানবেন না।", needle: "দুই সারির মাঝের খাঁজে।", direction: "সব সময় একই দিকে।", hold: "বাঁ হাতে তলা, কোণ ধীরে বদলান।", count: "১২ সারি", look: "প্রতি ৪ সারি পর চারপাশ মাপুন, প্রথমে বাড়ে, পরে কমে কি না।", result: "ছোট একটি গোল পেটের বাটি, ভাঁজ নেই।", warning: "এই নমুনায় কোণ বদলানো না বুঝলে বড় ঝুড়ি শুরু করবেন না।", mistakes: ["fold", "leanin", "leanout"], diagrams: [scene("tilt", { angle: 45, wall: 0 }), scene("tilt", { angle: 110, wall: 1 })], topic: "walls", status: "prototype",
    }]),
    ...roundBase({ product: "orb", part: "base", what: "ঝুড়ির গোল তলা", base, size: 6, src: { start: 1, first: 1, grow: 2 } }),
    ...roundedWall(wallSteps({
      product: "orb", part: "wall", what: "পেট ফোলা দেয়াল", wall, shape: "round", angle: 40, angleText: holdText(lean(2)), src: { rise: 3, colour: 4, grow: 5, rim: 5 },
      growAngle: (from, to) => `ধীরে ধীরে ${holdText(lean(from)).replace(/ \(.*/, "")} থেকে ${holdText(lean(to))}`,
      stops: { 7: `চারপাশ মাপা এখানে সবচেয়ে জরুরি। সারি ১০ শেষে ${cm(aroundAt(wall, 10))}-এর কম হলে তলা আরও শুইয়ে ধরুন, বেশি হলে আরও তুলুন।`, 35: "এখন দেয়াল ভেতরে ঘুরছে। কর্ড হালকা টান রাখুন, তবে জোরে টানবেন না।", 45: `মুখ ${cm(MOUTH)}-এর চেয়ে ছোট হলে ঢাকনা অনেক বড় দেখাবে, বড় হলে ঢাকনা ভেতরে পড়ে যেতে পারে। প্রতি ৫ সারিতে মাপুন।` },
    }), wall, lean).map((s) => (s.id === "wall-belly" ? { ...s, source: 4, diagrams: [...s.diagrams, frame("orb", 4)] } : s)),
    ...[...roundBase({ product: "orb", part: "lid", what: "সমতল ঢাকনা", base: lid, size: 7, frames: false, src: { start: 6, first: 6, grow: 6 } }), ...asPart({ product: "orb", part: "lid", what: "সমতল ঢাকনা" }, rimSteps("ivory", 6, "full", "ঢাকনার", "আগের পাকের", frame("orb", 6)))].map(lidWords),
    ...loop,
    ...assembly,
    ...finishSteps({
      source: 8, shape: [ironStep("ঢাকনা", 8), {
        id: "shape", title: "পেট হাতে গোল করুন", making: "শেষ যত্ন", action: ["ভেতরে এক হাত দিয়ে পেটের দিকে আলতো চাপ দিন।", "ঝুড়ি একটু একটু ঘুরিয়ে চারদিকে একই চাপ দিন।"], dims: [`পেটের চারপাশ ${cm(aroundAt(wall, 30))}`], hold: "এক হাত ভেতরে, এক হাত বাইরে।", look: "কোথাও টোল পড়েছে কি না।", result: "উপর থেকে দেখলে সমান গোল।", mistakes: ["notround", "oneside"], diagrams: [{ k: "view", product: "orb", index: 0 }], source: 8, topic: "quality", status: "prototype",
      }],
      symmetry: { title: "মুখ, পেট ও ঢাকনা মিলান", action: ["মুখের ব্যাস তিন দিকে মাপুন।", "চার জায়গায় উচ্চতা মাপুন।", "ঢাকনা বসিয়ে চারদিকে কতটা বেরিয়ে আছে দেখুন।"], dims: [`মুখ ${cm(MOUTH)}`, `উচ্চতা ${cm(HIGH)}`, `লুপসহ ${cm(TOP)}`], diagram: { k: "view", product: "orb", index: 3 }, result: "ঢাকনা চারদিকে সমান বেরিয়ে আছে, ঝুড়ি টলে না।", mistakes: ["notround", "oneside", "bowl"] },
    }),
  ]),
  extraChecks: [
    { id: "round", title: "পেট চারদিকে সমান গোল", detail: `চারপাশ ${cm(aroundAt(wall, 30))}-এর কাছে` },
    { id: "lid", title: "ঢাকনা ঠেললে পড়ে না", detail: "নিচের রিং মুখের ভেতরে বসে" },
    { id: "loop", title: "লুপ শক্ত", detail: "শুধু ঢাকনা দশবার তুলে দেখা" },
  ],
};
