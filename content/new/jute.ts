import { bn, bnr, cm, CORD_NAME, metres } from "@/lib/bn";
import { asPart, frame, scene, sym } from "../builders";
import { cordSteps, finishSteps, type LooseStep } from "../common";
import type { Cord, Diagram, Drawing, JuteCord, NewId, Step } from "../types";
import { cordLine, dash, draw, HEX, move, pointer, text } from "./draw";
import { upTo, words } from "./exact";
import { near, stripPlanOf } from "./free";
import { drawing } from "./spec";

/**
 * Shared pieces for the products made of 4mm jute cord. Jute is stiffer and rougher than cotton,
 * so its machine, practice and finishing steps are written apart and never quote a cotton setting.
 */
type Raw = Parameters<typeof asPart>[1][number];
type More = Partial<Omit<Raw, "id" | "title" | "start" | "action" | "look" | "result" | "diagrams">>;
/** One step. Everything about jute is untested, so every step asks for a prototype test. */
export const S = (id: string, title: string, start: string, action: string[], look: string, result: string, diagrams: Diagram[], more: More = {}): Raw => ({ id, title, start, action, look, result, diagrams, status: "prototype", ...more });
export const assembly = (product: NewId, making: string, list: Raw[]): Step[] => asPart({ product, part: "attach", what: making }, list).map((s) => ({ ...s, stage: "assembly" as const, part: undefined }));

/* ------------------------------------------------------------------ cord */
const fuzz: Drawing = drawing("আলগা আঁশ: লম্বাগুলো কাঁচিতে ছেঁটে দিন", [0, 0, 20, 9], cordLine("M1 5H19", "jute", 1, 2.4) + `<g stroke="#12303f" stroke-width="0.09" fill="none">${Array.from({ length: 15 }, (_, i) => `<path d="M${1.6 + i * 1.2} ${i % 2 ? 3.9 : 6.1}q${i % 3 ? 0.5 : -0.4} ${i % 2 ? -0.7 : 0.7} ${i % 3 ? 1.1 : -0.7} ${i % 2 ? -1.3 : 1.3}"/>`).join("")}</g>` + text(10, 1.6, "লম্বা আঁশ ছাঁটুন", 1.1) + pointer("M12.6 1.9L13.4 2.7"), []);
const thick: Drawing = drawing("পাঁচ জায়গায় মোটা মাপুন", [0, 0, 20, 8], cordLine("M1 4H19", "jute", 1, 2) + [2, 6, 10, 14, 18].map((x) => dash(`M${x} 1.8V6.2`, 0.12)).join(""), [{ t: "০.৪ সেমি", v: [3, 5, 20.4], from: 19 }]);
export function juteCord(id: NewId, order: JuteCord[], first: string, notes: Partial<Record<Cord, string>>): Step[] {
  const list = cordSteps(id, order, first, notes).map(words([["4mm ", "৪ মিমি পাটের দড়ি, "]]));
  const at = list.findIndex((s) => s.id === "cord-tape");
  const extra: Step[] = [
    {
      id: "cord-thick", stage: "cord", making: "দড়ি বাছাই", title: "দড়ির মোটা সমান কি না মাপুন", action: ["প্রতি রঙের দড়ি পাঁচ জায়গায় স্কেলে ধরুন।", "মোটা ০.৪ সেমির কাছে হবে।", "খুব মোটা, সরু বা গিঁটওয়ালা অংশ কেটে আলাদা রাখুন।"], needs: [{ text: "স্কেল, কাঁচি" }], dims: ["মোটা প্রায় ০.৪ সেমি"],
      look: "দুই রঙের দড়ি একই মোটা কি না।", result: "যে দড়ি কাজে লাগবে তার মোটা সব জায়গায় প্রায় এক।", warning: "পাটের দড়ির মোটা এক বান্ডিলেও কমবেশি হয়। এক রঙ মোটা আর আরেক রঙ সরু হলে কিনারা ঢেউ খাবে।", mistakes: ["wave"], diagrams: [draw(thick)], source: 1, topic: "quality", status: "prototype",
    },
    {
      id: "cord-dust", stage: "cord", making: "দড়ি বাছাই", title: "ধুলা ঝেড়ে লম্বা আঁশ ছেঁটে দিন", action: ["খোলা জায়গায় দড়ি আলতো ঝেড়ে ধুলা ফেলুন।", "হাতের দস্তানা পরে শুকনো কাপড়ে একবার টেনে মুছুন।", "লম্বা আলগা আঁশ কাঁচি দিয়ে ছেঁটে দিন, টেনে ছিঁড়বেন না।"], needs: [{ text: "মাস্ক, পাতলা দস্তানা, শুকনো কাপড়, কাঁচি" }],
      look: "সাদা কাপড়ে রঙ লাগে কি না।", result: "দড়ি পরিষ্কার, লম্বা আঁশ সুচে জড়াবে না।", warning: "পাট ভেজাবেন না, আগুনের কাছে আঁশ পোড়াবেন না। ভেজা পাট ফুলে যায়, শুকাতে দেরি হয় ও গন্ধ হতে পারে।", mistakes: ["tangle"], diagrams: [draw(fuzz)], source: 1, topic: "safety", status: "prototype",
    },
  ];
  return [...list.slice(0, at), ...extra, ...list.slice(at)];
}

/* ------------------------------------------------------------------ machine */
const samples: Drawing = drawing("একই দড়ি, তিনটি আলাদা সেটিং: ক, খ, গ", [0, 0, 24, 13], ["ক", "খ", "গ"].map((n, i) => { const y = 2 + i * 4, a = [0.45, 0.65, 0.85][i], p = [0.55, 0.8, 1.05][i]; let d = ""; for (let x = 5, k = 0; x < 22.5; x += p, k++) d += `${k ? "L" : "M"}${x.toFixed(2)} ${(y + 0.5 + (k % 2 ? a : -a)).toFixed(2)}`; return cordLine(`M4 ${y}H23`, "jute", 1, 1) + cordLine(`M4 ${y + 1}H23`, "jute", 1, 1) + `<path d="${d}" fill="none" stroke="#12303f" stroke-width="0.3"/><path d="${d}" fill="none" stroke="#fff" stroke-width="0.16"/>` + text(2, y + 1, n, 1.7); }).join(""), []);
const room: Drawing = drawing("সামনে থেকে: সুচ থেকে মেশিনের খাড়া অংশ পর্যন্ত জায়গা", [0, 0, 30, 19], `<path d="M2 17H29V13H25V3H5V6H8V10" fill="none" stroke="#12303f" stroke-width="0.7" stroke-linejoin="round"/><path d="M8 10V15" stroke="#12303f" stroke-width="0.3"/><path d="M6.6 14.4H9.4" stroke="#12303f" stroke-width="0.6"/>` + Array.from({ length: 13 }, (_, i) => `<circle cx="${9.2 + i * 0.95}" cy="16" r="0.46" fill="${HEX.jute}" stroke="#12303f" stroke-width="0.12"/>`).join(""), [{ t: "এই জায়গা মাপুন", h: [8, 25, 8.5], from: 10 }]);
export function juteMachine(o: { double: boolean; big?: string }): Step[] {
  const m = "পাটের জন্য মেশিন পরীক্ষা";
  const list: LooseStep[] = [
    { id: "safety", title: "মেশিন বন্ধ করে সুচ ও সুতা লাগান", action: ["মেশিনের সুইচ বন্ধ করুন।", "আপনার মেশিনে লাগে এমন মোটা কাপড়ের সুচ লাগান।", "শক্ত পলিয়েস্টার সুতা উপর ও নিচে একই লাগান। আঙুল সুচ থেকে অন্তত ৩ সেমি দূরে রাখবেন।"], making: m, needs: [{ text: "দুই বা তিন মাপের মোটা কাপড়ের সুচ" }, { text: "শক্ত পলিয়েস্টার সুতা" }, { text: "চোখের চশমা" }], look: "সুচ সোজা ও শক্ত বসেছে কি না।", result: "সুচ ও সুতা লাগানো, সুইচ এখনো বন্ধ।", warning: "কোন সুচ পাটে চলবে তা এখনো জানা নেই। কটন কর্ডের সুচই চলবে, এমন ধরে নেবেন না। শক্ত দড়িতে সুচ ভেঙে ছিটকে আসতে পারে।", mistakes: ["skip"], diagrams: [scene("powerOff"), scene("fingers")], topic: "safety", status: "prototype" },
    { id: "foot", title: "ফুটের নিচে পাটের দড়ি ঢোকে কি না দেখুন", action: ["মেশিন বন্ধ রাখুন।", "ফুট তুলে নিচে একটি পাটের দড়ি দিন, মোটা ০.৪ সেমি।", o.double ? "তারপর দুটি দড়ি ওপর-নিচ দিন, প্রায় ০.৮ সেমি। এই পণ্যে কিছু জোড়ায় দুই স্তর আছে।" : "এই পণ্যে মেশিনে দুই স্তর সেলাই নেই, একটি ঢুকলেই চলবে।"], making: m, needs: [{ text: "পাটের দড়ির ছোট টুকরা" }], dims: o.double ? ["এক দড়ি ০.৪ সেমি", "দুই দড়ি প্রায় ০.৮ সেমি"] : ["এক দড়ি ০.৪ সেমি"], look: "ফুট নামালে দড়ি নড়াতে পারেন কি না। পাট কটনের মতো চ্যাপ্টা হয় না।", result: "ফুট দড়ির ওপর নামে, দড়ি আটকে যায় না।", warning: o.double ? "দুই স্তর না ঢুকলে জোর করবেন না। সেই জোড়া হাতে মোটা সুচে করবেন, গাইডে হাতের সেলাইও দেওয়া আছে।" : "না ঢুকলে জোর করবেন না, ফুট বদলে দেখুন।", mistakes: ["foot"], diagrams: [scene("footGap", { two: o.double ? 1 : 0 })], topic: "safety", status: "prototype" },
    { id: "needle", title: "হাতের চাকা ঘুরিয়ে সুচের পথ দেখুন", action: ["দুই দড়ির মাঝের খাঁজ ফুটের নিচে রাখুন।", "হাতের চাকা ধীরে কয়েক পাক ঘোরান।", "সুচ বাঁয়ে ও ডানে দুই দড়িতেই নামবে, ফুট বা প্লেটে লাগবে না।"], making: m, needle: "ফুটের ফাঁকের ভেতরে, একবার বাঁ দড়িতে, একবার ডান দড়িতে।", look: "সুচ বাঁকা হয় কি না, শব্দ বা বাধা আছে কি না।", result: "সুচ বাধা ছাড়া নামে ও ওঠে, বাঁকা হয় না।", warning: "সুচ বাঁকা হলে বা ঠেকলে মোটর চালাবেন না। সুচের মাপ বদলে আবার দেখুন।", mistakes: ["skip"], diagrams: [scene("needleClear")], topic: "safety", status: "prototype" },
    { id: "room", title: "মেশিনের ভেতরের ফাঁকা জায়গা মাপুন", action: ["সুচ থেকে মেশিনের ডান দিকের খাড়া অংশ পর্যন্ত মাপুন।", o.big ?? "কাজের বড় অংশ সব সময় মেশিনের বাঁ পাশে রাখবেন, ডান পাশে শুধু নতুন দড়ি।", "মাপটি রেকর্ডে লিখুন।"], making: m, needs: [{ text: "স্কেল বা ফিতা" }], look: "কাজ ঘোরানোর সময় কোথায় ঠেকতে পারে।", result: "কাজ কোন দিকে থাকবে, আগে থেকেই জানা।", warning: "পাটের কাজ শক্ত, কটনের মতো ভাঁজ করে জায়গা করা যায় না। ঠেকলে জোর করে মোড়াবেন না, সেই অংশ হাতে সেলাই করবেন।", mistakes: ["foot"], diagrams: [draw(room)], topic: "safety", status: "prototype" },
    { id: "grid", title: "তিন রকম সেটিংয়ে তিনটি নমুনা বানান", action: ["১৫ সেমির দুটি দড়ি পাশাপাশি রেখে তিন জোড়া বানান।", "প্রতি জোড়ায় জিগজ্যাগের চওড়া ও ঘর একটু একটু করে বদলান। শুরু করুন মেশিনের বইয়ে মোটা কাপড়ের জন্য যা লেখা আছে তা দিয়ে।", "কাগজে ক, খ, গ লিখে প্রতিটির সেটিং পাশে লিখুন।"], making: "প্রথম নমুনা", needs: [{ text: "পাটের দড়ি প্রায় ১ মিটার" }, { text: "কলম, কাগজ" }], count: "৩টি নমুনা", needle: "দুই দড়ির মাঝের খাঁজে, একবার বাঁয়ে, একবার ডানে।", look: "কোনটিতে সেলাই দুই দড়িই ধরেছে, আঁশ কাটেনি।", result: "একটি নমুনা বাকি দুটির চেয়ে ভালো। তার সেটিং লেখা আছে।", warning: "এই গাইডে কোনো সেটিং ঠিক বলে লেখা নেই, কারণ পাটে পরীক্ষা হয়নি। কটন কর্ডের সেটিং এখানে বসাবেন না।", mistakes: ["miss", "skip"], diagrams: [draw(samples), sym("cords")], topic: "position", status: "prototype" },
    { id: "pull", title: "ভালো নমুনাটি টেনে ও বাঁকিয়ে দেখুন", action: ["দুই দড়ি ধরে দুই দিকে টানুন।", "এবার নমুনাটি গোল করে বাঁকান, আবার সোজা করুন, দশবার।", "সুতা ছিঁড়লে বা দড়ি ছুটলে সেটিং বদলে আবার নমুনা বানান।"], making: "প্রথম নমুনা", needs: [{ text: "আগের ধাপের নমুনা" }], count: "১০ বার বাঁকানো", look: "সুতা ছিঁড়ে কি না, দড়ির আঁশ কেটে গেছে কি না।", result: "টানলে ও বাঁকালে কোথাও খোলে না।", warning: "ঘর খুব ঘন হলে সুচ একই জায়গায় বারবার ঢুকে পাটের আঁশ কেটে ফেলতে পারে।", mistakes: ["miss", "gap", "skip"], diagrams: [scene("pullTest")], topic: "quality", status: "prototype" },
    { id: "tension", title: "দুই পিঠ উল্টে সুতার টান দেখুন", action: ["নমুনার দুই পিঠ দেখুন।", "যে পিঠে সুতা সোজা শুয়ে আছে, সেই পিঠের সুতার টান বেশি।", "টান অল্প কমান, আবার নমুনা করুন।"], making: "প্রথম নমুনা", look: "দুই পিঠে জিগজ্যাগ একই রকম কি না।", result: "দুই পিঠেই পরিষ্কার জিগজ্যাগ, সুতা আঁশে আটকে ফুলে নেই।", warning: "প্রতি ২০ থেকে ৩০ মিনিট পর মেশিন বন্ধ করে নিচের ঘর থেকে পাটের আঁশ ব্রাশে পরিষ্কার করুন। আঁশ জমলে টান বদলে যায়।", mistakes: ["tension", "skip"], diagrams: [scene("tension")], topic: "quality", status: "prototype" },
    { id: "ten", title: "পাটের দড়িতে ১০ সারি সেলাই করে চওড়া মাপুন", action: ["২০ সেমি লম্বা ১০টি সারি পাশাপাশি সেলাই করুন।", "স্কেল আড়াআড়ি ধরে ১০ সারির চওড়া মাপুন।", "মাপটি নিচের ঘরে লিখুন। এটি শুধু পাটের পণ্যের জন্য জমা থাকবে।"], making: "মাপের নমুনা", needs: [{ text: "পাটের দড়ি প্রায় ২ মিটার" }, { text: "স্কেল" }], dims: ["এই গাইডের সব মাপ ১০ সারি = ৪.০ সেমি ধরে"], count: "১০ সারি, প্রতিটি ২০ সেমি", look: "স্কেল সারির ঠিক আড়াআড়ি কি না।", result: "চওড়া ৪.০ সেমি হলে গাইডের সব পাক ও সারি ঠিক আছে।", warning: "কটন কর্ডের ১০ সারির মাপ এখানে চলবে না। মাপ ৪.০ না হলে পাক ও সারির সংখ্যা বদলাতে হবে।", mistakes: ["gap", "count"], diagrams: [scene("tenRows")], topic: "position", status: "prototype" },
  ];
  return list.map((s) => ({ ...s, stage: "machine", id: `machine-${s.id}` }));
}

/* ------------------------------------------------------------------ practice */
const bends: Drawing = drawing("একই দড়ি, তিন রকম গোল: কোনটিতে দড়ি ভাঙে না", [0, 0, 24, 9.5], ([[4, 2.6], [12, 1.6], [19.5, 0.8]] as const).map(([x, r]) => cordLine(`M${x - r} 8.6V${2 + r}A${r} ${r} 0 0 1 ${x + r} ${2 + r}V8.6`, "jute", 1, 0.8) + text(x, 9.9, `${bnr(r * 2)} সেমি`, 1)).join(""), []);
export function juteTechnique(c: JuteCord, to: JuteCord | null, extra: LooseStep[]): Step[] {
  const n = CORD_NAME[c], m = "অনুশীলনের টুকরা";
  const list: LooseStep[] = [
    { id: "six", title: "ছয় সারি পাশাপাশি জোড়া দিন", action: ["২০ সেমির ছয়টি সারি একটির পাশে একটি জোড়া দিন।", "সারি শেষে সুচ নিচে রেখে দড়ি গোল করে ঘোরান, কাজ উল্টে নিন।", "প্রতি সারিতে দড়ি শুধু ছুঁয়ে থাকবে, টান দেবেন না।"], making: m, start: "দড়ির এক মাথা থেকে।", needs: [{ cord: c, text: `${n} পাটের দড়ি প্রায় ১.৩ মিটার` }], dims: ["চওড়া প্রায় ২.৪ সেমি"], cord: "নতুন দড়ি আগের সারির গায়ে, ফুটের ডান পাশে।", needle: "শেষ দুই সারির মাঝের খাঁজে।", direction: "একবার যাওয়া, একবার ফেরা।", hold: "দুই হাতে সমতল ধরে রাখুন। মেশিন টানতে না পারলে ধীরে সাথে চলুন, ঠেলবেন না।", count: "৬ সারি", look: "সারি সোজা কি না, টুকরা ধনুকের মতো বেঁকে যায় কি না।", result: "সোজা সমতল টুকরা, আলোতে ফাঁক নেই।", mistakes: ["gap", "miss", "twist"], diagrams: [sym("straight"), sym("strap")], topic: "position", status: "prototype" },
    { id: "bend", title: "দড়ি কত ছোট গোলে ঘোরে দেখুন", action: ["দড়ির এক মাথা হাতে ঘুরিয়ে বড়, মাঝারি ও ছোট তিনটি বাঁক বানান।", "যে বাঁকে দড়ির পাক খুলে যায় বা কোনা পড়ে, সেটি খুব ছোট।", "কোন মাপ পর্যন্ত ঠিক থাকে, লিখে রাখুন।"], making: m, needs: [{ cord: c, text: `${n} পাটের দড়ি ৫০ সেমি` }], dims: ["বাঁকের চওড়া ৫.২, ৩.২ ও ১.৬ সেমি"], hold: "দুই আঙুলে ধীরে গোল করুন, নখে চেপে ভাঁজ করবেন না।", count: "৩টি বাঁক", look: "দড়ির আঁশ ভেঙে সাদা দাগ পড়ে কি না।", result: "নিজের দড়ির সবচেয়ে ছোট নিরাপদ বাঁক জানা আছে।", warning: "দড়ি শক্ত হলে সেলাইয়ের আগে হাতে কয়েকবার এদিক-ওদিক বাঁকিয়ে নরম করুন। পানি দেবেন না।", mistakes: ["ends"], diagrams: [draw(bends)], topic: "curves", status: "prototype" },
    { id: "small", title: "৬ পাকের ছোট গোল বানান", action: ["মাথা তেরছা কেটে ৩ পাক শক্ত করে পেঁচান, আড়াআড়ি দুটি পিন দিন।", "খাঁজ ধরে সেলাই করে মোট ৬ পাক দিন।", "টেবিলে রেখে দেখুন।"], making: m, start: "ঠিক মাঝখান থেকে।", needs: [{ cord: c, text: `${n} পাটের দড়ি প্রায় ০.৬ মিটার` }, { text: "২টি মোটা পিন" }], dims: ["৬ পাকে ব্যাস ৪.৮ সেমি"], needle: "থামলে সুচ ডানের দড়িতে নামানো থাকবে।", direction: "দড়ি ঘড়ির কাঁটার দিকে, কাজ উল্টো দিকে ঘোরে।", hold: "প্রতি ২ সেলাই পর ফুট তুলে একটু ঘোরান।", count: "৬ পাক", look: "মাঝে বড় ফুটো থাকে কি না।", result: "ব্যাস প্রায় ৪.৮ সেমি, টেবিলে সমতল।", warning: "পাট শক্ত বলে প্রথম পাক একটু ফাঁকা থাকতে পারে। ০.৫ সেমির বেশি ফুটো হলে আবার শুরু করুন।", mistakes: ["center", "bowl", "wave"], diagrams: [sym("curve"), sym("turn"), sym("round", [200, 0, 200, 225])], topic: "round", status: "prototype" },
    { id: "join", title: to ? `${n} ও ${CORD_NAME[to]} দড়ি জোড়া দিন` : `${n} দড়ির সাথে নতুন ${n} দড়ি জোড়া দিন`, action: ["দুই মাথা সোজা কেটে মুখোমুখি রাখুন, একটির ওপর আরেকটি নয়।", "দুই পাশে ১ সেমি করে সেলাই সুতা শক্ত করে পেঁচান। পাটের মাথা খুব সহজে খুলে যায়।", "জোড়ার ওপর ২ সেমি সামনে, পেছনে, আবার সামনে জিগজ্যাগ দিন।"], making: m, start: "ছয় সারির নমুনার শেষ সারির মাঝখান থেকে।", needs: [{ cord: c, text: `${n} দড়ির টুকরা` }, ...(to ? [{ cord: to, text: `${CORD_NAME[to]} দড়ির টুকরা` }] : []), { text: "সেলাই সুতা, কাঁচি" }], dims: ["দুই পাশে ১ সেমি সুতা", "জোড়ার ওপর ২ সেমি, তিনবার"], cord: "নতুন দড়ি আগের দড়ির সোজা লাইনে।", needle: "আগের সারি আর জোড়ার মাঝের খাঁজে।", direction: "যেদিকে সেলাই চলছিল সেদিকেই।", hold: "জোড়ার জায়গায় হাতের চাকা ঘুরিয়ে।", count: "১টি জোড়া", look: "আঙুল বুলালে জোড়া উঁচু লাগে কি না।", result: "জোড়া চোখে পড়ে না, টানলে খোলে না।", warning: "আসল কাজে জোড়া সব সময় পেছনের দিকে ফেলুন। পাশাপাশি দুই সারিতে একই জায়গায় জোড়া দেবেন না।", mistakes: ["bulky", "gap"], diagrams: [sym("join")], topic: "joining", status: "prototype" },
    ...extra,
  ];
  return list.map((s) => ({ ...s, stage: "technique", id: `technique-${s.id}` }));
}

/* ------------------------------------------------------------------ finishing */
export function juteFinish(o: { source: number; shape: LooseStep[]; symmetry: Parameters<typeof finishSteps>[0]["symmetry"]; light?: string }): Step[] {
  const m = "শেষ যত্ন";
  const list = finishSteps({
    source: o.source, symmetry: o.symmetry,
    shape: [
      { id: "ends", title: "পাটের কাটা মাথাগুলো বেঁধে লুকান", action: ["প্রতিটি কাটা মাথা খুঁজুন।", "মাথার ০.৫ সেমি আগে সুতা চার পাক শক্ত করে পেঁচিয়ে হাতের সুচে আটকান।", "মাথাটি ভেতরের দিকে শুইয়ে তিনটি ছোট ফোঁড় দিন।"], making: m, needs: [{ text: "মোটা হাতের সুচ, একই রঙের শক্ত সুতা" }], dims: ["মাথা থেকে ০.৫ সেমি"], look: "আঁশ ছড়িয়ে আছে কি না।", result: "কোনো মাথা খোলা নেই, হাতে খোঁচা লাগে না।", warning: "পাটের মাথা না বাঁধলে কয়েক দিনেই খুলে যাবে।", mistakes: ["rimstep"], diagrams: [scene("handNeedle")], source: o.source, topic: "edges", status: "prototype" },
      { id: "fuzz", title: "ওপরের লম্বা আঁশ ছেঁটে দিন", action: ["কাজটি আলোর পাশে ধরুন।", "বাইরে বেরিয়ে থাকা লম্বা আঁশ ছোট কাঁচিতে ছাঁটুন।", "সেলাই সুতা যেন না কাটে।"], making: m, needs: [{ text: "ছোট ধারালো কাঁচি, মাস্ক" }], look: "সব দিক একই রকম পরিষ্কার কি না।", result: "পাটের নিজের খসখসে ভাব আছে, এলোমেলো আঁশ নেই।", warning: "আঁশ আগুনে পোড়াবেন না। পাট খুব তাড়াতাড়ি জ্বলে।", mistakes: ["rimstep"], diagrams: [draw(fuzz)], source: o.source, topic: "edges", status: "prototype" },
      ...o.shape,
    ],
  });
  return list.map((s) => (s.id === "finishing-light" && o.light ? { ...s, warning: o.light } : s.id === "finishing-clean" ? { ...s, extra: undefined, warning: "পাটের জিনিস পানিতে ধোবেন না। শুকনো ব্রাশে পরিষ্কার করুন, শুকনো জায়গায় রাখুন।" } : s.id === "finishing-symmetry" ? { ...s, status: "prototype" } : s));
}
/** Flat jute pieces are pressed dry under a weight. */
export const pressStep = (what: string, source: number): LooseStep => ({
  id: "press", title: "ভারী জিনিসের নিচে চেপে সমান করুন", making: "শেষ যত্ন", action: [`${what} সমতল মেঝেতে দুই পরিষ্কার কাপড়ের মাঝে রাখুন।`, "ওপরে সমান বোর্ড দিয়ে বই বা অন্য ভারী জিনিস চাপান।", "এক রাত রেখে দেখুন।"], needs: [{ text: "দুটি পরিষ্কার কাপড়, বোর্ড, ভারী বই" }], look: "কিনারা ওঠে কি না, মাঝখান ফুলে থাকে কি না।", result: "টেবিলে বা মেঝেতে সব দিক লেগে থাকে।", warning: "ভেজা কাপড় বা ইস্ত্রি আগে ছোট নমুনায় পরীক্ষা করুন। পাটে দাগ পড়তে পারে।", mistakes: ["bowl", "wave"], diagrams: [sym("flat")], source, topic: "quality", status: "prototype",
});
export const shapeStep = (title: string, action: string[], look: string, result: string, diagrams: Diagram[], source: number, warning?: string): LooseStep => ({ id: "shape", title, making: "শেষ যত্ন", action, look, result, diagrams, warning, source, topic: "quality", status: "prototype", mistakes: ["oneside"] });

/* ------------------------------------------------------------------ parts used by several products */
type P = { product: NewId; part: string; what: string };
/** Straight rows sewn side by side, forwards and back. */
export function stripSteps(p: P, o: { cord: JuteCord; len: number; rows: number; source: number; frame?: boolean; copies?: number; ends?: string; prefix?: string }): Step[] {
  const c = o.cord, n = CORD_NAME[c], w = cm(o.rows * 0.4), L = cm(o.len), pre = o.prefix ?? "", plan = (k: number, t: string) => draw(stripPlanOf(o.len, o.rows, c, t, k));
  const more = { source: o.source, topic: "handles" as const, needs: [{ cord: c, text: `${n} দড়ি, একটিতে ${upTo((o.len * o.rows) / 100)}` }] };
  const mid = Math.max(2, Math.ceil(o.rows / 2));
  const list: Raw[] = [
    S(`${pre}one`, `প্রথম সারি ${L} মেপে বিছান`, "দড়ির বাঁধা মাথা থেকে।", ["কাগজে দুটি দাগ দিন, মাঝে এই লম্বা।", "দড়ি এক দাগ থেকে অন্য দাগ পর্যন্ত সোজা বিছান।", "শেষে দড়ি কাটবেন না, গোল করে ঘুরিয়ে ফেরান।"], "দড়ি সোজা, পাক খেয়ে নেই।", `এক সারি, ঠিক ${L}।`, [plan(1, "প্রথম সারি")], { ...more, dims: [`লম্বা ${L}`], cord: "দুই দাগের মাঝে সোজা।", hold: "টেনে লম্বা করবেন না।", mistakes: ["twist"] }),
    S(`${pre}two`, "দুই দড়ি পাশাপাশি রেখে জিগজ্যাগ দিন", "ঘোরানো মাথার দিক থেকে।", ["ফিরতি দড়ি প্রথম দড়ির গায়ে রাখুন।", "মাঝের খাঁজে জিগজ্যাগ দিয়ে শেষ পর্যন্ত যান।", "শুরু ও শেষে ১ সেমি সামনে-পেছনে সেলাই দিয়ে আটকান।"], "দুই দড়িই সেলাইয়ে ধরা পড়েছে কি না।", "দুই সারির সোজা ফিতা, চওড়া ০.৮ সেমি।", [plan(2, "দুই সারি জোড়া"), sym("cords")], { ...more, dims: ["চওড়া ০.৮ সেমি"], cord: "গায়ে গায়ে, একটির ওপর আরেকটি নয়।", needle: "দুই দড়ির মাঝের খাঁজে।", direction: "যেদিক থেকে এসেছেন তার উল্টো দিকে।", hold: "দুই হাতে সমতল ধরে ধীরে।", count: "২ সারি", mistakes: ["miss", "gap"] }),
    ...(o.rows > 2 ? [
      S(`${pre}flip`, "সারি শেষে কাজ উল্টে দিন", "সারির শেষ মাথায়, সুচ তুলে।", ["সুচ ও ফুট তুলুন।", "কাজটি বইয়ের পাতার মতো উল্টান।", "নতুন দড়ি আবার ফুটের ডান পাশে আসবে।"], "নতুন দড়ি বাঁ পাশে পড়ে যায়নি।", "সেলাই করা অংশ বাঁয়ে, নতুন দড়ি ডানে।", [scene("flipWork", { cord: c })], { source: o.source, topic: "handles", count: "প্রতি সারি শেষে একবার", hold: "দুই হাতে ধরে উল্টান।", mistakes: ["twist"] }),
      ...(o.rows > 6 ? [S(`${pre}half`, `${bn(mid)} নম্বর সারি পর্যন্ত যান, তারপর মাপুন`, "আগের সারির শেষ মাথা থেকে।", [`একইভাবে ${bn(mid)} সারি পর্যন্ত জোড়া দিন।`, `লম্বা মাপুন, এখনো ${L} হবে।`, "বেঁকে গেলে শেষ দুই সারি খুলে ঢিলা করে আবার দিন।"], "দুই লম্বা পাশ সোজা কি না।", `চওড়া ${cm(mid * 0.4)}, দুই পাশ সমান্তরাল।`, [plan(mid, `${bn(mid)} সারি পর্যন্ত`)], { ...more, dims: [`চওড়া ${cm(mid * 0.4)}`, `লম্বা ${L}`], cord: "শেষ সারির গায়ে।", needle: "শেষ দুই সারির মাঝের খাঁজে।", direction: "একবার যাওয়া, একবার ফেরা।", count: `${bn(mid - 2)} সারি, মোট ${bn(mid)}`, mistakes: ["twist", "gap", "count"] })] : []),
      S(`${pre}rest`, `মোট ${bn(o.rows)} সারি পুরো করুন`, "আগের সারির শেষ মাথা থেকে।", [`একইভাবে মোট ${bn(o.rows)} সারি দিন।`, `শেষে চওড়া মাপুন: ${w}।`], "সব সারি সমান লম্বা কি না।", `লম্বা ${L}, চওড়া ${w}, সমতল।`, [plan(o.rows, `${bn(o.rows)} সারি`)], { ...more, dims: [`চওড়া ${w}`, `লম্বা ${L}`], cord: "শেষ সারির গায়ে।", needle: "শেষ দুই সারির মাঝের খাঁজে।", direction: "একবার যাওয়া, একবার ফেরা।", hold: "সমতল রেখে, টান ছাড়া।", count: `মোট ${bn(o.rows)} সারি`, mistakes: ["twist", "gap", "count"] }),
    ] : []),
    S(`${pre}lock`, "দুই মাথা আটকান", "শেষ মাথার ২ সেমি আগে থেকে।", [o.ends ?? "দুই মাথায় আড়াআড়ি জিগজ্যাগ দিন, দুবার করে।", "দড়ির কাটা মাথা সুতা পেঁচিয়ে বাঁধুন।"], "কোনো দড়ির মাথা বেরিয়ে আছে কি না।", "দুই মাথা শক্ত, আঁশ খোলে না।", [plan(o.rows, "দুই মাথায় আড়াআড়ি সেলাই"), ...(o.frame ? [frame(p.product, o.source)] : [])], { source: o.source, topic: "edges", needs: [{ text: "সেলাই সুতা, কাঁচি" }], dims: ["আড়াআড়ি সেলাই মাথা থেকে ০.৫ সেমি"], needle: "সব সারির ওপর দিয়ে আড়াআড়ি।", direction: "এক পাশ থেকে অন্য পাশ, আবার ফেরা।", mistakes: ["weak"] }),
    ...((o.copies ?? 1) > 1 ? [S(`${pre}copy`, o.copies === 2 ? "একই মাপে দ্বিতীয়টি বানান" : `একই মাপে মোট ${bn(o.copies!)}টি বানান`, "আবার প্রথম সারি থেকে।", ["একই কাগজের দাগে পরেরটি বানান।", "একটির ওপর একটি রেখে মিলান।"], "লম্বা ও চওড়া মেলে কি না।", "সবগুলো একই মাপের।", [scene("compare", { cord: c, w: o.len, h: o.rows * 0.4 })], { ...more, dims: [`প্রতিটি ${L} × ${w}`], count: `মোট ${bn(o.copies!)}টি`, mistakes: ["handles"] })] : []),
  ];
  return asPart(p, list);
}
/** Round disc comes from roundBase. This closes it neatly. */
export const curl = (d: string, w = 0.14) => move(d, w);
export const metre = (v: number) => metres(v);
export const zoomed = near;
