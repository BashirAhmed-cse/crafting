import { bn, bnr, cm, metres } from "@/lib/bn";
import { asPart, rimSteps, roundBase, scene, sym } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { fresh } from "../new/adapt";
import { cordLine, draw, foot, line, move, num, pin, pointer, text, zig, type Pt } from "../new/draw";
import { bigCm, BIG, cordsFor, CUT, endDisc, endX, flourish as data, LINK, layout, mainDisc, oneScroll, plan, region, scrollCm, scrollPart, scrollPath, scrollSvg, scrolls, seams, SMALL, smallCm, total, touch } from "../new/flourish";
import { drawing, hoursOf, rings, totalOf, weightOf } from "../new/spec";
import type { Diagram, Product, Step } from "../types";

const row = (part: RegExp) => data.cordTable.find((r) => part.test(r.part))!;
const r1 = (v: number) => Math.round(v * 10) / 10;
const M1 = r1(bigCm);
const L1 = r1(LINK);
const S1 = r1(smallCm);
const REST = r1(L1 + S1); // from the end of the sewn large coil to the cut
const S = "sky" as const;

/* ---------------------------------------------------------------- drawings */
const straight = (n: number): Diagram => {
  const k = 26 / CUT;
  const x = (v: number) => -13 + v * k;
  return draw(drawing(n === 0 ? `এক টুকরা কর্ড, ${bn(CUT)} সেমি` : "১ নম্বর দাগ: বড় পাক এখানে শেষ হবে", [-13, -1, 26, 2],
    `<path d="M-13 0H13" stroke="#12303f" stroke-width="0.8"/><path d="M-13 0H13" stroke="#6fb2dc" stroke-width="0.58"/>` +
    (n ? `<path d="M${x(M1)} -0.8V0.8" stroke="#12303f" stroke-width="0.22"/>${num(x(M1), -2.1, 1, 1.15)}` : ""),
    n ? [{ t: cm(M1), h: [-13, x(M1), 2.2], from: 0 }] : [{ t: `${bn(CUT)} সেমি`, h: [-13, 13, 2.2], from: 0 }]));
};
/** Large coil sewn, the rest of the cord pulled out straight: where mark 2 goes and where to cut. */
const trimmed = (): Diagram => {
  const q = p.link[0], x0 = q[0], y = -q[1], k = 0.7, x2 = x0 + L1 * k, x3 = x0 + REST * k, x4 = x0 + (CUT - M1) * k;
  return draw(drawing("সেলাই করা পাকের পাশ থেকে মেপে ৩ নম্বরে কাটুন", [-3, y - 3.4, x4 + 3.6, 7.6],
    cordLine(`M${x3 + 0.5} ${y}H${x4}`, S, 0.4) + cordLine(`M${x0} ${y}H${x3}`, S) + cordLine(line(flipY(p.big)), S) + zig(flipY(p.big.slice(40)), 0.13, 0.2) +
    [x0, x2].map((x, i) => `<path d="M${x} ${y - 0.7}V${y + 0.7}" stroke="#12303f" stroke-width="0.2"/>${num(x, y - 1.6, i + 1, 1)}`).join("") + `<path d="M${x3 - 0.4} ${y + 0.9}L${x3 + 0.6} ${y - 0.9}" stroke="#12303f" stroke-width="0.24"/>${num(x3, y - 1.8, 3, 1)}`,
    [{ t: bnr(L1), h: [x0, x2, y + 2.4], from: y }, { t: cm(S1), h: [x2, x3, y + 2.4], from: y }]));
};
const box: [number, number, number, number] = [-3.2, -3.4, 14.2, 6.6];
const p = scrollPath(oneScroll);
const flipY = (l: Pt[]): Pt[] => l.map(([x, y]) => [x, -y]);
const curl = (cx: number, r: number, from: number, to: number) => {
  const a = (from * Math.PI) / 180, b = (to * Math.PI) / 180;
  return `M${(cx + r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}A${r} ${r} 0 0 1 ${(cx + r * Math.cos(b)).toFixed(2)} ${(r * Math.sin(b)).toFixed(2)}`;
};
const bigOnly = (stage: "wind" | "sew"): Diagram => draw(drawing(stage === "wind" ? "বড় পাক: মাথা মাঝখানে, ঘড়ির কাঁটার দিকে" : "মাঝখান থেকে খাঁজ ধরে বাইরে", box,
  scrollSvg(oneScroll, S, { small: 0 }) + (stage === "wind" ? pin(-3, -0.9, 2.4, 0.9) + pin(-0.9, 2.9, 0.9, -2.4) + move(curl(0, 3, -160, -95), 0.2) : zig(flipY(p.big.slice(40)), 0.13, 0.2) + move(curl(0, 3, -160, -95), 0.2) + num(p.link[0][0] + 0.2, -p.link[0][1] - 1, 1, 0.9)), []));
const smallOnly = (stage: "wind" | "sew"): Diagram => draw(drawing(stage === "wind" ? "ছোট পাক: অন্য মাথা থেকে, একই দিকে ঘুরিয়ে" : "ছোট পাক সেলাই, হাতের চাকায়", box,
  scrollSvg(oneScroll, S) + zig(flipY(p.big.slice(40)), 0.13, 0.2) + (stage === "wind" ? pin(5.4, -0.7, 9.7, 0.7) + move(curl(8, 2.2, -160, -80), 0.2) : zig(flipY(p.small.slice(40)), 0.12, 0.18) + num(p.link[1][0] - 0.4, -p.link[1][1] + 1.1, 2, 0.9)), []));
const six = draw(drawing("ছয়টি একই মাপের, ৪টি সোজা আর ২টি উল্টে বসবে", [-3.2, -3, 27, 14],
  [0, 1, 2, 3].map((i) => `<g transform="translate(${(i % 2) * 13.6} ${Math.floor(i / 2) * 7.5})">${scrollSvg({ ...oneScroll, mirror: i % 2 === 1 }, S)}</g>`).join("") + text(5, 4.4, "সোজা", 1.2) + text(18.6, 4.4, "উল্টানো", 1.2), []));
/** Part of the runner, with extra marks on it. */
const near = (caption: string, b: [number, number, number, number], upTo: number, extra: string, dims: Parameters<typeof drawing>[3] = []): Diagram => draw(drawing(caption, b, `<svg x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" viewBox="${b.join(" ")}">${plan(undefined, upTo, upTo > 3)}</svg>${extra}`, dims));
const whole = (caption: string, upTo: number, extra = ""): Diagram => draw(drawing(caption, region, plan(undefined, upTo, false) + extra, []));
const notch: [number, number, number, number] = [3, -17, 20, 19];
const paper = draw({ ...layout(3), caption: "কাগজে একটি লম্বা দাগ, তার ওপর তিনটি বিন্দু" });
const lines = [touch.bigMain, touch.bigEnd, touch.smallMain];

/* ---------------------------------------------------------------- scroll */
const scrollSteps: Step[] = asPart({ product: "flourish", part: "scroll", what: "S-নকশা" }, [
  {
    id: "cut", title: `নীল কর্ড ${bn(CUT)} সেমি করে ৬ টুকরা কাটুন`, start: "কর্ডের টেপ দেওয়া মাথা থেকে।",
    action: [`নীল কর্ড থেকে ${bn(CUT)} সেমি মেপে কাটুন।`, "একই মাপে মোট ৬টি টুকরা করুন।", "প্রতি টুকরার দুই মাথা তেরছা করে কাটুন।"],
    needs: [{ cord: S, text: `নীল কর্ড, ৬ টুকরায় ${metres((CUT * 6) / 100)}` }, { text: "ফিতা, ধারালো কাঁচি" }], dims: [`প্রতি টুকরা ${bn(CUT)} সেমি`, `S-এ লাগে আনুমানিক ${bnr(scrollCm)} সেমি`, `বাড়তি প্রায় ${cm(CUT - scrollCm)} পরে কেটে ফেলবেন`],
    count: "৬ টুকরা", look: "ছয়টি পাশাপাশি রাখলে সমান লম্বা কি না।", result: "ছয়টি সমান নীল টুকরা, দুই মাথা তেরছা।", warning: "আগে একটিই কেটে একটি S বানান। মাপ মিললে বাকি পাঁচটি কাটুন।", mistakes: ["count"], diagrams: [straight(0), scene("slantCut", { cord: S })], source: 3, topic: "curves", status: "prototype",
  },
  {
    id: "marks", title: "কর্ডে ১ নম্বর দাগ দিন", start: "বড় পাকের দিকের মাথা থেকে।",
    action: ["কর্ড টেবিলে সোজা রাখুন, টানবেন না।", `এক মাথা থেকে ${cm(M1)} মেপে ১ নম্বর দাগ দিন।`, "বাকি অংশে এখন দাগ দেবেন না। বড় পাক সেলাইয়ের পর মাপবেন।"],
    needs: [{ text: "ফিতা, কলম" }], dims: [`বড় পাকের অংশ আনুমানিক ${cm(M1)}`],
    look: "কর্ড টেনে লম্বা করে মাপেননি তো।", result: "একটি পরিষ্কার দাগ।", mistakes: ["count"], diagrams: [straight(1)], source: 3, topic: "curves", status: "prototype",
  },
  {
    id: "bigwind", title: `দাগের দিকের মাথা থেকে ${bn(BIG)} পাক পেঁচান`, start: "১ নম্বর দাগের কাছের মাথা মাঝখানে রেখে।",
    action: ["১ নম্বর দাগের কাছের তেরছা মাথা মাঝখানে রাখুন।", `ঘড়ির কাঁটার দিকে ${bn(BIG)} পাক পেঁচান, ১ নম্বর দাগ পর্যন্ত।`, "আড়াআড়ি দুটি পিন দিন।"],
    needs: [{ cord: S, text: "এক টুকরা নীল কর্ড" }, { text: "২টি পিন" }], dims: ["ব্যাস ৪.৮ সেমি"], cord: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে।", hold: "বাঁ হাতে পাক চেপে ধরুন, ডান হাতে পেঁচান।", count: `${bn(BIG)} পাক`,
    look: "দাগটি পাকের কিনারায় এসেছে কি না।", result: "গোল পাক, ব্যাস ৪.৮ সেমি, একটি কর্ড পাশে বেরিয়ে আছে।", warning: "দাগ আগে বা পরে পড়লেও ৬ পাকেই থামুন। পাক সংখ্যাই আসল, বাকিটা পরের ধাপে মেপে কাটবেন।", mistakes: ["center", "count"], diagrams: [bigOnly("wind")], source: 3, topic: "round", status: "prototype",
  },
  {
    id: "bigsew", title: "বড় পাক মাঝখান থেকে সেলাই করুন", start: "ঠিক মাঝখান থেকে।",
    action: ["মাঝখানের ওপর দিয়ে আড়াআড়ি দুইবার সেলাই করে আটকান, তারপর পিন খুলুন।", "মাঝের খাঁজ ধরে জিগজ্যাগ দিয়ে বাইরে আসুন।", "৬ পাক শেষে ১ সেমি পেছনে, ১ সেমি সামনে সেলাই দিয়ে থামুন।"],
    needle: "দুই কর্ডের মাঝের খাঁজে, একবার বাঁ কর্ডে, একবার ডান কর্ডে।", direction: "মাঝখান থেকে বাইরে, ঘড়ির কাঁটার দিকে।", hold: "প্রতি ২ সেলাই পর সুচ নিচে রেখে ফুট তুলে একটু ঘোরান।", dims: ["শেষে ১ সেমি পেছনে, ১ সেমি সামনে"],
    look: "শেষ পাকটি শেষ পর্যন্ত জোড়া লেগেছে কি না।", result: "শক্ত গোল পাক, টানলে খোলে না।", warning: "মাঝের সোজা অংশে সেলাই করবেন না।", mistakes: ["center", "miss", "bowl"], diagrams: [bigOnly("sew"), sym("curve")], source: 3, topic: "round", status: "prototype",
  },
  {
    id: "trim", title: "মেপে বাড়তি কর্ড কেটে ফেলুন", start: "সেলাই করা বড় পাক যেখানে শেষ, সেখান থেকে।",
    action: ["বড় পাক থেকে বেরোনো কর্ড সোজা করে রাখুন, টানবেন না।", `পাকের পাশ থেকে ${cm(L1)} মেপে ২ নম্বর দাগ দিন। এই অংশ সোজা থাকবে।`, `সেখান থেকে আরও ${cm(S1)} মেপে ৩ নম্বর দাগ দিন।`, "৩ নম্বরে তেরছা করে কাটুন। বাড়তি টুকরা ফেলে দিন।"],
    needs: [{ text: "ফিতা, কলম, ধারালো কাঁচি" }], dims: [`সোজা অংশ ${cm(L1)}`, `ছোট পাকের অংশ আনুমানিক ${cm(S1)}`, `মোট ${cm(REST)} রেখে বাকিটা কাটা`], look: "মাপ শুরু হয়েছে পাকের পাশ থেকে, কর্ডের মাথা থেকে নয়।", result: `পাকের পর ঠিক ${cm(REST)} কর্ড, মাথা তেরছা।`, warning: "বাড়তি রেখে দিলে মাঝের অংশ লম্বা হয়ে যায়, S খাঁজে বসে না।", mistakes: ["count"], diagrams: [trimmed(), scene("slantCut", { cord: S })], source: 3, topic: "curves", status: "prototype",
  },
  {
    id: "smallwind", title: `অন্য মাথা থেকে ${bn(SMALL)} পাক পেঁচান`, start: "কর্ডের অন্য মাথা মাঝখানে রেখে।",
    action: ["এইমাত্র কাটা তেরছা মাথা মাঝখানে রাখুন।", `এটিও ঘড়ির কাঁটার দিকে ${bn(SMALL)} পাক পেঁচান, ২ নম্বর দাগ পর্যন্ত।`, "একটি পিন দিন। উপর থেকে দেখলে পুরোটা S-এর মতো হবে।"],
    needs: [{ text: "১টি পিন" }], dims: ["ব্যাস ৩.২ সেমি", "দুই পাকের মাঝখান থেকে মাঝখান ৮ সেমি"], direction: "বড় পাকের মতোই ঘড়ির কাঁটার দিকে।", hold: "বড় পাক টেবিলে চেপে রাখুন, যেন উল্টে না যায়।", count: `${bn(SMALL)} পাক`,
    look: "এক পাক কর্ডের ওপরে আর অন্যটি নিচে, S-এর মতো হয়েছে কি না।", result: "দুই মাথায় দুটি পাক, মাঝে সোজা কর্ড।", warning: "উল্টো দিকে পেঁচালে S না হয়ে C হয়ে যাবে।", mistakes: ["count", "twist"], diagrams: [smallOnly("wind"), draw(scrollPart())], source: 3, topic: "curves", status: "prototype",
  },
  {
    id: "smallsew", title: "ছোট পাক হাতের চাকায় সেলাই করুন", start: "ছোট পাকের ঠিক মাঝখান থেকে।",
    action: ["মাঝখানের ওপর দিয়ে আড়াআড়ি সেলাই করে পিন খুলুন।", "হাতের চাকা ঘুরিয়ে, এক এক সেলাই করে খাঁজ ধরে বাইরে আসুন।", "২ নম্বর দাগে এসে ১ সেমি পেছনে, ১ সেমি সামনে সেলাই দিয়ে সুতা কাটুন।"],
    needle: "দুই কর্ডের মাঝের খাঁজে।", direction: "মাঝখান থেকে বাইরে।", hold: "প্রতি সেলাইয়ে থেমে কাজ একটু ঘোরান। আঙুল সুচ থেকে ৩ সেমি দূরে।", dims: ["ব্যাস ৩.২ সেমি"],
    look: "সুচ সোজা অংশে চলে গেছে কি না।", result: "দুটি শক্ত পাক, মাঝে একটি খোলা কর্ড।", warning: "এত ছোট গোল আপনার মেশিনে ঘোরানো যায় কি না, এই প্রথমটিতেই দেখুন। না পারলে ছোট পাক মোটা হাতের সুচে সেলাই করুন, মাপ একই থাকবে।", mistakes: ["center", "miss", "skip"], diagrams: [smallOnly("sew"), { k: "frame", product: "flourish", step: 3 }], source: 3, topic: "round", status: "prototype",
  },
  {
    id: "six", title: "মোট ৬টি বানিয়ে মিলান", start: "প্রথম S-টি নমুনা হিসেবে সামনে রেখে।",
    action: ["একই ভাবে আরও ৫টি S বানান।", "একটির ওপর আরেকটি রেখে মিলান।", "উল্টে দিলে S উল্টো দিকে ঘোরে। জোড়ার সময় ১ ও ৩ নম্বর খাঁজের ২টি উল্টে বসবে, বাকি ৪টি সোজা।"],
    needs: [{ cord: S, text: `বাকি ৫ টুকরা নীল কর্ড, ${metres((CUT * 5) / 100)}` }], dims: ["বড় পাক ৪.৮ সেমি", "ছোট পাক ৩.২ সেমি"], count: "মোট ৬টি", look: "দুই পাকের দূরত্ব সবগুলোতে একই কি না।", result: "ছয়টি একই মাপের S, টেবিলে সমতল।", mistakes: ["count", "notround", "bowl"], diagrams: [six], source: 3, topic: "quality", status: "prototype",
  },
]);

/* ---------------------------------------------------------------- assembly */
const joinBase = { stage: "assembly" as const, making: "রানারের জোড়া", topic: "joining" as const, status: "prototype" as const };
const join: Step[] = [
  {
    ...joinBase, id: "attach-paper", source: 4, title: "কাগজে জোড়ার নকশা আঁকুন", start: "কাগজের ঠিক মাঝখান থেকে।",
    action: [`${bn(Math.ceil(total.length) + 5)} × ৩৫ সেমি কাগজ নিন, দরকারে কয়েকটি কাগজ টেপ দিয়ে জোড়া দিন।`, "মাঝ বরাবর একটি লম্বা সোজা দাগ টানুন।", `দাগের মাঝখানে একটি বিন্দু দিন। তার দুই পাশে ${cm(endX)} দূরে আরও দুটি বিন্দু দিন।`],
    needs: [{ text: "বড় কাগজ, টেপ, স্কেল, কলম" }], dims: [`বিন্দু থেকে বিন্দু ${cm(endX)}`, "হিসাব: ১৪.৪ + ৮.৮"], look: "তিনটি বিন্দু একই সোজা দাগে কি না।", result: "একটি লম্বা দাগ, তার ওপর তিনটি বিন্দু।", mistakes: ["count"], diagrams: [paper],
  },
  {
    ...joinBase, id: "attach-lay", source: 4, title: "তিন চাকতি বিন্দুর ওপর বসান", start: "মাঝের বড় চাকতি থেকে।",
    action: ["বড় চাকতির মাঝখান মাঝের বিন্দুতে রাখুন।", "ছোট দুই চাকতি দুই পাশের বিন্দুতে রাখুন।", "চাকতি দুটি বড়টির গায়ে ঠিক ছোঁবে। যেখানে ছোঁয় সেখানে দুই চাকতিতেই কলমে দাগ দিন।"],
    needs: [{ text: "৩টি চাকতি, কলম" }], dims: ["ছোঁয়ার জায়গা দুই চাকতির মাঝখানের লাইনে"], look: "ফাঁক থাকলে বা চাকতি চাপাচাপি হলে ব্যাস মেপে দেখুন।", result: "তিন চাকতি এক লাইনে, গায়ে গায়ে।", mistakes: ["notround", "count"], diagrams: [whole("তিন চাকতি এক লাইনে, গায়ে গায়ে", 3, num(-14.4, 0, 1, 2) + num(14.4, 0, 2, 2)), { k: "frame", product: "flourish", step: 4 }],
  },
  {
    ...joinBase, id: "attach-right", source: 4, title: "প্রথম ছোট চাকতি জোড়া দিন", start: "ছোঁয়ার জায়গার ১ সেমি ওপর থেকে।",
    action: ["বড় চাকতি মেশিনের বাঁ পাশে, ছোটটি ডান পাশে রাখুন। দাগ দুটি মুখোমুখি।", "ছোঁয়ার জায়গায় ২ সেমি জিগজ্যাগ দিন।", "একই জায়গায় পেছনে, তারপর আবার সামনে সেলাই করুন।"],
    needs: [{ text: "একই রঙের সেলাই সুতা" }], dims: ["সেলাই ২ সেমি, তিনবার"], cord: "দুই চাকতির শেষ পাক গায়ে গায়ে, একটির ওপর আরেকটি নয়।", needle: "একবার বড় চাকতির কর্ডে, একবার ছোট চাকতির কর্ডে।", direction: "সামনে, পেছনে, আবার সামনে।", hold: "দুই হাতে দুই চাকতি সমান উঁচুতে ধরুন, টানবেন না।", count: "৩ বার, একই জায়গায়",
    look: "উল্টো পিঠেও সেলাই দুই কর্ড ধরেছে কি না।", result: "ছোঁয়ার জায়গা ২ সেমি জুড়ে আটকানো।", warning: "গোলের গায়ে গোল মাত্র ২ সেমির মতো ছোঁয়। এর বেশি জায়গায় জোর করে টেনে সেলাই করবেন না, চাকতি ঢেউ হয়ে যাবে।", mistakes: ["miss", "wave", "weak"],
    diagrams: [near("দুই চাকতির মাঝে ২ সেমি সেলাই", [8, -7, 14, 14], 2, seams.discRight + foot(14.4, 2.6, 1.1) + move("M10.6 5.5V1.2", 0.26), [{ t: "২ সেমি", v: [-1, 1, 19], from: 14.6 }])],
  },
  {
    ...joinBase, id: "attach-left", source: 4, title: "দ্বিতীয় ছোট চাকতি জোড়া দিন", start: "অন্য পাশের দাগ থেকে, ১ সেমি ওপরে।",
    action: ["কাজটি ঘুরিয়ে নিন, যেন জোড়া দেওয়া অংশ মেশিনের বাঁ পাশে যায়।", "দ্বিতীয় ছোট চাকতি ডান পাশে রাখুন।", "একই ভাবে ২ সেমি, তিনবার সেলাই করুন।"],
    dims: ["সেলাই ২ সেমি, তিনবার", `তিন চাকতি মিলে লম্বা ${cm(2 * (endX + 8.8))}`], needle: "দুই চাকতির শেষ দুই কর্ডে।", direction: "সামনে, পেছনে, আবার সামনে।", hold: "বাঁ পাশে ভারী অংশ টেবিলে ভর দিয়ে রাখুন।", count: "৩ বার",
    look: "কাগজের দাগে রেখে দেখুন তিন চাকতি এখনো এক লাইনে কি না।", result: "তিন চাকতি এক টুকরা হয়েছে, সোজা লাইনে।", mistakes: ["miss", "oneside"], diagrams: [whole("দুই জায়গায় জোড়া, তিন চাকতি সোজা লাইনে", 3, seams.discRight + seams.discLeft + num(-14.4, -5, 1, 2) + num(14.4, -5, 2, 2))],
  },
  {
    ...joinBase, id: "attach-notch", source: 5, title: "১ নম্বর খাঁজে S উল্টে বসিয়ে পিন দিন", start: "ডান পাশের ওপরের খাঁজ থেকে।",
    action: ["একটি S উল্টে নিন, যেন নিচের পিঠ ওপরে আসে।", "দুই চাকতির মাঝের খাঁজে এর বড় পাক বসান। এটি দুই চাকতিকেই ছোঁবে।", "ছোট পাক বড় চাকতির গায়ে লাগান।", "তিনটি ছোঁয়ার জায়গায় পিন দিন।"],
    needs: [{ cord: S, text: "১টি S-নকশা" }, { text: "৩টি পিন" }], cord: "মাঝের সোজা কর্ড চাকতির ওপরে উঠবে না, একটু বাইরে থাকবে।", look: "S ছবির মতো বসেছে কি না, আর বড় পাক দুই চাকতিকেই ছুঁয়েছে কি না।", result: "তিন জায়গায় ছোঁয়, কিছু একটির ওপর আরেকটি ওঠেনি।", warning: "পিন সুচের নিচে যাওয়ার আগে খুলে নিন।", mistakes: ["bulky"],
    diagrams: [near("তিনটি ছোঁয়ার জায়গা: ১, ২, ৩", notch, 4, lines.map((q, i) => num(q[0], q[1], i + 1, 1.2)).join("")), { k: "frame", product: "flourish", step: 5 }],
  },
  {
    ...joinBase, id: "attach-three", source: 5, title: "তিনটি ছোঁয়ার জায়গা সেলাই করুন", start: "১ নম্বর জায়গা থেকে: বড় পাক ও বড় চাকতি।",
    action: ["১ নম্বরে প্রায় ১.৪ সেমি সামনে, পেছনে, আবার সামনে সেলাই করুন।", "২ নম্বরে, বড় পাক ও ছোট চাকতির মাঝে, একই ভাবে সেলাই করুন।", "৩ নম্বরে, ছোট পাক ও বড় চাকতির মাঝে, প্রায় ১.২ সেমি সেলাই করুন।"],
    dims: ["১ ও ২ নম্বরে প্রায় ১.৪ সেমি", "৩ নম্বরে প্রায় ১.২ সেমি", "প্রতিটি তিনবার"], needle: "একবার S-এর কর্ডে, একবার চাকতির কর্ডে।", direction: "ছোঁয়ার জায়গা বরাবর, সামনে ও পেছনে।", hold: "হাতের চাকা ঘুরিয়ে ধীরে। আঙুল সুচ থেকে ৩ সেমি দূরে।", count: "৩ জায়গা, প্রতিটি ৩ বার",
    look: "উল্টো পিঠে সেলাই এসেছে কি না।", result: "S তিন জায়গায় আটকানো, খাঁজটি ভরে গেছে। এতে চাকতির জোড়াও শক্ত হয়।", mistakes: ["miss", "weak"], diagrams: [near("ঘন সেলাই তিন জায়গায়", notch, 4, seams.bigMain + seams.bigEnd + seams.smallMain + [[lines[0], -1.7, 1.6], [lines[1], 2.1, 1.4], [lines[2], -1.8, 0.6]].map(([q, dx, dy], i) => num((q as Pt)[0] + (dx as number), (q as Pt)[1] + (dy as number), i + 1, 1.1)).join(""))],
  },
  {
    ...joinBase, id: "attach-others", source: 5, title: "বাকি তিনটি খাঁজে S বসান", start: "২ নম্বর খাঁজ থেকে, ছবির নম্বর ধরে।",
    action: ["২ ও ৪ নম্বর খাঁজে S সোজা বসান, উল্টাবেন না।", "৩ নম্বর খাঁজে S উল্টে বসান, ১ নম্বরের মতো।", "পাশাপাশি দুটি S আয়নার মতো দেখাবে।", "প্রতিটিতে তিন জায়গায় সেলাই করুন।"],
    needs: [{ cord: S, text: "৩টি S-নকশা" }], dims: [`পুরো চওড়া প্রায় ${cm(total.width)}`], direction: "প্রতিটি জায়গায় সামনে, পেছনে, আবার সামনে।", needle: "একবার S-এর কর্ডে, একবার চাকতির কর্ডে।", count: "৩টি S, মোট ৯ জায়গা", look: "ওপর-নিচ আর দুই পাশ আয়নার মতো মেলে কি না।", result: "চারটি S, চার খাঁজে, সমান দেখায়।", mistakes: ["oneside", "weak"],
    diagrams: [whole("চার খাঁজে চারটি S", 7, scrolls.slice(0, 4).map((s, i) => num(s.a[0], -s.a[1], i + 1, 2.6) + text(s.a[0] + (s.a[0] > 0 ? 5 : -5), -s.a[1] + (s.a[1] > 0 ? -2 : 4.4), s.mirror ? "উল্টে" : "সোজা", 3.6, s.a[0] > 0 ? "start" : "end")).join(""))],
  },
  {
    ...joinBase, id: "attach-tips", source: 6, title: "দুই মাথায় শেষ দুটি S জোড়া দিন", start: "ছোট চাকতির একদম বাইরের মাথা থেকে।",
    action: ["কাগজের লম্বা দাগ দেখে ছোট চাকতির শেষ মাথায় দাগ দিন।", "একটি S সোজা রেখে, না উল্টে, বড় পাক সেখানে ঠেকান। ছোট পাক ছবির দিকে থাকবে।", "ছোঁয়ার জায়গায় ১.৪ সেমি, পাঁচবার সেলাই করুন।", "অন্য মাথায়ও S না উল্টে, আধা পাক ঘুরিয়ে বসান। ছোট পাক তখন উল্টো দিকে থাকবে।"],
    needs: [{ cord: S, text: "২টি S-নকশা" }], dims: ["সেলাই প্রায় ১.৪ সেমি, ৫ বার", `পুরো লম্বা প্রায় ${cm(total.length)}`], needle: "একবার S-এর কর্ডে, একবার চাকতির কর্ডে।", direction: "সামনে ও পেছনে, একই জায়গায়।", count: "২টি S", look: "বড় পাকের মাঝখান লম্বা দাগের ওপর আছে কি না।", result: "দুই মাথায় দুটি S, রানার শেষ থেকে শেষ সোজা।",
    warning: "এই দুটি S শুধু এক জায়গায় আটকানো, তাই সবচেয়ে দুর্বল। রানার কখনো S ধরে টানবেন বা তুলবেন না।", mistakes: ["weak", "miss"], diagrams: [near("শেষ মাথায় এক জায়গায় ৫ বার সেলাই", [20, -9, 26, 14], 9, seams.tip + num(touch.tip[0] - 2.4, 2.6, 1, 1.4) + pointer(`M${touch.tip[0] - 1.6} 1.9L${touch.tip[0] - 0.4} 0.7`)), whole("দুই মাথার S একে অন্যের উল্টো দিকে", 9)],
  },
  {
    ...joinBase, id: "attach-test", source: 6, title: "মাঝখান ধরে তুলে জোড়া দেখুন", start: "বড় চাকতির মাঝখান দুই হাতে ধরে।",
    action: ["বড় চাকতি দুই হাতে ধরে রানার আস্তে তুলুন।", "প্রতিটি জোড়া দেখুন, ফাঁক বা খোলা সেলাই আছে কি না।", "যেখানে নড়ে সেখানে একই জায়গায় আরও দুইবার সেলাই করুন।"],
    count: "মোট ১৬টি জোড়া", look: "চাকতির জোড়ায় ভাঁজ পড়ে কি না।", result: "কোনো জোড়া খোলে না। টেবিলে রাখলে আবার সমতল হয়।", mistakes: ["weak", "miss"], diagrams: [whole("সব জোড়ার জায়গা", 9, [touch.discRight, touch.discLeft].map((q) => `<circle cx="${q[0]}" cy="${q[1]}" r="1.6" fill="none" stroke="#12303f" stroke-width="0.4"/>`).join("") + [1, -1].flatMap((sx) => [1, -1].flatMap((sy) => lines.map((q) => `<circle cx="${q[0] * sx}" cy="${q[1] * sy}" r="1.3" fill="none" stroke="#12303f" stroke-width="0.4"/>`))).join("") + [1, -1].map((x) => `<circle cx="${touch.tip[0] * x}" cy="0" r="1.3" fill="none" stroke="#12303f" stroke-width="0.4"/>`).join(""))],
  },
];

const checks = (list: number[]) => list.map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`);
const set = (name: string, note: string, disc: "ivory" | "sky" | "mustard", scroll: "ivory" | "sky" | "mustard") => {
  const t = cordsFor(disc, scroll).at(-1)!;
  return { name, note, draw: drawing(name, region, plan({ disc, scroll }), []), cords: { ivory: t.ivory, mustard: t.mustard, sky: t.sky } };
};
export const flourish: Product = {
  id: "flourish", name: "Flourish Table Runner", kind: "টেবিল রানার", groups: ["dining", "decor"], levels: ["beginner", "intermediate"], difficulty: "সহজ থেকে মাঝারি",
  short: "তিনটি সাদা চাকতি এক সারিতে, চারপাশে ছয়টি নীল S-নকশা।",
  size: `${bnr(total.length)} × ${cm(total.width)}`, hours: hoursOf(data.cordTable, [1, 2]), weight: weightOf(data.cordTable), cordM: totalOf(data.cordTable), threadM: data.threadM,
  hero: { src: "/new/flourish.jpg", w: 1100, h: 620 },
  feasible: "সম্ভব মনে হয়। চাকতি সহজ, আসল পরীক্ষা ছোট পাক ও ছোট ছোট জোড়া।",
  explain: ["মাঝে একটি বড় গোল চাকতি, দুই পাশে দুটি ছোট।", "চাকতির মাঝের চার খাঁজে চারটি S-নকশা বসে, আর দুই মাথায় দুটি।", "সবকিছু এক কর্ড পুরু ও সমতল, তাই টেবিলে শুয়ে থাকে।"],
  features: ["বড় চাকতি ৩৬ পাক, ব্যাস ২৮.৮ সেমি", "ছোট চাকতি ২টি, ২২ পাক, ব্যাস ১৭.৬ সেমি", "S-নকশা ৬টি, প্রতিটি এক টুকরা কর্ডে", "চাকতিতে কোনো রঙ বদল নেই"],
  closeUps: [{ step: 3, label: "একটি S-নকশা" }, { step: 5, label: "খাঁজে তিন জায়গায় জোড়া" }],
  measures: measures([
    { id: "length", label: "পুরো লম্বা", value: cm(total.length), what: "এক মাথার S থেকে অন্য মাথার S পর্যন্ত।", where: "টেবিলে সমতল রেখে, লম্বা দাগ বরাবর।", tool: "ফিতা", mark: "কাগজের নকশায় দুই মাথায় দাগ দিন।", check: "S একটু সরলে এই মাপ ১ থেকে ২ সেমি বদলাতে পারে।" },
    { id: "width", label: "পুরো চওড়া", value: cm(total.width), what: "সামনের ছোট পাক থেকে পেছনের ছোট পাক পর্যন্ত।", where: "সবচেয়ে চওড়া জায়গায়, আড়াআড়ি।", tool: "স্কেল", mark: "দাগ লাগে না।", check: "দুই পাশ মাঝের দাগ থেকে সমান দূরে।" },
    M.dia("main", "বড় চাকতির ব্যাস", 28.8, 36, "ঠিক মাঝখান দিয়ে, তিন দিকে।"),
    { ...M.dia("end", "ছোট চাকতির ব্যাস", 17.6, 22, "ঠিক মাঝখান দিয়ে, তিন দিকে।"), check: "দুই ছোট চাকতি একটির ওপর আরেকটি রাখলে মেলে।" },
    { id: "centres", label: "চাকতির মাঝখান থেকে মাঝখান", value: cm(endX), what: "বড় চাকতির মাঝখান থেকে ছোট চাকতির মাঝখান।", where: "কাগজের লম্বা দাগ বরাবর।", tool: "স্কেল", mark: "১৪.৪ + ৮.৮ সেমি।", check: "দুই পাশে একই।" },
    M.dia("big", "S-এর বড় পাক", 4.8, 6, "পাকের মাঝখান দিয়ে।"), M.dia("small", "S-এর ছোট পাক", 3.2, 4, "পাকের মাঝখান দিয়ে।"),
  ]),
  base: mainDisc, walls: [],
  cordOrder: ["সাদা কর্ডে মাঝের বড় চাকতি, একটানা।", "সাদা কর্ডে দুটি ছোট চাকতি, একটির পর একটি।", `নীল কর্ড ${bn(CUT)} সেমি করে ৬ টুকরা, ছয়টি S-এর জন্য।`],
  components: [
    { id: "base", name: "Centre disc", nameBn: "মাঝের বড় চাকতি", disc: mainDisc, preview: { k: "coil", base: mainDisc, from: 1, to: 36 }, dims: ["ব্যাস ২৮.৮ সেমি", "৩৬ পাক"], cords: [{ cord: "ivory", meters: row(/^মাঝের/).ivory }], start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: checks([9, 18, 27, 36]), mistakes: ["center", "bowl", "wave", "notround"], inspect: ["তিন দিকে ব্যাস ২৮.৮ সেমির কাছে", "টেবিলে সমতল", "কিনারায় ধাপ নেই"] },
    { id: "end", name: "End discs", nameBn: "পাশের ছোট চাকতি", count: "২টি", disc: endDisc, preview: { k: "coil", base: endDisc, from: 1, to: 22 }, dims: ["ব্যাস ১৭.৬ সেমি", "২২ পাক"], cords: [{ cord: "ivory", meters: row(/^দুই পাশের/).ivory }], cordNote: "দুটি চাকতি মিলে।", start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে।", direction: "ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: checks([8, 15, 22]), mistakes: ["center", "bowl", "wave", "count"], inspect: ["দুটি একটির ওপর আরেকটি রাখলে মেলে", "প্রতিটিতে ঠিক ২২ পাক"] },
    { id: "scroll", name: "S-scrolls", nameBn: "S-নকশা", count: "৬টি", preview: draw(scrollPart()), dims: ["বড় পাক ৪.৮, ছোট পাক ৩.২ সেমি", `প্রতিটি কাটা ${bn(CUT)} সেমি, পরে ছেঁটে প্রায় ${bnr(scrollCm)}`], cords: [{ cord: S, meters: row(/^ছয়টি/).sky }], cordNote: "ছয়টি মিলে, ছেঁটে ফেলা অংশসহ।", start: "কর্ডের দুই মাথা থেকে, দুই দিকেই মাঝখান থেকে বাইরে।", position: "দুই মাথায় পাক, মাঝে সোজা কর্ড।", direction: "দুই পাকই ঘড়ির কাঁটার দিকে, তাতে S হয়।", checkpoints: ["৬ পাক: ব্যাস ৪.৮ সেমি", "৪ পাক: ব্যাস ৩.২ সেমি", "দুই পাকের মাঝখান থেকে মাঝখান ৮ সেমি"], mistakes: ["center", "count", "miss"], inspect: ["ছয়টি একই মাপের", "টেবিলে সমতল", "মাঝের কর্ডে সেলাই নেই"] },
  ],
  assemblyNote: "প্রথমে তিন চাকতি এক লাইনে জোড়া। তারপর চার খাঁজে চারটি S, প্রতিটি তিন জায়গায়। সবশেষে দুই মাথায় দুটি S। কাগজের নকশা টেবিলে বিছিয়ে তার ওপর মিলিয়ে কাজ করবেন।",
  tools: [{ id: "paper", title: `বড় কাগজ, ${bn(Math.ceil(total.length) + 5)} × ৩৫ সেমি`, detail: "জোড়ার নকশা আঁকার জন্য। কয়েকটি কাগজ টেপ দিয়ে জোড়া দিলেও হবে" }],
  palettes: [set("সাদা চাকতি, নীল S", "হালকা ও পরিষ্কার। গাইডের মূল সাজ।", "ivory", "sky"), set("পুরো সাদা", "সবচেয়ে শান্ত, মূল ছবির মতো।", "ivory", "ivory"), set("সাদা চাকতি, মাস্টার্ড S", "উষ্ণ। কাঠের টেবিলে মানায়।", "ivory", "mustard")],
  origin: {
    photo: { src: "/new/ref/flourish.webp", w: 720, h: 900 },
    seen: ["মাঝে বড় ও দুই পাশে ছোট গোল চাকতি, এক সারিতে।", "ছোট-বড় পাকের S-নকশা, ছয়টি গোনা যায়, একটির কিছু অংশ ঢাকা।", "পুরোটা সাদা কর্ডে।"],
    changed: ["S-নকশা নীল কর্ডে।", "পাশের চারটি S খাঁজের ভেতরে বসানো, যেন বড় পাক দুই চাকতিকেই ধরে। এতে জোড়া বেশি শক্ত হওয়ার কথা।"],
    unknown: ["আসল মাপ।", "অংশগুলো ঠিক কীভাবে জোড়া।", "নিচের দিক।"],
  },
  steps: fresh([
    ...cordSteps("flourish", ["ivory", "sky"], "চাকতি তিনটি সাদা, S-নকশা নীল।", { ivory: "তিনটি চাকতি। বড়টি আগে, তারপর দুটি ছোট।", sky: `ছয়টি S-নকশা। পরে ${bn(CUT)} সেমি করে ৬ টুকরা কাটবেন।` }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([{
      id: "touch", title: "দুই ছোট গোল জোড়া দিয়ে টানুন", making: "জোড়ার নমুনা", start: "ছোঁয়ার জায়গার একটু ওপর থেকে।",
      action: ["৬ পাকের আরেকটি ছোট গোল বানান।", "দুই গোল পাশাপাশি রেখে ছোঁয়ার জায়গায় ১ সেমি জিগজ্যাগ দিন, সামনে, পেছনে, আবার সামনে।", "দুই হাতে ধরে টানুন।"],
      needs: [{ text: "৬ পাকের দুটি ছোট গোল" }], dims: ["সেলাই প্রায় ১ সেমি, তিনবার"], needle: "একবার বাঁ গোলের কর্ডে, একবার ডান গোলের কর্ডে।", look: "সেলাই দুই গোলের কর্ডই ধরেছে কি না।", result: "টানলে জোড়া খোলে না।", warning: "এই রানারের সব জোড়া এভাবেই হবে। এখানে না টিকলে বড় কাজ শুরু করবেন না।", mistakes: ["miss", "weak"],
      diagrams: [draw(drawing("দুই গোলের ছোঁয়ার জায়গায় সেলাই", [-5.2, -2.6, 10.4, 5.2], [-2.4, 2.4].map((x) => `<g transform="translate(${x} 0)">${rings({ ...endDisc, turns: 6, segs: [{ cord: "ivory", from: 1, to: 6 }] })}</g>`).join("") + zig([[0, -0.6], [0, 0.6]], 0.24, 0.16), [{ t: "১ সেমি", v: [-0.6, 0.6, 6], from: 0.4 }]))], topic: "joining", status: "prototype", extra: true,
    }]),
    ...roundBase({ product: "flourish", part: "base", what: "রানারের মাঝের চাকতি", base: mainDisc, size: 6, src: { start: 1, first: 1, grow: 2 }, stops: { 18: "এখানে থামুন। ব্যাস ১৪.৪ সেমি। টেবিলে রেখে দেখুন একদম সমতল কি না। না হলে এগোবেন না।" }, noteFor: (from) => (from > 21 ? "চাকতি এখন বড়। মেশিনের বাঁ পাশে টেবিলে ভর দিয়ে রাখুন, যেন ওজন না ঝোলে।" : undefined) }),
    ...roundEdge("base", "বড় চাকতির"),
    ...roundBase({ product: "flourish", part: "end", what: "পাশের ছোট চাকতি", base: endDisc, size: 6, src: { start: 1, first: 1, grow: 2 }, frames: false }),
    ...roundEdge("end", "ছোট চাকতির"),
    ...asPart({ product: "flourish", part: "end", what: "দ্বিতীয় ছোট চাকতি" }, [{
      id: "second", title: "দ্বিতীয় ছোট চাকতি বানিয়ে মিলান", start: "ঠিক মাঝখান থেকে, প্রথমটির মতো।", action: ["একই ভাবে ২২ পাকের আরেকটি চাকতি বানান।", "দুটি একটির ওপর আরেকটি রেখে কিনারা মিলান।"],
      needs: [{ cord: "ivory", text: `সাদা কর্ড, আনুমানিক ${metres(row(/^দুই পাশের/).ivory / 2)}` }], dims: ["ব্যাস ১৭.৬ সেমি"], direction: "ঘড়ির কাঁটার দিকে বাইরে।", needle: "দুই কর্ডের মাঝের খাঁজে।", count: "২২ পাক", look: "একটি বড় হলে পাক আবার গুনুন।", result: "দুটি চাকতি একই মাপের, দুটিই সমতল।", mistakes: ["count", "notround"], diagrams: [draw(drawing("একটির ওপর আরেকটি রেখে কিনারা মিলান", [-9.6, -9.6, 20, 20], `<g transform="translate(0.8 0.8)">${rings(endDisc)}</g>${rings(endDisc)}`, [])), { k: "coil", base: endDisc, from: 1, to: 22 }], source: 2, topic: "round", status: "reference",
    }]),
    ...scrollSteps,
    ...join,
    ...finishSteps({ source: 6, shape: [ironStep("রানার", 6)], symmetry: { title: "দুই পাশ আয়নার মতো মেলে কি না দেখুন", action: ["রানার কাগজের নকশার ওপর রাখুন।", "পুরো লম্বা ও চওড়া মাপুন।", "মাঝের দাগ থেকে দুই পাশের S-এর দূরত্ব মিলান।"], dims: [`লম্বা প্রায় ${cm(total.length)}`, `চওড়া প্রায় ${cm(total.width)}`], diagram: { k: "view", product: "flourish", index: 0 }, result: "দুই পাশ সমান, পুরোটা টেবিলে শুয়ে থাকে।", mistakes: ["oneside", "wave"] } }),
  ]),
  extraChecks: [
    { id: "line", title: "তিন চাকতি এক লাইনে", detail: "মাঝখান তিনটি একই সোজা দাগে" },
    { id: "joins", title: "১৬টি জোড়াই শক্ত", detail: "মাঝখান ধরে তুললে কোনোটি খোলে না" },
  ],
};
function roundEdge(part: string, edge: string): Step[] {
  return asPart({ product: "flourish", part, what: "চাকতির কিনারা" }, rimSteps("ivory", 2, "short", edge, "আগের পাকের"));
}
