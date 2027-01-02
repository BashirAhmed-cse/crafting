import { bn, cm } from "@/lib/bn";
import { aroundAt } from "@/lib/geometry";
import { scene } from "../builders";
import { cordSteps, finishSteps, M, machineSteps, measures, techniqueSteps } from "../common";
import { A, B, C, cadence as data, cadenceArt, D, E, EAR, earPlace, line, TASSEL, tasselPlace, tasselPlan } from "../new/cadence";
import { asPart, assemblySteps, because, coil, coilCard, cordsOf, cottonSteps, draw, facts, frame, gauge, handCard, handles, nextCoil, nextWall, photo, plan, S, wallCard, wallSteps } from "../new/cot-guide";
import type { Product } from "../types";

const h = handles("cadence", EAR, { make: 7, join: 7, place: "দুই পাশে", mark: "পেছনের দাগ থেকে চারপাশের চার ভাগের এক ভাগ মেপে পাশের মাঝখান খুঁজুন।", test: "খালি ঝুড়ি দুই কান ধরে তুলুন, তারপর ১ কেজি দিয়ে।", what: "ছোট কান" });
const up = { shape: "round" as const, angle: 90, angleText: "প্রায় ৯০° (খাড়া)" };
const rest = [["b", "২", B, 2], ["c", "৩", C, 3], ["d", "৪", D, 4], ["e", "৫", E, 5]] as const;
export const cadence: Product = {
  ...facts("cadence", data, [4, 8], cadenceArt), name: "Cadence Basket Set", kind: "পাঁচ ঝুড়ির সেট", groups: ["storage", "decor"], levels: ["intermediate"], difficulty: "মাঝারি, সময় বেশি", short: "পাঁচ মাপের গোল ঝুড়ি। নিচে বালি-বাদামি, ওপরে সাদা বা রঙিন ভাগ। ছোট কান আর ঝালর।", size: `ব্যাস ${cm(E.wide)} থেকে ${cm(A.wide)}, উঁচু ${cm(D.high)} থেকে ${cm(A.high)}`,
  feasible: "পাঁচটিই সাধারণ গোল তলা ও খাড়া দেয়াল, তাই সম্ভব মনে হয়। ঝালরের জন্য কর্ডের পাক খোলে কি না, আগে দেখতে হবে।",
  explain: ["এক সেটে পাঁচটি ঝুড়ি, প্রতিটির মাপ ও রঙ আলাদা।", "সব তলা বালি-বাদামি, তাই একসাথে মানায়।", "চারটির পাশে ছোট কান, তিনটির গায়ে সাদা ঝালর।"],
  features: ["প্রতিটি ঝুড়ি আলাদাও বিক্রি করা যায়", "একই নিয়ম পাঁচবার, তাই হাত পাকে", "ছবির মতো নীল, মাস্টার্ড ও পোড়া কমলা ভাগ", "ছোট থেকে বড় পর্যন্ত সব কাজে লাগে"],
  closeUps: [{ step: 4, label: "রঙের জোড়া" }, { step: 6, label: "রঙের ভাগ" }, { step: 8, label: "ঝালর" }],
  plan: plan(10, ["sample"], "বসার ঘর বা শোবার ঘরে সুতা, খেলনা, কাপড় ও গাছের টব রাখা।", "কর্ডের ১৪ সেমি টুকরা কেটে পাক খুলে আঁচড়ে দেখুন। ঝালর না হলে আলাদা পাকানো কটন সুতা কিনুন।", "কাজ সহজ কিন্তু পাঁচটি। আগের গোল ঝুড়িগুলো ঠিক হলে এই সেট ধরুন। ৫ নম্বর দিয়েও শুরু করা যায়।", ["ঝালরে প্রতিটিতে ১৪ সেমির ৩ টুকরা ও ১০ সেমির ১ টুকরা।"]),
  measures: because(measures([["১", A], ["২", B], ["৩", C], ["৪", D], ["৫", E]].map(([n, q], i) => { const x = q as typeof A; return gauge(`n${i + 1}`, `${n} নম্বর ঝুড়ি`, `ব্যাস ${cm(x.wide)} × ${cm(x.high)}`, "বাইরের ব্যাস ও উচ্চতা।", "তলার মাঝ দিয়ে, আর টেবিল থেকে মুখ পর্যন্ত।", "স্কেল", `${bn(x.base.turns)} পাক, ${bn(x.wall.rows)} সারি।`, "তিন দিকে ব্যাস, চার জায়গায় উচ্চতা।"); }).concat([
    gauge("ear", "ছোট কান", `${cm(4)} চওড়া, মুখের ওপরে ${cm(2.8)}`, "কানের দুই পায়ের মাঝের দূরত্ব ও ওপরে কত ওঠে।", "পাশের মাঝখানে।", "স্কেল", "৩ সারি কর্ড।", "দুই আঙুল ঢোকে কি না।"),
    gauge("tassel", "ঝালর", cm(TASSEL.long), "গলা থেকে নিচ পর্যন্ত।", "ঝুলন্ত অবস্থায়।", "স্কেল", "নিচের মাথা সমান কাটা।", "সবগুলো সমান লম্বা।")])),
  { n1: "সবচেয়ে বড়। কম্বলের ভাঁজ বা খেলনা ধরে, তবু মেশিনে ঘোরে।", n2: "সরু ও লম্বা। মোড়ানো তোয়ালে বা ম্যাগাজিন দাঁড়ায়।", n3: "মাঝারি। ছবির মতো ঝালর ঝোলার জায়গা থাকে।", n4: "নিচু, তাই ভেতরের জিনিস সহজে দেখা যায়।", n5: "ছোট টব বা সেলাইয়ের জিনিসের জন্য। ১৩.৬ সেমির ছোট হলে মেশিনে ঘোরানো কঠিন।", ear: "ছবিতে কান ছোট, শুধু সরানোর জন্য।", tassel: "৩ নম্বর ঝুড়ির দেয়ালের অর্ধেকের কম, মেঝেতে লাগে না।" }),
  base: A.base, baseName: "১ নম্বরের তলা", walls: [{ label: "১ নম্বরের দেয়াল", spec: A.wall }, ...rest.map(([k, n, q]) => ({ label: `${n} নম্বরের দেয়াল`, spec: q.wall, part: `${k}wall`, count: 1 }))],
  cordOrder: ["প্রতিটি ঝুড়ি আলাদা করে: তলা থেকে মুখ পর্যন্ত।", "১ নম্বর: বালি-বাদামি, তারপর সাদা।", "২ নম্বর: বালি-বাদামি, নীল, কমলা, মাস্টার্ড, নীল, বালি-বাদামি।", "৩ নম্বর: বালি-বাদামি, নীল, মাস্টার্ড, কমলা।", "৪ নম্বর: বালি-বাদামি, সাদা। ৫ নম্বর: বালি-বাদামি, সরু সাদা, বালি-বাদামি।", "শেষে কান ও ঝালর।"],
  components: [
    coilCard(data, { id: "base", name: "Basket 1 base", nameBn: "১ নম্বরের তলা", base: A.base, row: /^তলা/, inspect: ["সমতল", "গোল"] }),
    wallCard(data, { product: "cadence", index: 1, nameBn: "১ নম্বরের দেয়াল", wall: A.wall, row: /^দেয়াল/, inspect: ["খাড়া, চারপাশ একই"] }),
    ...rest.flatMap(([k, n, q, i]) => [
      coilCard(data, { id: `${k}base`, name: `Basket ${i} base`, nameBn: `${n} নম্বরের তলা`, base: q.base, disc: true, row: new RegExp(`^${n} নম্বরের তলা`), inspect: ["সমতল", "গোল"] }),
      wallCard(data, { id: `${k}wall`, product: "cadence", index: i, name: `Basket ${i} wall`, nameBn: `${n} নম্বরের দেয়াল`, wall: q.wall, row: new RegExp(`^${n} নম্বরের দেয়াল`), inspect: ["রঙের ভাগ টেবিলের সমান্তরাল", "সব জোড়া পেছনে"] }),
    ]),
    { ...handCard(data, { product: "cadence", index: 6, hand: EAR, row: /কান/, nameBn: "ছোট কান" }), count: "৮টি", cordNote: "১ ও ৫ নম্বরে সাদা, ২ নম্বরে বালি-বাদামি, ৩ নম্বরে পোড়া কমলা। প্রতিটিতে দুটি।" },
    { id: "tassel", name: "Tassels", nameBn: "ঝালর", count: "১৪টি", preview: { k: "part", product: "cadence", index: 7 }, dims: [`লম্বা ${cm(TASSEL.long)}`, `${bn(TASSEL.pieces)} টুকরা, প্রতিটি ${cm(TASSEL.cut)}`], cords: cordsOf(data, /ঝালর/), start: "সমান মাপে কাটা টুকরা থেকে।", position: "মাঝখানে ভাঁজ, মাথা নিচে।", direction: "গলায় সুতা পেঁচানো হয় একই দিকে।", checkpoints: ["২ নম্বরে ২টি", "৩ নম্বরে ৮টি", "৫ নম্বরে ৪টি"], mistakes: ["tangle"], inspect: ["সব সমান লম্বা", "টানলে খোলে না"] },
  ],
  assemblyNote: "আগে সব ঝুড়ি শেষ করুন, তারপর কান, সবশেষে ঝালর। ঝালর আগে বসালে সেলাইয়ে আটকে যায়।",
  origin: { photo: photo("cadence"), seen: ["পাঁচটি গোল ঝুড়ি, তিনটি মাপে কাছাকাছি, একটি ছোট।", "নিচে বালি-বাদামি, ওপরে সাদা বা নীল, মাস্টার্ড ও পোড়া কমলা।", "মুখে ছোট কান, গায়ে সাদা ঝালর।"], changed: ["ফোলা দেয়ালের বদলে খাড়া দেয়াল।", "মোটা কর্ডের বদলে ৪ মিমি কর্ড, তাই সারি বেশি।"], unknown: ["আসল মাপ।", "২ নম্বর ঝুড়ির নিচের অংশ, সামনের ঝুড়িতে ঢাকা।", "পেছনের দিকে কয়টি ঝালর।"] },
  steps: cottonSteps([
    ...cordSteps("cadence", ["tan", "ivory", "denim", "mustard", "rust"], "সব তলা বালি-বাদামি, তাই এই কর্ড সবচেয়ে বেশি লাগে।", { tan: "পাঁচ তলা ও নিচের দেয়াল।", ivory: "১ ও ৪ নম্বরের ওপরের ভাগ, কান ও ঝালর।", denim: "২ ও ৩ নম্বরের সরু ভাগ।", mustard: "২ ও ৩ নম্বরের সরু ভাগ।", rust: "৩ নম্বরের ওপরের ভাগ, ২ নম্বরের এক ভাগ।" }),
    ...machineSteps({ double: true }), ...techniqueSteps([]),
    ...coil({ product: "cadence", part: "base", what: "১ নম্বরের গোল তলা", base: A.base, src: { start: 1, first: 1, grow: 2 } }),
    ...wallSteps({ product: "cadence", part: "wall", what: "১ নম্বরের দেয়াল", wall: A.wall, ...up, src: { rise: 3, colour: 4, grow: 5, rim: 5 }, chunk: 10 }),
    ...rest.flatMap(([k, n, q]) => [
      ...nextCoil({ product: "cadence", part: `${k}base`, what: `${n} নম্বরের তলা`, name: `${n} নম্বরের তলা`, like: "১ নম্বরের তলা", base: q.base, src: { start: 6, first: 6, grow: 6 }, frames: false }),
      ...nextWall({ product: "cadence", part: `${k}wall`, what: `${n} নম্বরের দেয়াল`, on: "তলা", like: "১ নম্বর ঝুড়ি", wall: q.wall, ...up, src: { rise: 6, colour: k === "b" ? 6 : undefined, grow: 6, rim: 6 }, fullFirst: false, chunk: 10 }),
    ]),
    ...h.make,
    ...asPart({ product: "cadence", part: "handle", what: "ছোট কান" }, [S("colours", "বাকি কান তিন রঙে বানান", "একই ভাঁজ থেকে।", ["সাদায় মোট ৪টি: ১ ও ৫ নম্বরের জন্য।", "বালি-বাদামিতে ২টি: ২ নম্বরের জন্য।", "পোড়া কমলায় ২টি: ৩ নম্বরের জন্য।"], "আটটি একই মাপের কি না।", "আটটি কান, জোড়া জোড়া করে রাখা।", [{ k: "part", product: "cadence", index: 6 }, draw(line)], { source: 7, topic: "handles", needs: [{ text: "সাদা, বালি-বাদামি ও পোড়া কমলা কর্ড" }], count: "মোট ৮টি", mistakes: ["handles", "count"] })]),
    ...asPart({ product: "cadence", part: "tassel", what: "ঝালর" }, [
      S("cut", "একটি ঝালরের জন্য ৩ টুকরা কাটুন", "কর্ডের খোলা মাথা থেকে।", [`সাদা কর্ড ${cm(TASSEL.cut)} করে ৩ টুকরা কাটুন।`, `বাঁধার জন্য ${cm(TASSEL.tie)} আরেক টুকরা কাটুন।`, "তিন টুকরা পাশাপাশি রেখে মাঝখানে বাঁধার কর্ড দিন।"], "সব টুকরা সমান কি না।", "মাঝখানে বাঁধা তিনটি কর্ড।", [draw(tasselPlan(1))], { source: 8, topic: "edges", needs: [{ cord: "ivory", text: "সাদা কর্ড" }, { text: "কাঁচি, স্কেল" }], dims: [`৩ টুকরা ${cm(TASSEL.cut)}`, `১ টুকরা ${cm(TASSEL.tie)}`], mistakes: ["count"] }),
      S("fold", "মাঝখানে ভাঁজ করে গলায় সুতা পেঁচান", "ভাঁজের মাথা থেকে।", ["তিন টুকরা মাঝখানে ভাঁজ করুন, ছয় মাথা নিচে।", "ভাঁজের ১ সেমি নিচে শক্ত সুতা ৮ বার পেঁচান।", "গিঁট দিয়ে মাথা ভেতরে গুঁজে দিন।"], "টানলে টুকরা বেরিয়ে আসে না।", "ওপরে ছোট গোল মাথা, নিচে ছয়টি কর্ড।", [draw(tasselPlan(2)), draw(tasselPlan(3))], { source: 8, topic: "edges", needs: [{ text: "সাদা শক্ত সুতা" }], dims: ["গলা ভাঁজের ১ সেমি নিচে"], count: "৮ পাক সুতা", mistakes: ["weak"] }),
      S("comb", "পাক খুলে আঁচড়ে নিচ সমান কাটুন", "প্রতিটি কর্ডের নিচের মাথা থেকে।", ["কর্ডের পাক আঙুলে খুলুন।", "মোটা চিরুনি দিয়ে আলতো আঁচড়ান।", `গলা থেকে ${cm(TASSEL.long)} রেখে নিচ সমান কাটুন।`], "আঁশ উঠে যাচ্ছে কি না।", "নরম, ফোলা একটি ঝালর।", [draw(tasselPlan(4))], { source: 8, topic: "edges", needs: [{ text: "মোটা চিরুনি, কাঁচি" }], dims: [`লম্বা ${cm(TASSEL.long)}`], warning: "আগে একটি টুকরায় দেখুন। আপনার কর্ডের পাক না খুললে জোর করবেন না, পাকানো কটন সুতা দিয়ে বানান।", mistakes: ["tangle"] }),
      S("rest", "একই মাপে মোট ১৪টি বানান", "আবার কাটা থেকে।", ["১৪টির টুকরা একসাথে কেটে নিন।", "প্রথমটির পাশে রেখে লম্বা মিলান।"], "সব সমান লম্বা কি না।", "১৪টি ঝালর: ২ নম্বরে ২, ৩ নম্বরে ৮, ৫ নম্বরে ৪।", [{ k: "part", product: "cadence", index: 7 }], { source: 8, topic: "quality", count: "মোট ১৪টি", mistakes: ["count"] }),
    ]),
    ...h.join,
    ...assemblySteps("cadence", "কান ও ঝালর", [
      S("ears", "বাকি তিন ঝুড়িতে একইভাবে কান বসান", "পেছনের মাঝখানের দাগ থেকে।", ["প্রতি ঝুড়িতে দুই কান ঠিক মুখোমুখি বসান।", `চারপাশের চার ভাগের এক ভাগ: ২ নম্বরে ${cm(aroundAt(B.wall, 48) / 4)}, ৩ নম্বরে ${cm(aroundAt(C.wall, 34) / 4)}, ৫ নম্বরে ${cm(aroundAt(E.wall, 32) / 4)}।`, "৪ নম্বরে কান নেই।"], "কানের রঙ ঠিক ঝুড়িতে কি না।", "চার ঝুড়িতে আটটি কান।", [draw(earPlace)], { source: 7, topic: "handles", count: "মোট ৮টি", needle: "কান ও দেয়াল, দুই স্তরের ভেতর দিয়ে।", direction: "চারকোনা ঘর ঘুরে, তারপর ক্রস।", warning: "৫ নম্বর ঝুড়ির মুখ ১৩.৬ সেমি। ফুট না ঢুকলে মোটা সুচে হাতে সেলাই করুন।", mistakes: ["handles", "foot"] }),
      S("tmark", "ঝালরের জায়গা সমান ভাগে দাগ দিন", "সামনের ঠিক মাঝখান থেকে।", [`৩ নম্বরে চারপাশ আট ভাগ করুন, প্রতি ভাগ ${cm(aroundAt(C.wall, 34) / 8)}। মুখ থেকে ${cm(5.2)} নিচে।`, `৫ নম্বরে চার ভাগ, সাদা ভাগের নিচে।`, "২ নম্বরে শুধু দুই কানের নিচে একটি করে।"], "দাগগুলো এক উচ্চতায় কি না।", "১৪টি দাগ।", [draw(tasselPlace)], { source: 8, topic: "joining", needs: [{ text: "ফিতা, পিন" }], mistakes: ["count", "oneside"] }),
      S("tsew", "ঝালরের বাঁধার কর্ড দেয়ালে সেলাই করুন", "প্রথম দাগ থেকে।", ["মোটা সুচে বাঁধার কর্ডের দুই মাথা দেয়ালের ভেতরে টেনে নিন।", "ভেতরে দুটি গিঁট দিন।", "গিঁটের ওপর ৪টি ফোঁড় দিয়ে আটকান, বাড়তি কেটে ফেলুন।"], "ঝালর সোজা ঝোলে কি না।", "ঝালর দেয়ালের গায়ে, টানলে খোলে না।", [scene("handNeedle"), frame("cadence", 8)], { source: 8, topic: "joining", needs: [{ text: "ঝালর, মোটা হাতের সুচ, শক্ত সুতা" }], needle: "দুই সারির মাঝের ফাঁক দিয়ে, বাইরে থেকে ভেতরে।", count: "১৪টি", warning: "ছোট শিশুর ঘরে ঝালরওয়ালা ঝুড়ি দেবেন না, সুতা খুলে মুখে দিতে পারে।", mistakes: ["weak"] }),
    ]),
    ...finishSteps({ source: 9, shape: [{ id: "shape", title: "পাঁচ ঝুড়ি গোল করে বসিয়ে রাখুন", making: "শেষ যত্ন", action: ["প্রতিটি ঝুড়িতে মোড়ানো তোয়ালে ভরুন।", "মুখ আঙুলে গোল করে দিন।", "এক রাত রাখুন।"], look: "উপর থেকে সব মুখ গোল কি না।", result: "পাঁচটিই সোজা দাঁড়ায়।", mistakes: ["notround"], diagrams: [{ k: "view", product: "cadence", index: 2 }, frame("cadence", 9)], source: 9, topic: "quality", status: "prototype" }],
      symmetry: { title: "সেট পাশাপাশি সাজিয়ে মিলান", action: ["পাঁচটি নম্বর ধরে সাজান।", "রঙের ভাগ ও ঝালরের উচ্চতা দেখুন।"], dims: [`১ নম্বর ${cm(A.wide)} × ${cm(A.high)}`, `৫ নম্বর ${cm(E.wide)} × ${cm(E.high)}`], diagram: { k: "view", product: "cadence", index: 4 }, result: "পাঁচটি এক সেটের মতো দেখায়।", mistakes: ["oneside", "count"] } }),
  ]),
  extraChecks: [{ id: "set", title: "পাঁচটি ঝুড়ির মাপ লেখা আছে", detail: "ব্যাস ও উচ্চতা, নম্বর ধরে" }, { id: "tassel", title: "১৪টি ঝালর শক্ত", detail: "একটি একটি করে আলতো টানুন" }, { id: "ears", title: "৮টি কান মুখোমুখি", detail: "৪ নম্বরে কান নেই" }],
};
