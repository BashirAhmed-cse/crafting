import { cm } from "@/lib/bn";
import { asPart, frame, rimSteps, roundBase, scene, sym, wallSteps } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { baseOf, wallOf } from "../handbook";
import type { BaseSpec, Cord, Diagram, Product, Step } from "../types";

/* ================================================================== Quartet */
const discs: { id: string; bn: string; bands: [Cord, number][]; turnsText: string }[] = [
  { id: "coaster1", bn: "কোস্টার ১", bands: [["mustard", 5], ["ivory", 12], ["sky", 14]], turnsText: "মাস্টার্ড ৫, সাদা ৭, নীল ২ পাক" },
  { id: "coaster3", bn: "কোস্টার ৩", bands: [["ivory", 9], ["mustard", 14]], turnsText: "সাদা ৯, মাস্টার্ড ৫ পাক" },
  { id: "coaster4", bn: "কোস্টার ৪", bands: [["sky", 11], ["mustard", 14]], turnsText: "নীল ১১, মাস্টার্ড ৩ পাক" },
  { id: "coaster2", bn: "কোস্টার ২", bands: [["sky", 2], ["ivory", 4], ["sky", 6], ["ivory", 8], ["sky", 10], ["ivory", 12], ["sky", 14]], turnsText: "নীল ও সাদা, ২ পাক করে, শুরু ও শেষ নীল" },
];
const discBase = (bands: [Cord, number][]): BaseSpec => {
  let from = 1;
  return { shape: "round", turns: 14, straight: 0, segs: bands.map(([cord, to]) => { const s = { cord, from, to }; from = to + 1; return s; }) };
};
const discCords: Record<string, { cord: Cord; meters: number }[]> = {
  coaster1: [{ cord: "mustard", meters: 0.3 }, { cord: "ivory", meters: 1.5 }, { cord: "sky", meters: 0.7 }],
  coaster2: [{ cord: "sky", meters: 1.4 }, { cord: "ivory", meters: 1.1 }],
  coaster3: [{ cord: "ivory", meters: 1.0 }, { cord: "mustard", meters: 1.4 }],
  coaster4: [{ cord: "sky", meters: 1.5 }, { cord: "mustard", meters: 0.9 }],
};
const discSteps = discs.flatMap((d, i): Step[] => {
  const p = { product: "quartet" as const, part: d.id, what: d.bn };
  return [
    ...roundBase({
      ...p,
      base: discBase(d.bands),
      size: 5,
      windTurns: d.id === "coaster2" ? 2 : 3,
      windNote: d.id === "coaster2" ? "এই কোস্টারে ২ পাক পরেই রঙ বদল। তাই ৩ পাক নয়, ২ পাক পেঁচান। ছোট কেন্দ্রে সেলাই ধরবে কি না, আগে নমুনায় দেখুন।" : undefined,
      src: i === 0 ? { start: 2, first: 3, grow: 5, colour: 4, later: 6 } : { start: 2, first: 3, grow: 8, colour: 8 },
      frames: i === 0,
      fullFirst: i === 0,
    }),
    ...asPart(p, rimSteps(d.bands[d.bands.length - 1][0], 7, i === 0 ? "full" : "short", "কোস্টারের", "আগের পাকের", i === 0 ? frame("quartet", 7) : i === 3 ? frame("quartet", 8) : undefined)),
  ];
});

export const quartet: Product = {
  id: "quartet",
  name: "Quartet Coaster Set",
  kind: "কোস্টার, ৪টির সেট",
  groups: ["dining"],
  levels: ["beginner"],
  difficulty: "সহজ",
  short: "চার রকম রঙের গোল কাপ-ম্যাট। সব পণ্যের আগে এটি দিয়ে হাত পাকান।",
  size: "প্রতিটির ব্যাস ১১.২ সেমি",
  hours: "০.৫ থেকে ১.৫ ঘণ্টা",
  weight: "৮০–১০০ গ্রাম",
  cordM: 11.8,
  threadM: 100,
  hero: { src: "/handbook/quartet.jpg", w: 1200, h: 900 },
  feasible: "সম্ভব। এখান থেকেই শুরু করুন।",
  explain: ["চারটি গোল কোস্টার। প্রতিটি একটি কর্ড মাঝখান থেকে পেঁচিয়ে বানানো।", "চারটির মাপ একই, শুধু রঙের সাজ আলাদা। তাই একটি একটির ওপর রাখলে কিনারা মিলে যায়।"],
  features: ["৪টি কোস্টার, প্রতিটি ঠিক ১৪ পাক", "পুরু ০.৪ সেমি, এক কর্ডের সমান", "কোনো হ্যান্ডেল বা দেয়াল নেই", "তিন রঙেরই ব্যবহার আছে"],
  closeUps: [{ step: 4, label: "রঙ বদলের জায়গা" }, { step: 6, label: "শেষ রঙ যোগ হচ্ছে" }, { step: 8, label: "চারটি একসাথে" }],
  measures: measures([
    M.dia("dia", "প্রতিটির ব্যাস", 11.2, 14, "উপর থেকে, ঠিক মাঝখান দিয়ে।"),
    { id: "thick", label: "পুরু", value: cm(0.4), what: "কোস্টার টেবিল থেকে কতটা উঁচু। এক কর্ডের সমান।", where: "পাশ থেকে, কিনারায়।", tool: "স্কেল", mark: "দাগ লাগে না।", check: "কোথাও ০.৪ সেমির বেশি হলে সেখানে কর্ড কর্ডের ওপর উঠেছে।" },
    { id: "turns", label: "পাকের সংখ্যা", value: "১৪ পাক", what: "মাঝখান থেকে কিনারা পর্যন্ত কতবার কর্ড ঘুরেছে।", where: "মাঝখান থেকে কিনারার দিকে গুনুন।", tool: "চোখে গোনা", mark: "প্রতি ৫ পাকে কলমে ছোট দাগ দিন।", check: "চারটিতেই সমান ১৪ পাক। ব্যাস কম হলে চারটিতেই সমান ১ পাক বাড়ান।", status: "reference" },
  ]),
  base: discBase(discs[0].bands),
  walls: [],
  cordOrder: ["কোস্টার ১: মাস্টার্ড, তারপর সাদা, শেষে নীল।", "কোস্টার ৩: সাদা, তারপর মাস্টার্ড।", "কোস্টার ৪: নীল, তারপর মাস্টার্ড।", "কোস্টার ২: নীল ও সাদা ২ পাক করে। জোড়া ৬টি, তাই সবার শেষে।"],
  components: discs.map((d) => ({
    id: d.id,
    name: d.id.replace("coaster", "Coaster "),
    nameBn: d.bn,
    preview: { k: "coil", base: discBase(d.bands), from: 1, to: 14 } as Diagram,
    dims: ["ব্যাস ১১.২ সেমি", "১৪ পাক", d.turnsText],
    cords: discCords[d.id],
    cordNote: "জোড়া ও ১০% বাড়তি বাদে।",
    start: "ঠিক মাঝখান থেকে।",
    position: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।",
    direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।",
    checkpoints: d.bands.map(([, to]) => `${to} পাক শেষে ব্যাস ${cm(to * 0.8)}`),
    mistakes: d.id === "coaster2" ? ["center", "bulky", "count"] : ["center", "bowl", "wave", "notround", "bulky"],
    inspect: ["তিন দিকে ব্যাস ১১.২ সেমির কাছে", "টেবিলে টলে না", "রঙের জোড়া উঁচু নয়", "কিনারায় ধাপ নেই"],
  })),
  assemblyNote: "এই সেটে জোড়া দেওয়ার কোনো অংশ নেই। চারটি কোস্টার আলাদা থাকে। এখানে শুধু চারটিকে একসাথে মিলিয়ে দেখা হয়।",
  steps: [
    ...cordSteps("quartet", ["mustard", "ivory", "sky"], "চারটি কোস্টারের কর্ড চার ভাগে রাখুন।", {
      mustard: "কোস্টার ১, ৩ ও ৪-এ লাগবে।",
      ivory: "কোস্টার ১, ২ ও ৩-এ লাগবে।",
      sky: "কোস্টার ১, ২ ও ৪-এ লাগবে।",
    }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([]),
    ...discSteps,
    {
      id: "attach-stack",
      stage: "assembly",
      title: "চারটি একটির ওপর একটি রেখে মিলান",
      action: ["চারটি কোস্টার একটির ওপর একটি রাখুন।", "পাশ থেকে দেখুন কিনারা মেলে কি না।"],
      making: "চারটির সেট",
      dims: ["চারটিরই ব্যাস ১১.২ সেমি"],
      count: "প্রতিটিতে ঠিক ১৪ পাক",
      look: "কোনোটি বড় বা ছোট কি না।",
      result: "চারটির কিনারা মিলে যায়।",
      warning: "একটিও না মিললে সেটি আলাদা রেখে নতুন করে বানান। সেটের সবগুলোতে পাক সমান থাকতে হবে।",
      mistakes: ["count", "notround"],
      diagrams: [scene("compare", { discs: 4 }), frame("quartet", 8)],
      source: 8,
      topic: "quality",
      status: "reference",
    },
    ...finishSteps({
      source: 9,
      shape: [ironStep("কোস্টার", 9)],
      symmetry: { title: "ব্যাস মাপুন, কাপ রেখে দেখুন", action: ["চারটির ব্যাস তিন দিকে মাপুন।", "টেবিলে রেখে ওপরে কাপ বসান।", "কাপ টলে কি না দেখুন।"], dims: ["ব্যাস ১১.২ সেমি, পার্থক্য ০.৫ সেমির কম"], diagram: scene("cup"), result: "চারটিতেই কাপ স্থির থাকে।", mistakes: ["notround", "bowl"] },
    }),
  ],
  extraChecks: [{ id: "same", title: "চারটি একই মাপের", detail: "একটির ওপর একটি রাখলে কিনারা মেলে" }],
};

/* ================================================================== Halo */
const haloBase = baseOf("halo");
const haloWall = wallOf("halo", 0, [["ivory", 7], ["mustard", 12]], 32, 35.2);
export const halo: Product = {
  id: "halo",
  name: "Halo Decorative Tray",
  kind: "ডেকোরেটিভ ট্রে",
  groups: ["decor"],
  levels: ["beginner"],
  difficulty: "সহজ",
  short: "বড় গোল ট্রে, মাস্টার্ড বৃত্ত আর বাইরে হেলানো নিচু কিনারা। হালকা জিনিস সাজানোর জন্য।",
  size: "ব্যাস ৩৫ × উচ্চতা ৪.৮ সেমি",
  hours: "১ থেকে ২.৫ ঘণ্টা",
  weight: "২৪০–২৯০ গ্রাম",
  cordM: 35.3,
  threadM: 250,
  hero: { src: "/handbook/halo.jpg", w: 1100, h: 1000 },
  feasible: "সম্ভব। বড় তলা সমতল রাখাই আসল কাজ।",
  explain: ["বড় সমতল গোল তলা আর চারপাশে নিচু কিনারা।", "মাঝে ছোট মাস্টার্ড বিন্দু, তারপর সাদা, আর কিনারার কাছে দুটি মাস্টার্ড বৃত্ত। কিনারার ওপরের অংশও মাস্টার্ড।"],
  features: ["তলা ৪০ পাক, ব্যাস ৩২ সেমি", "কিনারা ১২ সারি, বাইরে হেলানো", "তলা ও কিনারা একই কর্ডে, আলাদা জোড়া নেই", "শুধু সাদা ও মাস্টার্ড"],
  closeUps: [{ step: 4, label: "মাঝের মাস্টার্ড বৃত্ত" }, { step: 6, label: "তলা থেকে কিনারা" }, { step: 8, label: "ওপরের কিনারা" }],
  measures: measures([
    M.dia("base", "তলার ব্যাস", 32, 40, "উল্টো করে রেখে তলার মাঝখান দিয়ে।"),
    M.dia("top", "উপরের ব্যাস", 35.2, null, "মুখের এক কিনারা থেকে উল্টো কিনারা।"),
    M.height(4.8, 12, "কিনারার উচ্চতা"),
    M.around(110.6, "উপরের চারপাশ"),
  ]),
  base: haloBase,
  walls: [{ label: "কিনারা", spec: haloWall }],
  cordOrder: ["মাঝখানে মাস্টার্ড ৩ পাক।", "তারপর সাদা ২৫ পাক, মাস্টার্ড ৩, সাদা ৩, মাস্টার্ড ১, সাদা ৫।", "কিনারার প্রথম ৭ সারি সাদা, শেষ ৫ সারি মাস্টার্ড।"],
  components: [
    {
      id: "base", name: "Base", nameBn: "গোল তলা", preview: { k: "coil", base: haloBase, from: 1, to: 40 },
      dims: ["ব্যাস ৩২ সেমি", "৪০ পাক"], cords: [{ cord: "ivory", meters: 16.9 }, { cord: "mustard", meters: 3.2 }],
      start: "ঠিক মাঝখান থেকে, মাস্টার্ড কর্ডে।", position: "প্রতিটি পাক আগের পাকের গায়ে। বড় তলায় সামান্য টানও বাটি বানায়।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।",
      checkpoints: ["৩ পাক: ২.৪ সেমি", "১৯ পাক: ১৫.২ সেমি, এখানে থেমে সমতল পরীক্ষা", "২৮ পাক: ২২.৪ সেমি", "৪০ পাক: ৩২ সেমি"], mistakes: ["bowl", "wave", "notround", "center", "bulky"],
      inspect: ["তিন দিকে ব্যাস ৩২ সেমির কাছে", "টেবিলে চাপ দিলে টলে না", "মাস্টার্ড বৃত্ত একটানা"],
    },
    {
      id: "wall", name: "Rim", nameBn: "হেলানো কিনারা", preview: { k: "part", product: "halo", index: 1 },
      dims: ["উচ্চতা ৪.৮ সেমি", "১২ সারি, এর মধ্যে নতুন ১১", "নিচে ৩২, উপরে ৩৫.২ সেমি"], cords: [{ cord: "ivory", meters: 6.2 }, { cord: "mustard", meters: 5.4 }],
      start: "তলার শেষ পাকের পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: "নতুন সারি আগের সারির ওপরে, একটু বাইরে হেলে।", direction: "তলার মতোই একই দিকে।",
      checkpoints: ["সারি ২: চারপাশ ১০২.২ সেমি", "সারি ৭: চারপাশ ১০৬.৪ সেমি, এখানে রঙ বদল", "সারি ১২: চারপাশ ১১০.৬ সেমি"], mistakes: ["fold", "leanin", "leanout", "oneside", "rimstep"],
      inspect: ["উচ্চতা চার জায়গায় ৪.৮ সেমি", "হেলানো সব দিকে একই", "উপরের ব্যাস প্রায় ৩৫ সেমি"],
    },
  ],
  assemblyNote: "এই ট্রেতে আলাদা জোড়া দেওয়ার অংশ নেই। তলা ও কিনারা একই কর্ডে একটানা তৈরি হয়। তলা থেকে কিনারা ওঠার জায়গাটিই এর আসল সংযোগ, সেটি এখানে আরেকবার যাচাই করুন।",
  steps: [
    ...cordSteps("halo", ["mustard", "ivory"], "তলায় পাঁচবার রঙ বদলাবে, তাই রঙের সাজের ছবি পাশে রাখুন।", { mustard: "মাঝের বিন্দু, দুটি বৃত্ত ও কিনারার ওপরের ৫ সারি।", ivory: "তলার বেশির ভাগ ও কিনারার নিচের ৭ সারি।" }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([
      {
        id: "flat", title: "সমতল, বাটি আর ঢেউ চিনে নিন", making: "হাতের আন্দাজ",
        action: ["আগের ছোট গোলটি টেবিলে রাখুন।", "কিনারা উঠলে কর্ড বেশি টানা হয়েছে, ঢেউ হলে বেশি ঠেলা হয়েছে।", "৩২ সেমি তলায় এই ভুল বড় হয়ে দেখা দেয়, তাই এখনই হাত আলগা করুন।"],
        needs: [{ text: "৬ পাকের ছোট গোল" }], look: "টেবিল আর কিনারার মাঝে ফাঁক।", result: "আপনি তিনটি অবস্থা আলাদা করে চিনতে পারেন।",
        mistakes: ["bowl", "wave"], diagrams: [sym("flat")], source: 5, topic: "round", status: "reference",
      },
    ]),
    ...roundBase({
      product: "halo", part: "base", what: "ট্রের গোল তলা", base: haloBase, size: 6, src: { start: 2, first: 3, grow: 5, colour: 4 },
      stops: { 19: "এখানে থামুন। ব্যাস ১৫.২ সেমি। টেবিলে রেখে দেখুন তলা একদম সমতল কি না। সমতল না হলে এগোবেন না।" },
      noteFor: (from) => (from > 19 ? "তলা এখন বড়। মেশিনের বাঁ পাশে একই উচ্চতার টেবিল দিন, যেন ওজন না ঝোলে।" : undefined),
    }),
    ...wallSteps({ product: "halo", part: "wall", what: "ট্রের কিনারা", wall: haloWall, shape: "round", angle: 70, angleText: "প্রায় ৭০° (একটু হেলানো)", src: { rise: 6, colour: 7, rim: 8 } }),
    {
      id: "attach-joinline", stage: "assembly", title: "তলা ও কিনারার সংযোগ ঘুরে দেখুন",
      action: ["ট্রে উল্টে তলা ও কিনারার মিলনের দাগটি পুরো ঘুরে দেখুন।", "আঙুলে হালকা চাপ দিয়ে দেখুন কোথাও ফাঁক বা ভাঁজ আছে কি না।"],
      making: "তলা ও কিনারার সংযোগ", look: "প্রথম ১০ সেমি, যেখানে কর্ড ওপরে উঠেছে।", result: "পুরো ঘুরে একই রকম বাঁক, ফাঁক নেই।", mistakes: ["fold", "gap"], diagrams: [sym("rise"), frame("halo", 6)], source: 6, topic: "walls", status: "reference",
    },
    ...finishSteps({
      source: 9, shape: [ironStep("ট্রের তলা", 9)],
      symmetry: { title: "চারদিকে চাপ দিয়ে টলা পরীক্ষা করুন", action: ["ট্রে টেবিলে রাখুন।", "চারদিকে কিনারায় আঙুলে চাপ দিন।", "উপরের ব্যাস দুই দিকে মাপুন।"], dims: ["উপরের ব্যাস প্রায় ৩৫ সেমি"], diagram: { k: "view", product: "halo", index: 0 }, result: "ট্রে টলে না, দুই দিকের ব্যাস সমান।", mistakes: ["bowl", "oneside"] },
    }),
  ],
  extraChecks: [{ id: "lean", title: "কিনারা সব দিকে সমান হেলানো", detail: "উপরের ব্যাস দুই দিকে সমান" }],
};
