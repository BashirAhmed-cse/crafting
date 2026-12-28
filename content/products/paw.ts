import { bn, bnr, cm, metres } from "@/lib/bn";
import { asPart, ovalBase, rimSteps, sym } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { fresh } from "../new/adapt";
import { draw, foot, move, num, pin, zig, type Pt } from "../new/draw";
import { cordsFor, flip, layout, notches, pad, part, paw as data, plan, region, row1Cm, row2, row2Cm, seams, toe, toes, toeTouch, total } from "../new/paw";
import { drawing, hoursOf, rings, totalOf, weightOf } from "../new/spec";
import type { Diagram, Product, Step } from "../types";
import { ovalPractice } from "./oval-bags";

const row = (p: RegExp) => data.cordTable.find((r) => p.test(r.part))!;
const up = (p: Pt): Pt => [p[0], -p[1]];
type Dims = Parameters<typeof drawing>[3];
const near = (caption: string, b: [number, number, number, number], inner: string, extra = "", dims: Dims = []): Diagram => draw(drawing(caption, b, `<svg x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" viewBox="${b.join(" ")}">${inner}</svg>${extra}`, dims));
const whole = (caption: string, inner: string, dims: Dims = []): Diagram => draw(drawing(caption, region, inner, dims));
const labels = (extra = 0) => toes.map((t, i) => num(t.at[0], -t.at[1] + extra, i + 1, 2)).join("");
const ordered = [1, 2, 0, 3]; // inner toes first
const TOP: [number, number, number, number] = [-22, -28, 44, 22];
const round = (p: Pt[]) => zig(flip(p), 0.16, 0.34);
/** Notch between the pad and the left toe, large. */
const n0 = up(notches[0]);
const NOTCH: [number, number, number, number] = [n0[0] - 4, n0[1] - 6.5, 13, 13];

const join = { stage: "assembly" as const, topic: "joining" as const, status: "prototype" as const };
const assembly: Step[] = [
  {
    ...join, id: "attach-paper", making: "ম্যাটের নকশা", source: 4, title: "কাগজে থাবার নকশা আঁকুন", start: "কাগজের মাঝখানের লম্বা দাগ থেকে।",
    action: ["৪৫ × ৪৫ সেমি কাগজে মাঝখানে একটি খাড়া দাগ টানুন।", "বড় প্যাড দাগের মাঝখানে, নিচের দিকে রেখে চারপাশ এঁকে নিন।", "প্যাডের মাঝখান থেকে ছবির মাপে চার আঙুলের মাঝখানের বিন্দু দিন।"],
    needs: [{ text: "বড় কাগজ, স্কেল, কলম" }], dims: [`ভেতরের দুই আঙুল: দাগ থেকে ${cm(toes[2].at[0])} পাশে, ${cm(toes[2].at[1])} ওপরে`, `বাইরের দুই আঙুল: দাগ থেকে ${cm(toes[3].at[0])} পাশে, ${cm(toes[3].at[1])} ওপরে`],
    look: "ডান ও বাঁ পাশের বিন্দু দাগ থেকে সমান দূরে কি না।", result: "একটি প্যাড ও চারটি আঙুলের নকশা, দুই পাশ আয়নার মতো।", mistakes: ["count", "oneside"], diagrams: [draw(layout())],
  },
  {
    ...join, id: "attach-lay", making: "ম্যাটের জোড়া", source: 4, title: "প্যাড ও চার আঙুল কাগজে সাজান", start: "বড় প্যাড থেকে।",
    action: ["প্যাড তার দাগের ওপর রাখুন।", "আঙুলের সরু মাথা প্যাডের দিকে রেখে চারটি বসান।", "সব অংশ গায়ে গায়ে ছোঁবে, একটির ওপর আরেকটি নয়।", "প্রতিটি ছোঁয়ার জায়গায় দুই পাশে কলমে দাগ দিন, আঙুলে ১ থেকে ৪ লিখে টেপ লাগান।"],
    needs: [{ text: "প্যাড ১টি, আঙুল ৪টি, কলম, টেপ" }], count: "৭টি ছোঁয়ার জায়গা", look: "বাইরের আঙুল দুটি একই উঁচুতে কি না।", result: "পরিষ্কার থাবার আকার, দুই পাশ সমান।", mistakes: ["oneside", "notround"], diagrams: [whole("চার আঙুলের জায়গা ও নম্বর", plan(undefined, 9, [0, 0]) + labels()), { k: "frame", product: "paw", step: 4 }],
  },
  {
    ...join, id: "attach-toes", making: "আঙুল ও প্যাডের জোড়া", source: 4, title: "চার আঙুল প্যাডে জোড়া দিন", start: "ভেতরের আঙুল, ২ নম্বর থেকে।",
    action: ["প্যাড মেশিনের বাঁ পাশে, ২ নম্বর আঙুল ডান পাশে রাখুন।", "ছোঁয়ার জায়গায় ১.৮ সেমি জিগজ্যাগ দিন: সামনে, পেছনে, আবার সামনে।", "একই ভাবে ৩, তারপর ১, শেষে ৪ নম্বর জোড়া দিন।"],
    needs: [{ text: "সাদা সুতা" }], dims: ["প্রতিটি সেলাই প্রায় ১.৮ সেমি, তিনবার"], cord: "প্যাডের শেষ সাদা কর্ড আর আঙুলের শেষ সাদা কর্ড গায়ে গায়ে।", needle: "একবার প্যাডের কর্ডে, একবার আঙুলের কর্ডে।", direction: "ছোঁয়ার জায়গা বরাবর, সামনে ও পেছনে।", hold: "প্যাডের ওজন টেবিলে রাখুন। আঙুল টানবেন না।", count: "৪ জায়গা",
    look: "উল্টো পিঠে সেলাই দুই কর্ড ধরেছে কি না।", result: "চার আঙুল প্যাডে লেগে আছে, দাগের সাথে মেলে।", warning: "এখন জোড়া দুর্বল, এটাই স্বাভাবিক। প্যাড ধরে তুলুন, আঙুল ধরে নয়।", mistakes: ["miss", "weak", "oneside"],
    diagrams: [near("প্যাড ও আঙুলের মাঝে ঘন সেলাই", TOP, plan(undefined, 9, [0, 0], 0.6), seams.pad.join("") + ordered.map((i) => num(toes[i].at[0], -toes[i].at[1], i + 1, 1.8)).join(""))],
  },
  {
    ...join, id: "attach-between", making: "আঙুলের মাঝের জোড়া", source: 4, title: "পাশাপাশি আঙুল জোড়া দিন", start: "মাঝের দুই আঙুল, ২ ও ৩-এর মাঝখান থেকে।",
    action: ["২ ও ৩ নম্বরের ছোঁয়ার জায়গায় ১.৫ সেমি সেলাই দিন, তিনবার।", "তারপর ১ ও ২-এর মাঝে, শেষে ৩ ও ৪-এর মাঝে করুন।"],
    dims: ["প্রতিটি সেলাই প্রায় ১.৫ সেমি, তিনবার"], needle: "একবার বাঁ আঙুলে, একবার ডান আঙুলে।", direction: "ছোঁয়ার জায়গা বরাবর, সামনে ও পেছনে।", hold: "হাতের চাকা ঘুরিয়ে ধীরে, জায়গা ছোট।", count: "৩ জায়গা",
    look: "টেবিলে রাখলে আঙুল ওপরে উঠে যায় কি না।", result: "প্যাড ও চার আঙুল এক টুকরা, টেবিলে সমতল।", mistakes: ["miss", "wave"], diagrams: [near("আঙুলের মাঝে তিনটি ছোট সেলাই", TOP, plan(undefined, 9, [0, 0], 0.6), seams.toes.join("") + toeTouch.map((p, i) => num(p[0], -p[1] - 9.4, [2, 1, 3][i], 1.6)).join(""))],
  },
  {
    ...join, part: "edge", id: "outline-start", making: "চারপাশের কিনারা", source: 5, title: "সাদা কর্ড নিচের মাঝখানে লাগান", start: "প্যাডের নিচের কিনারার ঠিক মাঝখান থেকে।",
    action: ["সাদা কর্ডের মাথা ৩ সেমি তেরছা কাটুন।", "মাথাটি প্যাডের গায়ে লাগিয়ে ২ সেমি সামনে, পেছনে, আবার সামনে সেলাই করুন।", "থাবার ভেতরের অংশ বাঁয়ে, সাদা কর্ড ডানে থাকবে।"],
    needs: [{ cord: "ivory", text: `সাদা কর্ড, দুই সারিতে আনুমানিক ${metres((row1Cm + row2Cm) / 100)}` }, { text: "সাদা সুতা, কাঁচি" }], dims: ["তেরছা কাটা ৩ সেমি", "প্রথম সেলাই ২ সেমি, তিনবার"], cord: "প্যাডের শেষ কর্ডের পাশে, টেবিলের ওপর সমতল।", needle: "একবার প্যাডের কর্ডে, একবার সাদা কর্ডে।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে।", look: "তেরছা মাথা উঁচু হয়ে আছে কি না।", result: "সাদা কর্ড প্যাডের গায়ে আটকেছে।", mistakes: ["rimstep", "miss"], topic: "edges",
    diagrams: [near("নিচের মাঝখান থেকে শুরু, ঘড়ির কাঁটার দিকে", [-12, 7, 18, 10], plan(undefined, 9, [0.07, 0]), num(0.8, 16.6, 1, 0.9) + foot(-6.5, 13.6, 0.9, 70) + move("M-2 16.6L-6 16", 0.2)), sym("end")],
  },
  {
    ...join, part: "edge", id: "outline-pad", making: "চারপাশের কিনারা", source: 5, title: "প্যাডের গা ধরে প্রথম খাঁজ পর্যন্ত যান", start: "যেখানে সাদা কর্ড আটকেছেন।",
    action: ["প্যাডের কিনারা ধরে জিগজ্যাগ দিন।", "বাঁ পাশের আঙুলের খাঁজের ৩ সেমি আগে থামুন, সুচ নিচে রাখুন।"],
    cord: "প্যাডের গায়ে গায়ে, টান ছাড়া।", needle: "প্যাডের শেষ কর্ড আর সাদা কর্ডের মাঝের খাঁজে।", direction: "ঘড়ির কাঁটার দিকে।", hold: "সাদা কর্ড ঢিলা ছাড়ুন। টানলে ম্যাট বাটির মতো উঠবে।", look: "প্যাডের কিনারা সমতল আছে কি না।", result: "প্যাডের নিচ ও বাঁ পাশে আরও এক সারি সাদা কর্ড।", mistakes: ["bowl", "gap", "miss"], topic: "edges",
    diagrams: [whole("প্রথম খাঁজের আগে থামুন", plan(undefined, 9, [0.17, 0]))],
  },
  {
    ...join, part: "edge", id: "outline-notch", making: "খাঁজে গোল মোড়", source: 5, title: "খাঁজে কর্ড গোল করে ঘোরান", start: "খাঁজের ৩ সেমি আগে থেকে।",
    action: ["কর্ড খাঁজের কোণে ঠেসে ঢোকাবেন না। প্যাড থেকে আঙুলে একটি গোল মোড় বানান।", "মোড়ে একটি পিন দিন।", "মোড়ে কর্ড প্যাড বা আঙুল ছোঁয় না, সেখানে শুধু কর্ডের ওপর দিয়ে এগিয়ে যান।", "আঙুলের গায়ে লাগলে ১ সেমি পেছনে, ১ সেমি সামনে সেলাই দিয়ে আটকান।"],
    needs: [{ text: "১টি পিন" }], dims: ["মোড়ের গোলাই প্রায় ২.৩ সেমি", "মোড়ের দুই পাশে ১ সেমি পেছনে ও সামনে"], cord: "নরম বাঁক, ভাঁজ নেই।", needle: "যেখানে দুই কর্ড ছোঁয় শুধু সেখানে জোড়া হবে।", direction: "প্যাড থেকে আঙুলের দিকে।", hold: "প্রতি ২ সেলাই পর সুচ নিচে রেখে ফুট তুলে ঘোরান।", look: "মোড়ের পেছনে ছোট তিনকোনা ফাঁকটি সব খাঁজে একই রকম কি না।", result: "মোড় গোল, পাশে ছোট একটি সমান ফাঁক।", warning: "ফাঁকটি নকশার অংশ। কিন্তু মোড়ের কর্ড আলগা দুললে পরে দ্বিতীয় সারি একে ধরবে।", mistakes: ["gap", "twist", "miss"], topic: "curves",
    diagrams: [near("কোণে নয়, গোল মোড়", NOTCH, plan(undefined, 9, [0.3, 0]), pin(n0[0] - 1.4, n0[1] - 0.4, n0[0] + 2.9, n0[1] + 0.4, 0.9)), sym("curve")],
  },
  {
    ...join, part: "edge", id: "outline-row1", making: "চারপাশের কিনারা", source: 5, title: "চার আঙুল ঘুরে এক পাক শেষ করুন", start: "১ নম্বর আঙুলের গা থেকে।",
    action: ["১ থেকে ৪ নম্বর আঙুলের বাইরের দিক ধরে একটানা সেলাই করুন।", "আঙুলের মাঝের তিন খাঁজেও একই রকম গোল মোড় দিন।", "প্যাডের ডান পাশ ধরে নিচের মাঝখানে ফিরে আসুন।"],
    needs: [{ cord: "ivory", text: `সাদা কর্ড, এই সারিতে আনুমানিক ${metres(row1Cm / 100)}` }], dims: [`এক পাকে আনুমানিক ${cm(row1Cm)}`], cord: "আঙুলের গায়ে গায়ে, খাঁজে গোল মোড়।", needle: "আঙুলের শেষ কর্ড আর সাদা কর্ডের মাঝের খাঁজে।", direction: "ঘড়ির কাঁটার দিকে।", hold: "আঙুলের মাথার ছোট বাঁকে ধীরে, প্রতি ২ সেলাই পর থামুন।", count: "১ পাক, ৫টি খাঁজ",
    look: "পাঁচটি মোড় একই রকম গোল কি না।", result: "পুরো থাবার চারপাশে এক সারি সাদা কর্ড।", mistakes: ["bowl", "wave", "gap", "miss"], topic: "edges", diagrams: [whole("পাঁচ খাঁজে পাঁচটি গোল মোড়", plan(undefined, 9, [1, 0]) + notches.map((p, i) => num(p[0] + (i === 0 ? -2.4 : i === 4 ? 2.4 : 0), -p[1] - (i === 0 || i === 4 ? -1.6 : 2.4), i + 1, 1.7)).join("")), { k: "frame", product: "paw", step: 5 }],
  },
  {
    ...join, part: "edge", id: "outline-row2", making: "চারপাশের কিনারা", source: 6, title: "না কেটে দ্বিতীয় সারি দিন", start: "নিচের মাঝখান থেকে, একই কর্ডে।",
    action: ["নিচের মাঝখানে এসে কর্ড আস্তে প্রথম সাদা সারির বাইরে সরান।", "প্রথম সাদা সারির গায়ে গায়ে আরও এক পাক দিন।", "মোড়ের জায়গায়ও সেলাই চালিয়ে যান, এখানে দুই সাদা কর্ড একে অন্যকে ধরবে।"],
    needs: [{ cord: "ivory", text: `সাদা কর্ড, এই সারিতে আনুমানিক ${metres(row2Cm / 100)}` }], dims: [`এক পাকে আনুমানিক ${cm(row2Cm)}`, "বাইরের এই ২ সারি চওড়া ০.৮ সেমি", "প্যাডের পাশে মোট সাদা ২.০ সেমি, আঙুলের পাশে ১.৬ সেমি"], cord: "প্রথম সাদা সারির গায়ে গায়ে, মোড়েও।", needle: "দুই সাদা কর্ডের মাঝের খাঁজে।", direction: "ঘড়ির কাঁটার দিকে।", hold: "মোড়ের ভেতরে কর্ড চাপবেন না, ঢিলা রাখুন।", count: "১ পাক", look: "মোড়ে দুই কর্ডের মাঝে ফাঁক নেই কি না।", result: "চারপাশে সমান দুই সারি সাদা কিনারা।", mistakes: ["wave", "gap", "rimstep"], topic: "edges",
    diagrams: [near("মোড়ে দুই সাদা কর্ড একে অন্যকে ধরে", NOTCH, plan(undefined, 9, [1, 1]) + round(part(row2, 0.35).map((p, i, l) => { const q = l[Math.min(l.length - 1, i + 1)], b = l[Math.max(0, i - 1)]; const d = Math.hypot(q[0] - b[0], q[1] - b[1]) || 1; return [p[0] + ((q[1] - b[1]) / d) * 0.2, p[1] - ((q[0] - b[0]) / d) * 0.2] as Pt; }).filter((p) => p[1] > notches[0][1] - 6)))],
  },
  ...rimSteps("ivory", 6, "full", "ম্যাটের", "প্রথম সাদা সারির", { k: "frame", product: "paw", step: 6 }).map((s) => ({ ...s, id: `outline-${s.id}`, part: "edge", stage: "assembly" as const, making: "চারপাশের কিনারা", status: "unverified" as const, start: "নিচের মাঝখানে, শেষ মাথার ৪ সেমি আগে থেকে।" })),
  {
    ...join, id: "attach-test", making: "ম্যাটের জোড়া", source: 7, title: "আঙুল বাঁকিয়ে জোড়া দেখুন", start: "১ নম্বর আঙুল থেকে।",
    action: ["প্যাড এক হাতে ধরুন, অন্য হাতে আঙুলটি আস্তে ওপর-নিচ বাঁকান।", "চার আঙুলেই করুন।", "জোড়া ফাঁক হলে একই জায়গায় আরও দুইবার সেলাই করুন।"],
    count: "৪টি আঙুল, ৭টি জোড়া", look: "সাদা কিনারা আঙুল থেকে আলাদা হয় কি না।", result: "আঙুল বাঁকে, কিন্তু কোনো জোড়া খোলে না।", mistakes: ["weak", "miss"], diagrams: [whole("সাতটি জোড়ার জায়গা", plan(undefined, 9, [1, 1], 0.6) + [...toes.map((t) => t.touch), ...toeTouch].map((p) => `<circle cx="${p[0].toFixed(2)}" cy="${(-p[1]).toFixed(2)}" r="1.3" fill="none" stroke="#12303f" stroke-width="0.4"/>`).join(""))],
  },
];

/** The oval steps are shared with baskets, where the piece is a base. Here it is a pad or a toe. */
const renamed = (name: string, steps: Step[]): Step[] => {
  const end: Record<string, string> = { "র": "ের", "য়": "ে", "কে": "কে", "টি": "টি" };
  return JSON.parse(JSON.stringify(steps).replace(/(?<![\u0980-\u09ff])তলা(র|য়|কে|টি)?(?![\u0980-\u09ff])/g, (_, e?: string) => name + (e ? end[e] : "")));
};
const set = (name: string, note: string, c: Parameters<typeof cordsFor>[0]) => {
  const t = cordsFor(c).at(-1)!;
  return { name, note, draw: drawing(name, region, plan(c), []), cords: { ivory: t.ivory, mustard: t.mustard, sky: t.sky } };
};
const toeMeters = row(/^চারটি/).mustard;
const toeIvory = row(/^চারটি/).ivory;
export const paw: Product = {
  id: "paw", name: "Little Paw Mat", kind: "থাবা আকারের ম্যাট", groups: ["decor"], levels: ["beginner", "intermediate"], difficulty: "মাঝারি",
  short: "মাস্টার্ড থাবা, প্রতিটি অংশের চারপাশে চওড়া সাদা কিনারা। পোষা প্রাণীর কোণ বা শিশুর ঘরের জন্য।",
  size: `${bnr(total.length)} × ${cm(total.width)}`, hours: hoursOf(data.cordTable, [1, 2]), weight: weightOf(data.cordTable), cordM: totalOf(data.cordTable), threadM: data.threadM,
  hero: { src: "/new/paw.jpg", w: 1100, h: 900 },
  feasible: "সম্ভব মনে হয়। ওভাল অংশ সহজ, আসল পরীক্ষা আঙুলের জোড়া ও খাঁজের মোড়।",
  explain: ["একটি বড় ওভাল প্যাড, ওপরে চারটি ছোট ওভাল আঙুল।", "প্রতিটি অংশের ভেতর মাস্টার্ড, শেষ কয়েক পাক সাদা। আলাদা বানিয়ে ছোট সেলাইয়ে জোড়া হয়।", "শেষে সাদা কর্ড পুরো থাবার চারপাশে দুইবার ঘোরে। এই কিনারাই অংশগুলোকে একসাথে ধরে রাখে।"],
  features: ["প্যাড ৩৫ পাক, ৩৫.২ × ২৮ সেমি, শেষ ৩ পাক সাদা", "আঙুল ৪টি, ১২ পাক, ১২ × ৯.৬ সেমি, শেষ ২ পাক সাদা", "চারপাশে একটানা আরও ২ সারি সাদা", "মোট সাদা কিনারা: প্যাডের পাশে ২.০ সেমি, আঙুলের পাশে ১.৬ সেমি", "মেঝেতে রাখলে নিচে আলাদা অ্যান্টি-স্লিপ আন্ডারলে লাগবে"],
  closeUps: [{ step: 3, label: "একটি আঙুল" }, { step: 5, label: "খাঁজে সাদা কর্ডের মোড়" }, { step: 6, label: "কিনারার শেষ মাথা" }],
  measures: measures([
    { id: "width", label: "পুরো চওড়া", value: cm(total.length), what: "এক পাশ থেকে অন্য পাশ পর্যন্ত।", where: "সবচেয়ে চওড়া জায়গায়, আড়াআড়ি।", tool: "ফিতা", mark: "দাগ লাগে না।", check: "মাঝের দাগ থেকে দুই পাশ সমান।" },
    { id: "length", label: "পুরো লম্বা", value: cm(total.width), what: "প্যাডের নিচ থেকে আঙুলের মাথা পর্যন্ত।", where: "মাঝের খাড়া দাগ বরাবর।", tool: "ফিতা", mark: "কাগজের নকশায় দুই মাথায় দাগ দিন।", check: "২ ও ৩ নম্বর আঙুলের মাথা সমান উঁচু।" },
    { ...M.baseL(35.2, 35, 7.2), id: "padL", label: "প্যাডের লম্বা", check: "আঙুল জোড়ার আগে মিলান।" }, { ...M.baseW(28, 35), id: "padW", label: "প্যাডের চওড়া" },
    { ...M.baseL(12, 12, 2.4), id: "toeL", label: "আঙুলের লম্বা", check: "চারটিতেই মাপুন, পার্থক্য ০.৫ সেমির কম।" }, { ...M.baseW(9.6, 12), id: "toeW", label: "আঙুলের চওড়া" },
    { id: "core", label: "প্যাডের মাস্টার্ড অংশ", value: "৩২.৮ × ২৫.৬ সেমি", what: "সাদা শুরু হওয়ার আগের মাপ।", where: "৩২ নম্বর পাক শেষে।", tool: "ফিতা", mark: "৩২ পাক।", check: "মিললে তবেই সাদা কর্ডে যান।" },
    { id: "toecore", label: "আঙুলের মাস্টার্ড অংশ", value: "১০.৪ × ৮ সেমি", what: "সাদা শুরু হওয়ার আগের মাপ।", where: "১০ নম্বর পাক শেষে।", tool: "স্কেল", mark: "১০ পাক।", check: "চারটিতেই একই।" },
    { id: "border", label: "প্যাডের পাশে সাদা কিনারা", value: "২.০ সেমি", what: "প্যাডের ৩ পাক আর চারপাশের ২ সারি।", where: "প্যাডের নিচে ও দুই পাশে।", tool: "স্কেল", mark: "৫ সারি × ০.৪ সেমি।", check: "সাদা ৫টি কর্ড গুনুন।" },
    { id: "toeedge", label: "আঙুলের মাথায় সাদা কিনারা", value: "১.৬ সেমি", what: "আঙুলের ২ পাক আর চারপাশের ২ সারি।", where: "আঙুলের বাইরের মাথায়।", tool: "স্কেল", mark: "৪ সারি × ০.৪ সেমি।", check: "সাদা ৪টি কর্ড গুনুন।" },
  ]),
  base: pad, walls: [],
  cordOrder: ["বড় প্যাড: ৩২ পাক মাস্টার্ড, তারপর ৩ পাক সাদা।", "চারটি আঙুল: প্রতিটিতে ১০ পাক মাস্টার্ড, তারপর ২ পাক সাদা।", `সবশেষে সাদা কর্ড, একটানা প্রায় ${metres((row1Cm + row2Cm) / 100)}, দুই পাক কিনারার জন্য।`],
  components: [
    { id: "base", name: "Main pad", nameBn: "বড় প্যাড", disc: pad, preview: { k: "coil", base: pad, from: 1, to: 35 }, dims: ["৩৫.২ × ২৮ সেমি", "৩৫ পাক: ৩২ মাস্টার্ড, ৩ সাদা", "প্রথম সোজা অংশ ৭.২ সেমি"], cords: [{ cord: "mustard", meters: row(/^বড়/).mustard }, { cord: "ivory", meters: row(/^বড়/).ivory }], start: "মাঝখানের ৭.২ সেমি সোজা কর্ড থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [10, 20, 32, 35].map((n) => `${bn(n)} পাক: ${bnr(7.2 + n * 0.8)} × ${cm(n * 0.8)}`), mistakes: ["ends", "bowl", "wave", "gap"], inspect: ["৩৫.২ × ২৮ সেমির কাছে", "টেবিলে সমতল", "কিনারায় ধাপ নেই"] },
    { id: "toe", name: "Toes", nameBn: "আঙুল", count: "৪টি", disc: toe, preview: { k: "coil", base: toe, from: 1, to: 12 }, dims: ["১২ × ৯.৬ সেমি", "১২ পাক: ১০ মাস্টার্ড, ২ সাদা", "প্রথম সোজা অংশ ২.৪ সেমি"], cords: [{ cord: "mustard", meters: toeMeters }, { cord: "ivory", meters: toeIvory }], cordNote: "চারটি মিলে।", start: "মাঝখানের ২.৪ সেমি সোজা কর্ড থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে।", direction: "ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [4, 10, 12].map((n) => `${bn(n)} পাক: ${bnr(2.4 + n * 0.8)} × ${cm(n * 0.8)}`), mistakes: ["ends", "count", "bowl"], inspect: ["চারটি একটির ওপর আরেকটি রাখলে মেলে", "প্রতিটিতে ঠিক ১২ পাক"] },
    { id: "edge", name: "Outline", nameBn: "চারপাশের সাদা কিনারা", preview: draw(drawing("পুরো থাবার চারপাশে ২ সারি", region, plan(undefined, 9, [1, 1], 0.3), [])), dims: ["২ সারি, চওড়া ০.৮ সেমি", `প্রথম পাক প্রায় ${cm(row1Cm)}, দ্বিতীয় ${cm(row2Cm)}`], cords: [{ cord: "ivory", meters: row(/^চারপাশের/).ivory }], start: "প্যাডের নিচের কিনারার মাঝখান থেকে।", position: "অংশগুলোর গায়ে, খাঁজে গোল মোড়।", direction: "ঘড়ির কাঁটার দিকে, না কেটে দুই পাক।", checkpoints: ["৫টি খাঁজে ৫টি একই রকম মোড়", "দুই পাকের পর এই কিনারা ০.৮ সেমি"], mistakes: ["bowl", "gap", "rimstep"], inspect: ["মোড় গোল, ভাঁজ নেই", "ম্যাট সমতল", "শেষ মাথা মিশে গেছে"] },
  ],
  assemblyNote: "প্যাড ও আঙুল আগে কাগজে সাজাবেন, তারপর সাত জায়গায় ছোট সেলাই। শেষে সাদা কর্ড না কেটে পুরো থাবার চারপাশে দুইবার ঘুরবে।",
  tools: [{ id: "paper", title: "বড় কাগজ, ৪৫ × ৪৫ সেমি", detail: "থাবার নকশা আঁকার জন্য" }, { id: "underlay", title: "অ্যান্টি-স্লিপ আন্ডারলে", detail: "ম্যাটের নিচে আলাদা রাখার জন্য। ম্যাটের সাথে সেলাই হবে না" }],
  palettes: [set("মাস্টার্ড, সাদা কিনারা", "উষ্ণ ও প্রাণবন্ত। গাইডের মূল সাজ।", { pad: "mustard", toes: "mustard", edge: "ivory" }), set("নীল, সাদা কিনারা", "শিশুর ঘরে মানায়।", { pad: "sky", toes: "sky", edge: "ivory" }), set("সাদা, মাস্টার্ড কিনারা", "সবচেয়ে শান্ত। সাদা অংশে ময়লা দ্রুত দেখা যায়।", { pad: "ivory", toes: "ivory", edge: "mustard" })],
  origin: {
    photo: { src: "/new/ref/paw.webp", w: 720, h: 960 },
    seen: ["একটি বড় ওভাল প্যাড ও চারটি আঙুল।", "বাদামি ভেতর, প্রতিটি অংশের চারপাশে কয়েক সারি সাদা কর্ড।", "চামড়ার লেবেল, আর কিছু কর্ডের আলগা মাথা।"],
    changed: ["বাদামির জায়গায় মাস্টার্ড।", "চামড়ার লেবেল বাদ।", "আলগা মাথা নকল করা হয়নি। সব মাথা তেরছা কেটে মিশিয়ে দেওয়া হবে।", "প্রতিটি অংশের নিজের সাদা পাক আছে, ছবির মতো। তার বাইরে একটানা দুই সারি পুরো থাবাকে ঘিরে ধরে।"],
    unknown: ["আসল মাপ।", "আঙুল কীভাবে জোড়া।", "নিচে অ্যান্টি-স্লিপ কিছু আছে কি না।"],
  },
  steps: fresh([
    ...cordSteps("paw", ["mustard", "ivory"], "প্যাড ও আঙুলের ভেতর মাস্টার্ড, বাইরের পাক সাদা।", { mustard: "বড় প্যাডের ভেতর আগে, তারপর চারটি আঙুলের ভেতর।", ivory: `প্যাডের শেষ ৩ পাক, প্রতিটি আঙুলের শেষ ২ পাক, আর সবশেষে চারপাশের দুই সারি। শেষ কাজের জন্য প্রায় ${metres((row1Cm + row2Cm) / 100)} একটানা রেখে দিন।` }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([ovalPractice("প্যাড ও আঙুল দুটোই এভাবে হবে।")]),
    ...renamed("প্যাড", ovalBase({ product: "paw", part: "base", what: "থাবার বড় প্যাড", base: pad, src: { start: 1, first: 1, grow: 2 } })),
    ...asPart({ product: "paw", part: "base", what: "প্যাডের কিনারা" }, rimSteps("ivory", 2, "short", "প্যাডের", "আগের পাকের")),
    ...renamed("আঙুল", ovalBase({ product: "paw", part: "toe", what: "থাবার আঙুল", base: toe, src: { start: 1, first: 1, grow: 3 }, frames: false })),
    ...asPart({ product: "paw", part: "toe", what: "আঙুল" }, [
      ...rimSteps("ivory", 3, "short", "আঙুলের", "আগের পাকের", { k: "frame", product: "paw", step: 3 }),
      { id: "four", title: "আরও তিনটি আঙুল বানিয়ে মিলান", start: "প্রতিবার মাঝখানের ২.৪ সেমি সোজা কর্ড থেকে।", action: ["একই ভাবে আরও ৩টি আঙুল বানান: ১০ পাক মাস্টার্ড, তারপর ২ পাক সাদা।", "একটির ওপর আরেকটি রেখে কিনারা মিলান।"], needs: [{ cord: "mustard", text: `মাস্টার্ড কর্ড, ৩টিতে আনুমানিক ${metres((toeMeters * 3) / 4)}` }, { cord: "ivory", text: `সাদা কর্ড, ৩টিতে আনুমানিক ${metres((toeIvory * 3) / 4)}` }], dims: ["প্রতিটি ১২ × ৯.৬ সেমি", "প্রথম সোজা অংশ ২.৪ সেমি"], direction: "ঘড়ির কাঁটার দিকে বাইরে।", needle: "দুই কর্ডের মাঝের খাঁজে।", count: "মোট ৪টি, প্রতিটি ১২ পাক", look: "কোনোটি বড় হলে পাক আবার গুনুন।", result: "চারটি আঙুল একই মাপের ও সমতল।", mistakes: ["count", "ends"], diagrams: [draw(drawing("চারটি একই মাপের আঙুল", [-13, -10.5, 26, 21], [[-6.4, -5.2], [6.4, -5.2], [-6.4, 5.2], [6.4, 5.2]].map(([x, y]) => rings(toe, x, y)).join(""), []))], source: 3, topic: "oval", status: "reference" },
    ]),
    ...assembly,
    ...finishSteps({ source: 7, shape: [ironStep("ম্যাট", 7)], symmetry: { title: "দুই পাশ আয়নার মতো মেলে কি না দেখুন", action: ["ম্যাট কাগজের নকশার ওপর রাখুন।", "পুরো চওড়া ও লম্বা মাপুন।", "১ ও ৪ নম্বর আঙুল মাঝের দাগ থেকে সমান দূরে কি না দেখুন।"], dims: [`চওড়া ${cm(total.length)}`, `লম্বা ${cm(total.width)}`], diagram: { k: "view", product: "paw", index: 0 }, result: "দুই পাশ সমান, পুরো ম্যাট সমতল।", mistakes: ["oneside", "wave"] } }),
  ]),
  extraChecks: [
    { id: "joins", title: "সাতটি জোড়া শক্ত", detail: "আঙুল বাঁকালে খোলে না" },
    { id: "slip", title: "নিচে আলাদা অ্যান্টি-স্লিপ আন্ডারলে", detail: "মেঝেতে পা দিয়ে আস্তে ঠেলে দেখুন, ম্যাট সরে না" },
  ],
};
