import { cm, CORD_NAME } from "@/lib/bn";
import { cordsOfBase, cordsOfWall } from "@/lib/geometry";
import { asPart, frame, roundBase, scene, sym, wallSteps } from "../builders";
import { cordSteps, finishSteps, M, machineSteps, measures, techniqueSteps } from "../common";
import { baseOf, wallOf } from "../handbook";
import type { Cord, Product, Step, WallSpec } from "../types";

const pots: { id: string; nameBn: string; name: string; cord: Cord; band: Cord; index: number; wall: WallSpec; h: number; rows: number }[] = [
  { id: "blue", nameBn: "নীল পাত্র", name: "Tall sky pot", cord: "sky", band: "ivory", index: 1, wall: wallOf("trio", 0, [["sky", 33], ["ivory", 36], ["sky", 38]], 9.6, 9.6), h: 15.2, rows: 38 },
  { id: "yellow", nameBn: "মাস্টার্ড পাত্র", name: "Short mustard pot", cord: "mustard", band: "ivory", index: 3, wall: wallOf("trio", 2, [["mustard", 13], ["ivory", 16], ["mustard", 18]], 9.6, 9.6), h: 7.2, rows: 18 },
  { id: "white", nameBn: "সাদা পাত্র", name: "Medium ivory pot", cord: "ivory", band: "mustard", index: 2, wall: wallOf("trio", 1, [["ivory", 23], ["mustard", 26], ["ivory", 28]], 9.6, 9.6), h: 11.2, rows: 28 },
];
const steps = pots.flatMap((p, i): Step[] => {
  const part = { product: "trio" as const, part: p.id, what: p.nameBn };
  return [
    ...roundBase({ ...part, base: baseOf("trio", 0, p.cord), size: 5, src: { start: 2, first: 3, grow: i ? 9 : 4 }, frames: i === 0 }),
    ...wallSteps({ ...part, wall: p.wall, shape: "round", angle: 90, angleText: "প্রায় ৯০° (খাড়া)", src: { rise: 6, colour: 7, grow: i ? 9 : 8, rim: 8 }, frames: i === 0, fullFirst: i === 0, rim: i ? "short" : "full", stops: { 8: "ওপরের দেয়াল মেশিনের মাথায় লাগলে মুখ হাতে চেপে ওভাল করুন। জোর করবেন না।" } }),
  ];
});

export const trio: Product = {
  id: "trio", name: "Trio Desk Organizer", kind: "ডেস্ক অর্গানাইজার", groups: ["storage", "decor"], levels: ["intermediate", "advanced"], difficulty: "মাঝারি থেকে কঠিন",
  short: "তিন উচ্চতার তিনটি ছোট পাত্র একসাথে জোড়া। কলম, ব্রাশ ও কাঁচি রাখার জন্য।",
  size: "উচ্চতা ১৫.২, ১১.২ ও ৭.২ সেমি", hours: "২ থেকে ৩.৫ ঘণ্টা", weight: "২২০–২৬০ গ্রাম", cordM: 32.3, threadM: 250,
  hero: { src: "/handbook/trio.jpg", w: 1100, h: 1000 }, feasible: "ঝুঁকি আছে। সরু পাত্র মেশিনে আঁটে কি না, আগে পরীক্ষা করুন।",
  explain: ["তিনটি আলাদা গোল পাত্র: নীল সবচেয়ে উঁচু, সাদা মাঝারি, মাস্টার্ড খাটো।", "তিনটির তলা একই মাপের। প্রতিটির গলায় অন্য রঙের ৩ সারির দাগ। শেষে হাতের সুচে তিনটি জোড়া দেওয়া হয়।"],
  features: ["৩টি পাত্র, তলা ৯.৬ সেমি, ১২ পাক", "দেয়াল ৩৮, ২৮ ও ১৮ সারি", "হাতে সেলাই করা তিনটি জোড়া", "তিন রঙেরই ব্যবহার"],
  closeUps: [{ step: 6, label: "তলা থেকে দেয়াল" }, { step: 8, label: "নীল পাত্রের গলা" }, { step: 10, label: "তিন পাত্রের জোড়া" }],
  measures: measures([
    { ...M.height(15.2, 38, "নীল পাত্রের উচ্চতা"), id: "h1" }, { ...M.height(11.2, 28, "সাদা পাত্রের উচ্চতা"), id: "h2" }, { ...M.height(7.2, 18, "মাস্টার্ড পাত্রের উচ্চতা"), id: "h3" },
    M.dia("base", "প্রতিটি তলার ব্যাস", 9.6, 12, "উল্টো করে তলার মাঝখান দিয়ে।"), M.around(30.2, "প্রতিটির চারপাশ (শুরু থেকে শেষ একই)"),
    { id: "wide", label: "জোড়ার পর মোট চওড়া", value: "১৯.৬ সেমি", what: "তিন পাত্র জোড়া দেওয়ার পর পুরো অর্গানাইজারের চওড়া।", where: "উপর থেকে, নীল ও সাদা পাত্রের বাইরের কিনারা।", tool: "স্কেল", mark: "দাগ লাগে না।", check: "জোড়ার আগে পাশাপাশি রেখে দেখে নিন।" },
    { id: "deep", label: "জোড়ার পর মোট গভীরতা", value: "১৮.৩ সেমি", what: "সামনে থেকে পেছন পর্যন্ত।", where: "উপর থেকে, মাস্টার্ড পাত্রের সামনে থেকে পেছনের পাত্র।", tool: "স্কেল", mark: "দাগ লাগে না।", check: "তিন তলা একসাথে টেবিলে বসে কি না।" },
  ]),
  base: baseOf("trio", 0, "sky"), walls: pots.map((p) => ({ label: p.nameBn, spec: p.wall })),
  cordOrder: ["নীল পাত্র: তলা ও ৩৩ সারি নীল, ৩ সারি সাদা, ২ সারি নীল।", "মাস্টার্ড পাত্র: তলা ও ১৩ সারি মাস্টার্ড, ৩ সারি সাদা, ২ সারি মাস্টার্ড।", "সাদা পাত্র: তলা ও ২৩ সারি সাদা, ৩ সারি মাস্টার্ড, ২ সারি সাদা।"],
  components: pots.map((p) => {
    const b = cordsOfBase(baseOf("trio", 0, p.cord));
    const w = cordsOfWall(p.wall);
    return {
      id: p.id, name: p.name, nameBn: p.nameBn, preview: { k: "part", product: "trio", index: p.index },
      dims: [`উচ্চতা ${cm(p.h)}`, "তলা ৯.৬ সেমি, ১২ পাক", "চারপাশ ৩০.২ সেমি"],
      cords: [{ cord: p.cord, meters: b[p.cord] + w[p.cord] }, { cord: p.band, meters: w[p.band] }],
      cordNote: "পাত্র ধরে আলাদা হিসাব হ্যান্ডবুকে নেই। হ্যান্ডবুকের সূত্র দিয়ে এখানে বের করা।",
      start: `ঠিক মাঝখান থেকে, ${CORD_NAME[p.cord]} কর্ডে।`, position: "তলা সমতল, তারপর দেয়াল একদম খাড়া।", direction: "সব সময় একই দিকে।",
      checkpoints: ["১২ পাক: ব্যাস ৯.৬ সেমি", "প্রতি ৫ সারিতে চারপাশ ৩০ সেমি থাকবে", `শেষে উচ্চতা ${cm(p.h)}`],
      mistakes: ["narrow", "center", "fold", "leanin", "leanout", "bulky"] as const,
      inspect: [`উচ্চতা ${cm(p.h)}`, "দেয়াল খাড়া", "তলা অন্য পাত্রের সমান"],
    };
  }).map((c) => ({ ...c, mistakes: [...c.mistakes], preview: c.preview as { k: "part"; product: "trio"; index: number } })),
  assemblyNote: "তিন পাত্রের জোড়া হাতের সুচে হয়, মেশিনে নয়। দাঁড়ানো পাত্র ফুটের নিচে ঢোকে না। জিগজ্যাগ নিয়মের এটিই একমাত্র ব্যতিক্রম।",
  steps: [
    ...cordSteps("trio", ["sky", "mustard", "ivory"], "তিন পাত্রের কর্ড আলাদা করুন।", { sky: "নীল পাত্রের জন্য।", mustard: "মাস্টার্ড পাত্র ও সাদা পাত্রের গলার দাগ।", ivory: "সাদা পাত্র, আর অন্য দুটির গলার দাগ।" }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([
      { id: "potbase", title: "পরীক্ষার পাত্র: ৯.৬ সেমি তলা বানান", making: "পরীক্ষার পাত্র", action: ["আসল পাত্রের আগে যেকোনো রঙে ১২ পাকের গোল তলা বানান।", "ব্যাস ৯.৬ সেমি হলে থামুন।"], needs: [{ text: "যেকোনো রঙের কর্ড, আনুমানিক ১.৮ মি" }], dims: ["ব্যাস ৯.৬ সেমি", "১২ পাক"], direction: "একই দিকে।", count: "১২ পাক", look: "টেবিলে সমতল কি না।", result: "পরীক্ষার তলা তৈরি।", mistakes: ["center", "bowl"], diagrams: [{ k: "coil", base: baseOf("trio", 0, "sky"), from: 1, to: 12 }], source: 5, topic: "round", status: "prototype" },
      { id: "pottest", title: "১০ সারি তুলে মেশিনে আঁটে কি না দেখুন", making: "পরীক্ষার পাত্র", action: ["ওই তলায় ১০ সারি দেয়াল তুলুন।", "মুখ হাতে চেপে ওভাল করুন, যেন ওপরের দেয়াল মেশিনের মাথায় না লাগে।", "১০ সারি জোর ছাড়া হলে তবেই এগোন।"], needs: [{ text: "যেকোনো রঙের কর্ড, আনুমানিক ২.৬ মি" }], dims: ["১০ সারি, উচ্চতা ৪ সেমি"], cord: "দেয়াল টেবিলে শোয়ানো, খোলা মুখ ডানে।", direction: "একই দিকে।", hold: "মুখ হাতে চেপে ওভাল রাখুন।", count: "১০ সারি", look: "দেয়াল মেশিনের মাথায় ঠেকে কি না।", result: "১০ সারি জোর ছাড়া হয়েছে।", warning: "না আঁটলে থামুন। তখন ব্যাস বাড়িয়ে নতুন নকশা করতে হবে, আসল কর্ড নষ্ট করবেন না।", mistakes: ["narrow", "fold"], diagrams: [sym("narrow")], source: 5, topic: "walls", status: "prototype" },
    ]),
    ...steps,
    ...asPart({ product: "trio", part: "attach", what: "তিন পাত্রের জোড়া" }, [
      { stage: "assembly", id: "place", title: "তিন পাত্র জায়গামতো বসিয়ে পিন দিন", action: ["নীল ও সাদা পাশাপাশি রাখুন।", "মাস্টার্ড সামনে, দুটির মাঝখানে রাখুন।", "যেখানে পাত্র ছোঁয়, সেখানে পিন দিন।"], needs: [{ text: "পিন" }], dims: ["মোট চওড়া ১৯.৬ সেমি", "মোট গভীরতা ১৮.৩ সেমি"], look: "তিন তলা একসাথে টেবিলে বসে কি না।", result: "তিন পাত্র ছুঁয়ে আছে, তিনটি জোড়ার জায়গা চিহ্ন দেওয়া।", mistakes: ["count"], diagrams: [sym("pots"), scene("potsPlace", { seam: 0 }), frame("trio", 10)], source: 10, topic: "quality", status: "reference" },
      { stage: "assembly", id: "thread", title: "মোটা হাতের সুচে দুই ফালি সুতা পরান", action: ["মোটা হাতের সুচ নিন।", "দুই ফালি সুতা পরিয়ে মাথায় গিঁট দিন।"], needs: [{ text: "মোটা হাতের সুচ" }, { text: "শক্ত পলিয়েস্টার সুতা" }], look: "সুচ দুই কর্ড ভেদ করতে পারে কি না।", result: "হাতের সেলাইয়ের জন্য সুচ তৈরি।", warning: "মোটা সুচ ঠেলতে আঙুলে ব্যথা লাগতে পারে। থিম্বল থাকলে পরুন।", diagrams: [scene("handNeedle")], source: 10, topic: "safety", status: "reference" },
      ...([["seam1", 1, "নীল ও সাদা পাত্র জোড়া দিন", "১১ সেমি"], ["seam2", 2, "নীল ও মাস্টার্ড পাত্র জোড়া দিন", "৭ সেমি"], ["seam3", 3, "সাদা ও মাস্টার্ড পাত্র জোড়া দিন", "৭ সেমি"]] as const).map(([id, seam, title, len]) => ({
        stage: "assembly" as const, id, title, action: ["সুচ দুই পাত্রের ছোঁয়া কর্ডের ভেতর দিয়ে নিন।", `উপর থেকে নিচে ${len} সেলাই করুন, তারপর নিচ থেকে উপরে ফিরুন।`, "শেষে গিঁট ভেতরে লুকিয়ে দিন।"], needs: [{ text: "হাতের সুচ, দুই ফালি সুতা" }], dims: [`জোড়ার লম্বা ${len}`], needle: "দুই পাত্রের ছোঁয়া কর্ডের ভেতরে, পাত্রের ভেতরে যেন সুতা না দেখা যায়।", direction: "উপর থেকে নিচে, তারপর ফেরা।", hold: "এক হাতে দুই পাত্র চেপে ধরুন।", look: "সেলাই বাইরে থেকে দেখা যায় কি না।", result: "দুই পাত্র একসাথে নড়ে।", mistakes: ["weak" as const], diagrams: [scene("potsPlace", { seam }), sym("pots")], source: 10, topic: "joining" as const, status: "reference" as const,
      })),
      { stage: "assembly", id: "lift", title: "একটি তুলে দেখুন বাকি দুটি ওঠে কি না", action: ["নীল পাত্র ধরে আস্তে তুলুন।", "বাকি দুটি একসাথে উঠলে জোড়া ঠিক আছে।"], look: "কোনো জোড়া ফাঁক হয় কি না।", result: "তিন পাত্র এক হয়ে দাঁড়ায়, একটি তুললে বাকি দুটি ওঠে।", mistakes: ["weak"], diagrams: [frame("trio", 10)], source: 10, topic: "quality", status: "reference" },
    ]).map((s) => ({ ...s, part: undefined })),
    ...finishSteps({ source: 11, shape: [], symmetry: { title: "কলম ও কাঁচি রেখে স্থির কি না দেখুন", action: ["উঁচু পাত্রে কলম, মাঝেরটিতে কাঁচি রাখুন।", "উল্টে যায় কি না দেখুন।", "তিন তলা একসাথে টেবিলে বসে কি না দেখুন।"], diagram: { k: "view", product: "trio", index: 0 }, result: "স্থির থাকে, টলে না।", mistakes: ["bowl", "narrow"] } }),
  ],
  extraChecks: [{ id: "joined", title: "তিন পাত্রের জোড়া শক্ত", detail: "একটি তুললে বাকি দুটি ওঠে" }],
};
