import { bn, cm } from "@/lib/bn";
import { asPart, frame, roundBase, scene, sym } from "../builders";
import { M, measures } from "../common";
import { draw } from "../new/draw";
import { CLOCK, upTo } from "../new/exact";
import { assembly, juteCord, juteFinish, juteMachine, juteTechnique, pressStep, S, stripSteps } from "../new/jute";
import { cordsIn, discEnd, juteFacts, juteSteps, juteTools } from "../new/jute-guide";
import { card, CENTRE, CORNER, corner, CREAM, EDGE, firstRow, HALF, meadow as data, metresOf, ROWS, rowCm, SAGE, sideAt, TAB, tabFold, touchPlan, upTo as till } from "../new/meadow";
import type { Product } from "../types";

const { photo, ...facts } = juteFacts("meadow", data, { w: 735, h: 918 }, [1, 2.5], "সেজ সবুজ, আইভরি ও বাদামি");
const side = cm(2 * EDGE), D = cm(2 * HALF);
const f = { source: 3, topic: "square" as const };
const rows = (id: string, a: number, b: number, c: "sage" | "cream", source: number, extra: string) =>
  S(id, `সারি ${bn(a)} থেকে ${bn(b)} সেলাই করুন`, "এক সোজা পাশের মাঝখানের দাগ থেকে, একটানা।", ["দড়ি আগের সারির বাইরের গায়ে রেখে চলুন।", "কোণায় সুচ নিচে রেখে ফুট তুলে অল্প অল্প ঘোরান, তিন-চারবারে।", extra], "চার পাশ সোজা ও চার কোণা একই রকম গোল কি না।", `চারকোনা ফ্রেম, বাইরে ${cm(sideAt(b))}।`, [draw(till(b, `${bn(b)} সারি পর্যন্ত`)), draw(corner(b))], { ...f, source, needs: [{ cord: c, text: `${c === "sage" ? "সেজ সবুজ" : "আইভরি"} দড়ি, এই ধাপে ${upTo(metresOf(a, b))}` }], dims: [`${bn(b)} সারি শেষে ${cm(sideAt(b))} × ${cm(sideAt(b))}`, `শেষ সারি ${cm(rowCm(b))} লম্বা`], cord: "আগের সারির বাইরের গায়ে, সমতল।", needle: "শেষ দুই সারির মাঝের খাঁজে।", direction: CLOCK, hold: "পাশে সোজা টেবিলের ওপর, কোণায় দড়ি একটু ঢিলা।", count: `${bn(b - a + 1)} সারি, মোট ${bn(b)}`, mistakes: ["bowl", "wave", "gap", "oneside"] });
const frames = asPart({ product: "meadow", part: "frame", what: "চারকোনা ফ্রেম" }, [
  S("card", "শক্ত কাগজে গোল কোণার ছাঁচ কাটুন", "কাগজের মাঝখানের যোগ চিহ্ন থেকে।", [`${D} × ${D} চারকোনা আঁকুন।`, `চার কোণা ${cm(CORNER)} ব্যাসার্ধে গোল করুন, একটি ছোট বাটি ধরে আঁকলে সহজ।`, "কেটে নিন, চার পাশের মাঝখানে দাগ দিন।"], "দুই কোনাকুনি মাপ সমান কি না।", "একটি পরিষ্কার ছাঁচ, চারটি দাগ।", [draw(card)], { ...f, source: 2, needs: [{ text: "শক্ত কাগজ, স্কেল, কাঁচি" }], dims: [`${D} × ${D}`, `কোণার গোল ${cm(CORNER)}`], mistakes: ["oneside"] }),
  S("first", "ছাঁচের চারপাশে প্রথম দুই সারি দিন", "নিচের পাশের মাঝখানের দাগ থেকে, কোণা থেকে নয়।", ["দড়ির বাঁধা মাথা ছাঁচের গায়ে টেপ দিয়ে আটকান।", "দুই পাক ঘোরান, গায়ে গায়ে, আট জায়গায় পিন দিন।", "মাঝের খাঁজে জিগজ্যাগ দিন, কাগজে সুচ লাগাবেন না।"], "দড়ি কোণায় ছাঁচ থেকে সরে গেছে কি না।", `দুই সারির ফ্রেম, বাইরে ${cm(sideAt(2))}।`, [draw(firstRow), frame("meadow", 2)], { ...f, source: 2, needs: [{ cord: "sage", text: `সেজ সবুজ দড়ি, এই ধাপে ${upTo(metresOf(1, 2))}` }, { text: "৮টি পিন, টেপ" }], dims: [`প্রথম সারি ${cm(rowCm(1))}`, `২ সারি শেষে ${cm(sideAt(2))}`], cord: "ছাঁচের গায়ে, টান ছাড়া।", needle: "দুই সারির মাঝের খাঁজে।", direction: CLOCK, hold: "ছাঁচসহ টেবিলে সমতল ধরে।", count: "২ সারি", mistakes: ["miss", "oneside"] }),
  rows("a", 3, 8, "sage", 3, "প্রতি দুই সারি পর টেবিলে রেখে দেখুন।"),
  rows("b", 9, SAGE, "sage", 3, "শেষে নিচের পাশের মাঝখানে থামুন।"),
  S("colour", "সবুজ কেটে আইভরি জোড়া দিন", "নিচের পাশের মাঝখানের দাগে।", ["সবুজ দড়ি দাগে সোজা কাটুন, মাথায় সুতা পেঁচান।", "আইভরির বাঁধা মাথা মুখোমুখি রাখুন।", "জোড়ার ওপর ২ সেমি তিনবার সেলাই করুন।"], "জোড়া উঁচু লাগে কি না।", "রঙ বদলেছে নিচের পাশে, সোজা জায়গায়।", [sym("join"), draw(till(SAGE, "সবুজ ফ্রেম শেষ"))], { ...f, topic: "colour", needs: [{ cord: "cream", text: `আইভরি দড়ি, মোট ${upTo(metresOf(SAGE + 1, ROWS))}` }, { cord: "sage", text: "সেজ সবুজ দড়ির শেষ মাথা" }, { text: "কাঁচি, সেলাই সুতা" }], dims: ["জোড়ার ওপর ২ সেমি, তিনবার"], cord: "আইভরি সবুজের সোজা লাইনে।", needle: "আগের সারি আর জোড়ার মাঝের খাঁজে।", direction: CLOCK, warning: "কোণায় জোড়া দেবেন না, খুলে যেতে পারে।", mistakes: ["bulky", "gap"] }),
  rows("c", SAGE + 1, ROWS, "cream", 4, "চার সারি আইভরি হলে থামুন।"),
  S("end", "শেষ মাথা মিশিয়ে ছাঁচ খুলুন", "শেষ মাথার ৪ সেমি আগে থেকে।", ["নিচের পাশের মাঝখানে শেষ ৩ সেমি তেরছা কাটুন।", "আগের সারির গায়ে শুইয়ে তিনবার সেলাই করুন।", "ছাঁচ আলতো ঠেলে বের করুন।"], "কিনারায় ধাপ আছে কি না।", `${side} ফ্রেম, ভেতরে ${D} ফাঁকা।`, [sym("end"), frame("meadow", 4)], { source: 4, topic: "edges", needs: [{ text: "কাঁচি, সেলাই সুতা" }], dims: ["তেরছা কাটা ৩ সেমি", "সেলাই ৪ সেমি, তিনবার"], needle: "শেষ দুই সারির মাঝের খাঁজে।", direction: "সামনে, পেছনে, আবার সামনে।", mistakes: ["rimstep"] }),
]);
const j = { source: 5, topic: "joining" as const };
const attach = assembly("meadow", "গোল, ফ্রেম ও ফিতা", [
  S("place", "গোলটি ফ্রেমের মাঝে বসান", "ফ্রেমের চার পাশের মাঝখানের দাগ থেকে।", ["সমতল টেবিলে ফ্রেম রাখুন, মাঝে গোলটি বসান।", "গোলের কিনারা চার পাশের ঠিক মাঝখানে ছোঁবে।", "চারটি পিন দিন। বড় হলে গোলের শেষ পাক খুলুন, ছোট হলে এক পাক দিন।"], "চার কোণার ফাঁক একই মাপের কি না।", "গোলটি মাঝখানে, চার কোণা খোলা।", [draw(touchPlan)], { ...j, needs: [{ text: "৪টি পিন" }], dims: [`গোল ও ফ্রেমের ভেতর দুটিই ${D}`], count: "৪ জায়গা", mistakes: ["oneside"] }),
  S("sew", "চার ছোঁয়ার জায়গা সেলাই করুন", "নিচের পাশের মাঝখান থেকে।", ["প্রতি জায়গায় ২ সেমি জিগজ্যাগ দিন, তিনবার।", "ঘুরে চার জায়গা শেষ করুন।", "উল্টো পিঠে প্রতিটিতে চারটি হাতের ফোঁড় দিন।"], "গোলটি ফ্রেমের চেয়ে উঁচু বা নিচু কি না।", "গোল ও ফ্রেম এক সমান, টানলে নড়ে না।", [draw(touchPlan), scene("handNeedle")], { ...j, needs: [{ text: "শক্ত সবুজ সুতা, মোটা হাতের সুচ" }], dims: ["প্রতি জায়গায় ২ সেমি, তিনবার"], cord: "গোলের শেষ পাক ফ্রেমের প্রথম সারির গায়ে।", needle: "একবার গোলে, একবার ফ্রেমে।", direction: CLOCK, hold: "সমতল রাখুন, তুলে ধরবেন না।", count: "৪ জায়গা", mistakes: ["weak", "miss"] }),
  S("tab", "ফিতা ওপরের কিনারায় ভাঁজ করে সেলাই করুন", "ওপরের পাশের মাঝখানের দাগ থেকে।", ["ফিতা কিনারার ওপর দিয়ে ভাঁজ করুন, সামনে ও পেছনে সমান।", `ভাঁজের মাথায় ${cm(0.8)} ফাঁক রাখুন, তাতেই ঝোলানো যাবে।`, "নিচের দিকে হাতে যোগ চিহ্নের মতো সেলাই দিন, সব স্তর ভেদ করে।"], "ফিতা ঠিক মাঝখানে ও সোজা কি না।", "ওপরে বাদামি ফিতা, ছোট ফাঁকসহ।", [draw(tabFold), frame("meadow", 5)], { ...j, topic: "handles", needs: [{ text: "বাদামি ফিতা, মোটা সুচ, শক্ত বাদামি সুতা" }], dims: ["সামনে ও পেছনে সমান লম্বা"], needle: "সামনের ফিতা, ফ্রেম ও পেছনের ফিতা, তিন স্তর ভেদ করে।", direction: "কোনাকুনি, তারপর উল্টো কোনাকুনি।", count: "যোগ চিহ্ন, দুবার করে", warning: "তিন স্তর মোটা, তাই হাতে সেলাই। শক্ত সুচে আঙুলের টুপি পরুন।", mistakes: ["weak", "oneside"] }),
  S("test", "ফিতা ধরে ঝুলিয়ে দেখুন", "ফিতা ধরে।", ["ফিতা ধরে তুলে দশবার আলতো টানুন।", "গোলের চার জোড়া আঙুলে চাপ দিন।"], "ফিতার গোড়ায় ফ্রেম বেঁকে যায় কি না।", "সোজা ঝোলে, কোনো জোড়া নড়ে না।", [scene("pullTest")], { ...j, topic: "quality", count: "১০ বার", mistakes: ["weak"] }),
]);

export const meadow: Product = {
  ...facts, name: "Meadow Square Tray", kind: "চারকোনা সমতল ট্রে", groups: ["dining", "decor"], levels: ["beginner"], difficulty: "সহজ", short: "মাঝে সেজ সবুজ গোল, চারপাশে গোল কোণার চারকোনা ফ্রেম ও আইভরি কিনারা।", size: `${side} × ${side}`,
  feasible: "সম্ভব মনে হয়। সব কাজ সমতল। খেয়াল রাখার জায়গা কোণা, দড়ি টান দিলে কিনারা উঠে যাবে।",
  explain: ["মাঝের সবুজ গোলটি আলাদা বানানো হয়।", "শক্ত কাগজের ছাঁচের চারপাশে চারকোনা ফ্রেম হয়, ১৩ সারি সবুজ, ৪ সারি আইভরি।", "গোলটি ফ্রেমের মাঝে চার জায়গায় জোড়া, চার কোণায় ছোট ফাঁক থাকে।", "ওপরে ছোট বাদামি ফিতা।"],
  features: ["সেজ সবুজ মাঝখান ও ফ্রেম", "আইভরি কিনারা", `গোল ${D}, ১৮ পাক`, `ফ্রেম ${bn(ROWS)} সারি, কোণা গোল`, "চার কোণায় নকশার ফাঁক", "পুরোটা সমতল"],
  closeUps: [{ step: 1, label: "মাঝের গোল" }, { step: 4, label: "আইভরি কিনারা" }, { step: 5, label: "ফিতাসহ ট্রে" }],
  measures: measures([
    { id: "side", label: "এক পাশের মাপ", value: side, what: "ট্রের এক সোজা পাশ থেকে উল্টো পাশ।", where: "মাঝখান বরাবর, দুই দিকে।", tool: "স্কেল", mark: "নিচের পাশের মাঝখানের দাগ থেকে।", check: "দুই দিকের পার্থক্য ০.৫ সেমির কম।" },
    { id: "diag", label: "কোনাকুনি মাপ", value: "দুটি সমান", what: "এক গোল কোণা থেকে উল্টো কোণা।", where: "মাঝখান দিয়ে, দুবার।", tool: "ফিতা", mark: "দুই কোনাকুনি মাপ লিখে রাখুন।", check: "পার্থক্য ০.৭ সেমির কম হলে ট্রে বাঁকা নয়।" },
    M.dia("base", "মাঝের গোলের ব্যাস", 2 * HALF, 18, "গোলের মাঝখান দিয়ে।"),
    { id: "open", label: "ফ্রেমের ভেতরের ফাঁকা", value: `${D} × ${D}`, what: "ছাঁচ খোলার পর ভেতরের জায়গা।", where: "দুই সোজা পাশের মাঝখানে।", tool: "স্কেল", mark: "কাগজের ছাঁচের মাপ।", check: "গোলের ব্যাসের সমান।" },
    { id: "edge", label: "আইভরি কিনারার চওড়া", value: cm(CREAM * 0.4), what: "সবুজের শেষ থেকে ট্রের শেষ।", where: "চার পাশে।", tool: "স্কেল", mark: "৪ সারি × ০.৪ সেমি।", check: "চার পাশে সমান।" },
    { id: "tab", label: "ফিতার মাপ", value: `${cm(TAB.len)} × ${cm(TAB.rows * 0.4)}`, what: "ভাঁজ করার আগে ফিতার লম্বা ও চওড়া।", where: "টেবিলে সোজা রেখে।", tool: "স্কেল", mark: "৫ সারি।", check: "ভাঁজের পর সামনে-পেছনে সমান।" },
  ]),
  base: CENTRE, walls: [], baseName: "মাঝের গোল", cordOrder: ["সেজ সবুজে মাঝের গোল।", "সেজ সবুজে ফ্রেমের ১৩ সারি।", "আইভরিতে শেষ ৪ সারি।", "বাদামিতে ছোট ফিতা।"],
  components: [
    { id: "base", name: "Centre coil", nameBn: "মাঝের গোল", preview: { k: "coil", base: CENTRE, from: 1, to: 18 }, dims: [`ব্যাস ${D}`, "১৮ পাক"], cords: cordsIn(data, /^মাঝের/), start: "ঠিক মাঝখান থেকে।", position: "গায়ে গায়ে, সমতল।", direction: CLOCK, checkpoints: [5, 10, 15, 18].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "notround"], inspect: [`তিন দিকে ${D}`, "টেবিলে সমতল"] },
    { id: "frame", name: "Square frame", nameBn: "চারকোনা ফ্রেম", preview: { k: "part", product: "meadow", index: 1 }, dims: [`বাইরে ${side}`, `ভেতরে ${D}`, `${bn(ROWS)} সারি`], cords: cordsIn(data, /^চারকোনা/), start: "নিচের পাশের মাঝখান থেকে।", position: "ছাঁচের গায়ে, তারপর আগের সারির বাইরে।", direction: CLOCK, checkpoints: [2, 8, 13, 17].map((n) => `${bn(n)} সারি: ${cm(sideAt(n))}`), mistakes: ["bowl", "wave", "oneside", "bulky"], inspect: ["চার কোণা একই রকম গোল", "রঙের জোড়া সোজা পাশে"] },
    { id: "tab", name: "Hanging tab", nameBn: "ঝোলানোর ফিতা", preview: { k: "part", product: "meadow", index: 2 }, dims: [`${cm(TAB.len)} × ${cm(TAB.rows * 0.4)}`, "৫ সারি"], cords: cordsIn(data, /^ঝোলানোর/), start: "দড়ির বাঁধা মাথা থেকে।", position: "সারি পাশাপাশি, সমতল।", direction: "একবার যাওয়া, একবার ফেরা।", checkpoints: ["২ সারি: ০.৮ সেমি", "৫ সারি: ২ সেমি"], mistakes: ["twist", "weak"], inspect: ["সোজা", "দুই মাথা আটকানো"] },
  ],
  assemblyNote: "আগে গোল ও ফ্রেম জোড়া, সবশেষে ফিতা। গোল ও ফ্রেমের মাপ না মিললে জোর করে বসাবেন না।",
  tools: [...juteTools, { id: "card", title: "শক্ত কাগজ ২০ × ২০ সেমি", detail: "ফ্রেমের ছাঁচের জন্য" }],
  origin: { photo, seen: ["সেজ সবুজ গোল মাঝখান, চারপাশে গোল কোণার ফ্রেম।", "চার কোণায় ছোট ফাঁক।", "বাইরে আইভরি কিনারা।", "ওপরে বাদামি চামড়ার ফিতা ও বোতাম।"], changed: ["চামড়ার ফিতার জায়গায় বাদামি পাটের ফিতা, বোতাম নেই।", "ছবির দড়ি মোটা মনে হয়, তাই পাক ও সারি বেশি।"], unknown: ["আসল মাপ।", "উল্টো পিঠ।", "ছবিতে খাড়া দেয়াল দেখা যায় না, তাই গাইড সমতল।", "গোল ও ফ্রেমের জোড়া কীভাবে দেওয়া।"] },
  steps: juteSteps([
    ...juteCord("meadow", ["sage", "cream", "brown"], "বেশির ভাগ কাজ সেজ সবুজে। গোল ও ফ্রেম একই বান্ডিল থেকে কাটুন, রঙ মিলবে।", { sage: "মাঝের গোল ও ফ্রেমের ১৩ সারি।", cream: "ফ্রেমের শেষ ৪ সারি।", brown: "শুধু ঝোলানোর ফিতা।" }),
    ...juteMachine({ double: false }),
    ...juteTechnique("sage", "cream", [{ id: "corner", title: "একটি গোল কোণা সেলাই করে দেখুন", making: "কোণার নমুনা", start: "এক সোজা পাশ থেকে।", action: [`কাগজে ${cm(CORNER)} ব্যাসার্ধের একটি কোণা কাটুন।`, "তার গায়ে চার সারি সেলাই করুন, কোণায় ফুট তুলে ঘোরান।", "টেবিলে রেখে দেখুন কোণা ওঠে কি না।"], needs: [{ cord: "sage", text: "সবুজ দড়ি প্রায় ৮০ সেমি" }], dims: [`কোণার গোল ${cm(CORNER)}`], needle: "দুই সারির মাঝের খাঁজে।", direction: "ঘড়ির কাঁটার দিকে।", hold: "কোণায় দড়ি ঢিলা রাখুন।", count: "৪ সারি", look: "কোণা উঁচু হলে দড়ি টান পড়েছে।", result: "কোণা সমতল ও গোল।", mistakes: ["bowl", "gap"], diagrams: [draw(corner(4))], topic: "square", status: "prototype" }]),
    ...roundBase({ product: "meadow", part: "base", what: "মাঝের সবুজ গোল", base: CENTRE, size: 7, src: { start: 1, first: 1, grow: 1 } }),
    ...discEnd({ product: "meadow", part: "base", what: "মাঝের সবুজ গোল" }, { cord: "sage", source: 1, size: `ব্যাস ${D}`, done: "গোল সমতল, কিনারায় ধাপ নেই।" }),
    ...frames, ...stripSteps({ product: "meadow", part: "tab", what: "ঝোলানোর ফিতা" }, { cord: "brown", len: TAB.len, rows: TAB.rows, source: 5 }), ...attach,
    ...juteFinish({ source: 5, shape: [pressStep("ট্রেটি", 5)], light: "চার কোণার খোলা জায়গা নকশার অংশ। শুধু পাশাপাশি সারির মাঝের ফাঁক খুঁজুন।", symmetry: { title: "চার পাশ ও দুই কোনাকুনি মিলান", action: ["দুই দিকে পাশের মাপ নিন।", "দুই কোনাকুনি মাপ নিন।", "আইভরি কিনারা চার পাশে মাপুন।"], dims: [`${side} × ${side}`, `কিনারা ${cm(CREAM * 0.4)}`], diagram: draw(data.views[0]), result: "চারকোনা সোজা, বাঁকা নয়।" } }),
  ]),
  extraChecks: [{ id: "corners", title: "চার কোণা একই রকম গোল", detail: "ফাঁকগুলোও সমান" }, { id: "colour", title: "সবুজ মাঝখান, আইভরি কিনারা", detail: "রঙের জোড়া নিচের পাশে" }, { id: "hot", title: "গরম পাত্র দেওয়া হয়নি", detail: "তাপে পরীক্ষা হয়নি, তাই গরম জিনিস রাখবেন না" }],
};
