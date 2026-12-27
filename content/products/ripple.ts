import { bn, cm, metres } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import { asPart, roundBase, scene, wallSteps } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { basketPalettes, fresh } from "../new/adapt";
import { cordLine, draw, foot, HEX, line, move, num, pin, pointer, text, zig, type Pt } from "../new/draw";
import { DEPTH, INSIDE, ripple as data, STRIP, stripCords, stripPart, stripSegs, stripSvg, template, topPlan, trayBase as base, trayWall as wall, wave, waveLine } from "../new/ripple";
import { drawing, hoursOf, topSize, totalOf, weightOf } from "../new/spec";
import type { Cord, Diagram, Product, Step } from "../types";

const t = topSize(base, wall);
const row = (p: RegExp) => data.cordTable.find((r) => p.test(r.part))!;
const at = (n: number) => `সারি ${bn(n)}: উচ্চতা ${cm(heightAt(wall, n))}, চারপাশ ${cm(aroundAt(wall, n))}`;
const L = STRIP / 2;
type Box = [number, number, number, number];
type Dims = Parameters<typeof drawing>[3];
const d = (caption: string, box: Box, inner: string, dims: Dims = []): Diagram => draw(drawing(caption, box, inner, dims));
/** Strip with a seam on the groove above row `n`. */
const groove = (n: number, a = -L + 0.4, b = L - 0.4) => zig([[a, -0.4 * n], [b, -0.4 * n]], 0.16, 0.34);
const FLAT: Box = [-L, -6.4, STRIP, 7.4];
/** Left end of the strip, large. */
const near = (caption: string, x: number, inner: string, dims: Dims = []): Diagram => d(caption, [x, -4.4, 9, 6], `<svg x="${x}" y="-4.4" width="9" height="6" viewBox="${x} -4.4 9 6">${inner}</svg>`, dims);
const flipY = (p: Pt[]): Pt[] => p.map(([x, y]) => [x, -y]);
const TRAY: Box = [-12, -12, 24, 24];
/** Cut through floor and divider. */
const cut = (caption: string, stage: 0 | 1): Diagram => {
  const c = (x: number, y: number, h: Cord) => `<circle cx="${x}" cy="${y}" r="0.2" fill="${HEX[h]}" stroke="#12303f" stroke-width="0.035"/>`;
  let s = "";
  for (let i = -5; i <= 5; i++) s += c(i * 0.4, 0.2, "ivory");
  for (let i = 0; i < 5; i++) s += c(0, -0.2 - 0.4 * i, i ? "ivory" : "mustard");
  if (stage) s += `<path d="M-0.4 0.42V0.05L0.14 -0.22M0.4 0.42V0.05L-0.14 -0.22M-0.4 0.42H0.4" fill="none" stroke="#12303f" stroke-width="0.07" stroke-linecap="round" stroke-linejoin="round"/>`;
  return d(caption, [-2.4, -2.2, 4.8, 2.9], `<g transform="translate(0 -0.4) scale(1)">${s}</g>`, []);
};

const strip = { status: "prototype" as const, source: 6, topic: "joining" as const };
const stripSteps: Step[] = asPart({ product: "ripple", part: "divider", what: "ঢেউ দেয়ালের ফালি" }, [
  {
    ...strip, id: "first", title: "মাস্টার্ড কর্ড ২৮ সেমি কেটে পাশে সাদা রাখুন", start: "ফালির বাঁ মাথা থেকে।",
    action: ["মাস্টার্ড কর্ড ঠিক ২৮ সেমি কাটুন। এটি ফালির নিচের কিনারা।", "সাদা কর্ডের মাথা বাঁ দিকে মিলিয়ে পাশে রাখুন। সাদা কর্ড কাটবেন না।", "দুই মাথায় ও মাঝখানে পিন দিন।"],
    needs: [{ cord: "mustard", text: "মাস্টার্ড কর্ড, ২৮ সেমি" }, { cord: "ivory", text: `সাদা কর্ড, পুরো ফালিতে আনুমানিক ${metres(stripCords().ivory)}` }, { text: "৩টি পিন, ফিতা" }], dims: ["ফালির লম্বা ২৮ সেমি", "দুই কর্ডে চওড়া ০.৮ সেমি"], cord: "দুই কর্ড সোজা, গায়ে গায়ে, টেবিলের ওপর সমতল।", look: "কর্ড টেনে লম্বা করে মাপেননি তো।", result: "দুটি কর্ড পাশাপাশি, বাঁ মাথা সমান।", mistakes: ["count", "gap"],
    diagrams: [d("নিচে মাস্টার্ড, ওপরে সাদা", [-L, -2, STRIP, 3], stripSvg(2) + [-12.6, 0, 12.6].map((x) => pin(x, -2, x, 0.5, 0.9)).join(""), [{ t: "২৮ সেমি", h: [-L, L, 2.4], from: 0 }])],
  },
  {
    ...strip, id: "sew1", title: "প্রথম খাঁজ সোজা সেলাই করুন", start: "বাঁ মাথা থেকে।",
    action: ["১ সেমি সামনে, ১ সেমি পেছনে সেলাই দিয়ে আটকান।", "খাঁজ ধরে সোজা জিগজ্যাগ দিন। পিন আগে আগে খুলুন।", "অন্য মাথায় ১ সেমি পেছনে, আবার সামনে সেলাই দিয়ে থামুন।"],
    needle: "একবার মাস্টার্ডে, একবার সাদায়।", direction: "এক মাথা থেকে অন্য মাথায়, সোজা।", hold: "দুই কর্ড হাতে সোজা রাখুন, টানবেন না।", dims: ["সেলাই ২৮ সেমি"], look: "সেলাই দুই কর্ডই ধরেছে কি না।", result: "দুই কর্ডের সোজা ফালি, বাঁকা নয়।", mistakes: ["miss", "gap", "skip"],
    diagrams: [near("বাঁ মাথা থেকে খাঁজ ধরে সোজা", -L, stripSvg(2) + groove(1, -L + 0.3, -8.4) + foot(-8.2, -0.4, 0.8, -90) + move("M-12 -2.6H-8.6", 0.16))], topic: "machine",
  },
  {
    ...strip, id: "back", title: "মাথায় সাদা কর্ড ঘুরিয়ে ফিরিয়ে আনুন", start: "ফালির ডান মাথা থেকে।",
    action: ["ফালির মাথায় সাদা কর্ড গোল করে উল্টো দিকে ঘোরান।", "ফিরতি কর্ড আগের সাদা কর্ডের গায়ে রাখুন।", "মাথায় পিন দিয়ে ধরে ফালি ঘুরিয়ে নিন, তারপর সেলাই করুন।"],
    cord: "মাথায় ছোট গোল মোড়, কোনাকুনি ভাঁজ নয়।", needle: "দুই সাদা কর্ডের মাঝের খাঁজে।", direction: "ডান মাথা থেকে বাঁ মাথায় ফিরে।", hold: "মোড়টি আঙুলে চেপে ধরুন, আঙুল সুচ থেকে ৩ সেমি দূরে।", dims: ["লম্বা ২৮ সেমি", "৩ কর্ডে চওড়া ১.২ সেমি"], count: "এটি ৩ নম্বর সারি", look: "মোড় মাস্টার্ড কর্ডের মাথার বাইরে চলে যায় কি না।", result: "তিন কর্ডের ফালি, মাথা সমান।", warning: "প্রতিবার একই জায়গায় ঘোরান। আগে ঘোরালে ফালি সরু হবে, পরে ঘোরালে মাথা ছড়াবে।", mistakes: ["ends", "count"],
    diagrams: [near("মাথায় গোল মোড়, একই জায়গায়", L - 7, stripSvg(3) + move(`M${L + 0.7} -0.4Q${L + 1.5} -1.1 ${L + 0.7} -1.5`, 0.14) + num(L - 3, -2.6, 3, 0.7))],
  },
  {
    ...strip, id: "rows", title: "একই ভাবে ১২ নম্বর সারি পর্যন্ত যান", start: "আগের সারি যেখানে শেষ, সেই মাথা থেকে।",
    action: ["প্রতি মাথায় সাদা কর্ড ঘুরিয়ে সারি বাড়ান।", "প্রতি ৩ সারি পর ফালি টেবিলে রেখে লম্বা মাপুন।", "১২ নম্বর সারি শেষে সাদা কর্ড মাথায় কেটে সেলাই দিয়ে আটকান।"],
    needs: [{ cord: "ivory", text: `সাদা কর্ড, এই ধাপে আনুমানিক ${metres((9 * STRIP) / 100)}` }], dims: ["৬ সারি: চওড়া ২.৪ সেমি", "১২ সারি: চওড়া ৪.৮ সেমি", "লম্বা সব সময় ২৮ সেমি"], cord: "প্রতিটি কর্ড আগের কর্ডের গায়ে, সোজা।", needle: "নতুন কর্ড আর আগের কর্ডের মাঝের খাঁজে।", direction: "এক সারি যায়, পরের সারি ফেরে।", hold: "ফালি সমতল রাখুন। এক দিকে টানলে ফালি বাঁকা হয়।", count: "মোট ১২ সারি: ১ মাস্টার্ড, ১১ সাদা",
    look: "ফালির দুই লম্বা কিনারা সোজা কি না।", result: "২৮ × ৪.৮ সেমির সোজা ফালি।", mistakes: ["count", "wave", "gap", "miss"], diagrams: [d("১২ সারি পর্যন্ত, দুই কিনারা সোজা", FLAT, stripSvg(12), [{ t: "২৮ সেমি", h: [-L, L, 2.4], from: 0 }, { t: "৪.৮", v: [-4.8, 0, L + 1.8], from: L }])],
  },
  {
    ...strip, id: "top", title: "ওপরে মাস্টার্ডের দুই সারি দিন", start: "সাদা কর্ড যেখানে শেষ, সেই মাথা থেকে।",
    action: ["মাস্টার্ড কর্ডের মাথা ফালির মাথায় মিলিয়ে রাখুন।", "একবার গিয়ে, ঘুরিয়ে, একবার ফিরে মোট ২ সারি সেলাই করুন।", "শেষ মাথা ফালির মাথায় কেটে সামনে, পেছনে, আবার সামনে সেলাই দিন।"],
    needs: [{ cord: "mustard", text: "মাস্টার্ড কর্ড, আনুমানিক ৬০ সেমি" }], dims: ["পুরো ফালি ২৮ × ৫.৬ সেমি"], cord: "রঙ বদল ফালির মাথায়, তাই মাঝখানে কোনো জোড়া নেই।", needle: "দুই কর্ডের মাঝের খাঁজে।", direction: "গিয়ে আবার ফেরা।", count: "২ সারি, মোট ১৪", look: "ওপরের কিনারা সোজা কি না।", result: "নিচে এক সারি, ওপরে দুই সারি মাস্টার্ড, মাঝে সাদা।", mistakes: ["count", "miss"], topic: "colour",
    diagrams: [draw(stripPart()), { k: "frame", product: "ripple", step: 6 }],
  },
  {
    ...strip, id: "ends", title: "দুই মাথা আড়াআড়ি সেলাই করে আটকান", start: "বাঁ মাথার নিচের কোণ থেকে।",
    action: ["মাথা থেকে ০.৫ সেমি ভেতরে, নিচ থেকে ওপরে একবার জিগজ্যাগ দিন।", "একই জায়গায় ফিরে আসুন।", "অন্য মাথায় একই ভাবে করুন, তারপর আলগা কর্ড ও সুতা কাটুন।"],
    needs: [{ text: "কাঁচি" }], dims: ["মাথা থেকে ০.৫ সেমি ভেতরে", "সেলাই ৫.৬ সেমি, দুইবার"], needle: "সব সারির ওপর দিয়ে আড়াআড়ি।", direction: "নিচ থেকে ওপরে, আবার নিচে।", count: "২ মাথা", look: "প্রতিটি মোড় ও কর্ডের মাথা সেলাইয়ে ধরা পড়েছে কি না।", result: "মাথা শক্ত, কোনো কর্ড আলগা নয়।", mistakes: ["miss", "weak"], topic: "edges",
    diagrams: [d("দুই মাথায় আড়াআড়ি সেলাই", FLAT, stripSvg() + [-L + 0.6, L - 0.6].map((x) => zig([[x, -0.1], [x, -5.5]], 0.25, 0.3)).join(""))],
  },
  {
    ...strip, source: 7, id: "size", title: "ফালি ট্রের ভেতরে দাঁড় করিয়ে দেখুন", start: "ট্রের এক পাশের ভেতরের দেয়াল থেকে।",
    action: ["ফালি টেবিলে সমতল করে লম্বা মাপুন।", "ট্রের ভেতরে দাঁড় করিয়ে S-এর মতো বাঁকান।", "দুই মাথা ভেতরের দেয়াল ছোঁয় কি না দেখুন।"],
    dims: ["ফালি ২৮ × ৫.৬ সেমি", `ট্রের ভেতর ${cm(2 * INSIDE)}`], look: "ফালি ট্রের কিনারার নিচে থাকে কি না।", result: "দুই মাথা দেয়ালে লাগে, মাঝে দুটি সমান বাঁক।", warning: "ফালি ছোট হলে বাঁক কম হবে, তাতে সমস্যা নেই। ২৪ সেমির কম হলে নতুন বানান, টেনে লম্বা করবেন না।", mistakes: ["count"], topic: "quality", diagrams: [{ k: "frame", product: "ripple", step: 7 }],
  },
]);

const joinBase = { stage: "assembly" as const, making: "ঢেউ দেয়াল বসানো", topic: "joining" as const, status: "prototype" as const, source: 8 };
const q = (INSIDE - 0.2) / 2;
const spots = [0.8, 7, 14, 21, 27.2].map((s) => wave(s).p);
const join: Step[] = [
  {
    ...joinBase, id: "attach-paper", title: "গোল কাগজে S আঁকুন", start: "কাগজের ঠিক মাঝখান থেকে।",
    action: [`${cm(2 * INSIDE)} ব্যাসের গোল কাগজ কাটুন, যেন ট্রের ভেতরে ঠিক বসে।`, "মাঝখান দিয়ে একটি আড়াআড়ি দাগ দিন।", `মাঝখান থেকে বাঁয়ে ${cm(q)} গিয়ে ${cm(DEPTH)} ওপরে একটি বিন্দু দিন। ডানে ${cm(q)} গিয়ে ${cm(DEPTH)} নিচে আরেকটি।`, "দাগের বাঁ মাথা, প্রথম বিন্দু, মাঝখান, দ্বিতীয় বিন্দু ও ডান মাথা দিয়ে গোল বাঁক টানুন।"],
    needs: [{ text: "কাগজ, স্কেল, কলম, কাঁচি" }], dims: [`গোল কাগজ ${cm(2 * INSIDE)}`, `বাঁকের গভীরতা ${cm(DEPTH)}`], look: "কাগজ ট্রের ভেতরে ভাঁজ ছাড়া বসে কি না।", result: "কাগজে একটি মসৃণ S, দুই ভাগ সমান।", mistakes: ["count"], diagrams: [draw(template())],
  },
  {
    ...joinBase, id: "attach-mark", title: "S-এর দাগ ট্রের তলায় তুলুন", start: "ট্রের বাঁ পাশের দেয়াল থেকে।",
    action: ["কাগজ S বরাবর কেটে দুই ভাগ করুন।", "এক ভাগ ট্রের তলায় রাখুন, মাস্টার্ডের জোড়া পেছনে রেখে।", "কাগজের কিনারা ধরে তলায় ও দুই পাশের দেয়ালে হালকা সুতার ফোঁড় বা পিনে দাগ দিন।"],
    needs: [{ text: "অন্য রঙের সুতা বা পিন, কাঁচি" }], look: "দেয়ালের দুই দাগ ঠিক উল্টো দিকে কি না।", result: "তলায় S-এর দাগ, দেয়ালে দুটি দাগ।", warning: "কলমের কালি সাদা কর্ডে থেকে যায়। সুতা বা পিনই ভালো।", mistakes: ["oneside"], diagrams: [d("তলায় S-এর দাগ, পিন দিয়ে", TRAY, topPlan(undefined, 0) + `<path d="${line(flipY(waveLine))}" fill="none" stroke="#12303f" stroke-width="0.14" stroke-dasharray="0.6 0.5"/>` + spots.map((p) => `<circle cx="${p[0]}" cy="${-p[1]}" r="0.4" fill="#fff" stroke="#12303f" stroke-width="0.16"/>`).join(""))],
  },
  {
    ...joinBase, id: "attach-place", title: "ফালি দাঁড় করিয়ে পিন দিন", start: "বাঁ মাথা থেকে।",
    action: ["এক সারি মাস্টার্ডের কিনারা নিচে, দুই সারির কিনারা ওপরে রাখুন।", "বাঁ মাথা দেয়ালের দাগে লাগিয়ে পিন দিন।", "S-এর দাগ ধরে বাঁকিয়ে ডান মাথা পর্যন্ত নিন, পাঁচ জায়গায় পিন দিন।"],
    needs: [{ text: "ঢেউ দেয়ালের ফালি, ৮টি পিন" }], cord: "ফালির নিচের কর্ড তলার গায়ে, কোথাও ভেসে নেই।", look: "ফালি খাড়া কি না, এক দিকে হেলে গেছে কি না।", result: "ফালি S হয়ে দাঁড়িয়ে আছে, দুই মাথা দেয়ালে লাগা।", mistakes: ["oneside"], diagrams: [d("পাঁচ জায়গায় পিন", TRAY, topPlan() + spots.map((p, i) => num(p[0], -p[1], i + 1, 1.1)).join("")), { k: "frame", product: "ripple", step: 8 }],
  },
  {
    ...joinBase, id: "attach-needle", title: "মোটা হাতের সুচে দুই ফালি সুতা পরান", start: "সুতার এক মাথা থেকে।",
    action: ["মোটা হাতের সুচে সাদা শক্ত পলিয়েস্টার সুতা পরান।", "সুতা দুই ফালি করে মাথায় গিঁট দিন।"], needs: [{ text: "মোটা হাতের সুচ, থিম্বল" }, { text: "শক্ত সাদা পলিয়েস্টার সুতা" }], look: "সুচ দুই কর্ড ভেদ করতে পারে কি না।", result: "হাতের সেলাইয়ের জন্য সুচ তৈরি।", warning: "এই জোড়া মেশিনে করবেন না। খাড়া দেয়াল ও ফালির মাঝে ফুট বসানোর জায়গা নেই।", mistakes: ["weak"], diagrams: [scene("handNeedle")],
  },
  {
    ...joinBase, id: "attach-ends", title: "দুই মাথা দেয়ালে সেলাই করুন", start: "বাঁ মাথার নিচের কোণ থেকে।",
    action: ["সুচ ফালির মাথার কর্ড দিয়ে, তারপর দেয়ালের ভেতরের কর্ড দিয়ে নিন।", "প্রতি সারিতে একটি করে ফোঁড় দিয়ে নিচ থেকে ওপরে উঠুন।", "ওপরে দুইবার ফোঁড় দিয়ে আবার নিচে নামুন, গিঁট দিন। অন্য মাথায় একই ভাবে করুন।"],
    dims: ["ফোঁড় প্রতি ০.৪ সেমিতে একটি", "প্রতি মাথায় ৫.৬ সেমি, ওপরে গিয়ে আবার নিচে"], needle: "ফালির শেষ কর্ড আর দেয়ালের কর্ডের ভেতর দিয়ে। বাইরে যেন ফোঁড় না দেখা যায়।", direction: "নিচ থেকে ওপরে, আবার নিচে।", hold: "এক হাত ট্রের বাইরে রেখে দেয়াল ধরুন।", count: "প্রতি মাথায় প্রায় ১৪ ফোঁড় ওঠায়, ১৪ নামায়",
    look: "দেয়াল ভেতরে টেনে আসছে কি না। এলে সুতা একটু ঢিলা করুন।", result: "দুই মাথা দেয়ালে শক্ত, বাইরে থেকে গোল আকার ঠিক আছে।", mistakes: ["weak", "oneside"],
    diagrams: [d("ফালির মাথা ও দেয়াল, পাশে থেকে", [-3, -7.6, 10, 8.4], Array.from({ length: 18 }, (_, i) => cordLine(`M-2.4 ${-0.2 - 0.4 * i}H-0.3`, i > 15 ? "mustard" : "ivory")).join("") + `<svg x="0" y="-5.8" width="6.6" height="6" viewBox="${-L} -5.8 6.6 6">${stripSvg()}</svg>` + Array.from({ length: 13 }, (_, i) => `<path d="M-0.55 ${-0.3 - 0.4 * i}L0.5 ${-0.5 - 0.4 * i}" stroke="#12303f" stroke-width="0.1" stroke-linecap="round"/>`).join("") + move("M2.2 -0.8V-4.6", 0.2) + text(-1.4, 0.7, "দেয়াল", 0.62) + text(3.6, 0.7, "ঢেউ দেয়াল", 0.62), [])],
  },
  {
    ...joinBase, id: "attach-floor", title: "S-এর নিচের কিনারা তলায় সেলাই করুন", start: "বাঁ মাথা থেকে।",
    action: ["সুচ তলার একটি কর্ডের নিচ দিয়ে নিন, তারপর ফালির নিচের মাস্টার্ড কর্ডের ভেতর দিয়ে তুলুন।", "প্রতি ০.৮ সেমিতে একটি ফোঁড় দিয়ে ডান মাথা পর্যন্ত যান।", "ফালির অন্য পাশ ধরে একই ভাবে ফিরে আসুন, শেষে গিঁট দিয়ে সুতা ভেতরে গুঁজুন।"],
    needs: [{ text: "শক্ত সাদা সুতা, আনুমানিক ২ মি, দুই ফালি" }], dims: ["ফোঁড় প্রতি ০.৮ সেমি", "একবার যাওয়া, একবার ফেরা, ২৮ সেমি করে"], cord: "ফালির নিচের কর্ড S-এর দাগের ওপর।", needle: "তলার কর্ডের ভেতর দিয়ে, নিচে পুরো বের করবেন না।", direction: "বাঁ থেকে ডানে, তারপর অন্য পাশে ফিরে।", hold: "প্রতি ৫ ফোঁড় পর পিন খুলে সুতা টেনে সমান করুন।", count: "প্রতি পাশে প্রায় ৩৫ ফোঁড়",
    look: "ট্রে উল্টে দেখুন, তলার নিচে সুতা উঁচু হয়ে আছে কি না।", result: "ফালি খাড়া দাঁড়ায়, নিচে কোনো ফাঁক নেই।", warning: "ফোঁড় খুব টানলে তলা ওপরে উঠে ট্রে টলবে।", mistakes: ["weak", "bowl"], diagrams: [cut("কাটা দৃশ্য: ফোঁড় দুই পাশ থেকে নিচের কর্ড ধরে", 1), d("বাঁ থেকে ডানে, আবার ফিরে", TRAY, topPlan() + Array.from({ length: 34 }, (_, i) => { const { p, d: v } = wave(0.8 + i * 0.8); return `<path d="M${p[0] - v[1] * 0.5} ${-p[1] - v[0] * 0.5}L${p[0] + v[1] * 0.5} ${-p[1] + v[0] * 0.5}" stroke="#12303f" stroke-width="0.13"/>`; }).join("") + pointer("M-9.4 -7.4L-6.4 -7.9", 0.2))],
  },
  {
    ...joinBase, id: "attach-test", title: "ঢেউ দেয়াল আস্তে ঠেলে দেখুন", start: "মাঝখানের বাঁক থেকে।",
    action: ["ফালির ওপরের কিনারা এক আঙুলে আস্তে সামনে, তারপর পেছনে ঠেলুন।", "দুই ভাগে একটি করে ছোট হালকা বোতল রাখুন।", "যেখানে তলা থেকে উঠে যায়, সেখানে আরও ফোঁড় দিন।"],
    needs: [{ text: "ছোট হালকা বোতল" }], look: "ফালি ছাড়লে আবার খাড়া হয় কি না।", result: "ফালি নড়ে, কিন্তু জোড়া খোলে না, বোতল দাঁড়িয়ে থাকে।", mistakes: ["weak"], diagrams: [d("দুই ভাগে দুটি জায়গা", TRAY, topPlan() + num(2.6, -6, 1, 1.4) + num(-2.6, 6, 2, 1.4))],
  },
];

const palettes = (() => {
  const sets: { name: string; note: string; base: Cord[]; wall: Cord[]; strip: Cord[] }[] = [
    { name: "সাদা, মাস্টার্ড কিনারা", note: "উষ্ণ ও শান্ত। গাইডের মূল সাজ।", base: ["ivory"], wall: ["ivory", "mustard"], strip: ["mustard", "ivory", "mustard"] },
    { name: "সাদা, নীল কিনারা", note: "পরিষ্কার ও ঠান্ডা। বাথরুমের তাকে মানায়।", base: ["ivory"], wall: ["ivory", "sky"], strip: ["sky", "ivory", "sky"] },
    { name: "নীল, সাদা কিনারা", note: "রঙ বেশি, কিনারা নরম।", base: ["sky"], wall: ["sky", "ivory"], strip: ["ivory", "sky", "ivory"] },
  ];
  return basketPalettes(base, wall, sets).map((p, i) => {
    const s = stripCords(stripSegs.map((g, k) => ({ ...g, cord: sets[i].strip[k] })));
    const add = (c: Cord) => Math.round((p.cords[c]! + s[c] * 1.1) * 10) / 10;
    const front = p.draw.inner.slice(0, p.draw.inner.indexOf("</g>") + 4);
    return { ...p, draw: { ...p.draw, inner: front + topPlan({ floor: sets[i].base[0], rim: sets[i].wall[1], edge: sets[i].strip[2] }) }, cords: { ivory: add("ivory"), mustard: add("mustard"), sky: add("sky") } };
  });
})();

export const ripple: Product = {
  id: "ripple", name: "Ripple Vanity Tray", kind: "ঢেউ ভাগের ট্রে", groups: ["storage", "decor"], levels: ["intermediate"], difficulty: "মাঝারি",
  short: "গোল সাদা ট্রে, ভেতরে ঢেউয়ের মতো ভাগ। এক পাশে বোতল, অন্য পাশে গয়না।",
  size: `ব্যাস ${cm(24)}, উচ্চতা ${cm(t.height)}`, hours: hoursOf(data.cordTable, [1, 2]), weight: weightOf(data.cordTable), cordM: totalOf(data.cordTable), threadM: data.threadM,
  hero: { src: "/new/ripple.jpg", w: 1100, h: 900 },
  feasible: "সম্ভব মনে হয়। ট্রে সহজ, আসল পরীক্ষা ভেতরের ঢেউ দেয়াল হাতে সেলাই করে বসানো।",
  explain: ["গোল তলা ও নিচু খাড়া দেয়াল, একটানা কর্ডে।", "ভেতরের ঢেউ দেয়াল আলাদা একটি সোজা ফালি। সমতল অবস্থায় মেশিনে বানিয়ে পরে S-এর মতো বাঁকানো হয়।", "ফালি ট্রের তলা ও দেয়ালে মোটা হাতের সুচে বসে। মেশিন এত সরু জায়গায় ঢোকে না।"],
  features: ["গোল তলা ৩০ পাক, ব্যাস ২৪ সেমি", `দেয়াল ১৮ সারি, উচ্চতা ${cm(t.height)}`, "ঢেউ দেয়াল ২৮ × ৫.৬ সেমি, ১৪ সারি", "মুখে ও ঢেউয়ের কিনারায় মাস্টার্ড"],
  closeUps: [{ step: 4, label: "পেছনে রঙ বদলের জায়গা" }, { step: 7, label: "ফালি বাঁকিয়ে S" }, { step: 8, label: "ট্রের ভেতরে ঢেউ দেয়াল" }],
  measures: measures([
    M.dia("dia", "ট্রের ব্যাস", 24, 30, "তলার ঠিক মাঝখান দিয়ে, তিন দিকে।"), M.height(t.height, 18, "দেয়ালের উচ্চতা"), M.around(aroundAt(wall, 18)),
    { ...M.dia("inside", "ভেতরের ব্যাস", 2 * INSIDE, null, "ট্রের ভেতরে, দেয়াল থেকে দেয়াল।"), mark: "২৪ সেমি থেকে দুই পাশের কর্ড বাদ।" },
    { id: "stripL", label: "ঢেউ ফালির লম্বা", value: "২৮ সেমি", what: "সমতল ফালির এক মাথা থেকে অন্য মাথা।", where: "বাঁকানোর আগে, টেবিলে রেখে।", tool: "ফিতা", mark: "প্রথম মাস্টার্ড কর্ডটিই ২৮ সেমি।", check: "ওপরের ও নিচের কিনারা সমান লম্বা।" },
    { id: "stripH", label: "ঢেউ ফালির উচ্চতা", value: "৫.৬ সেমি", what: "নিচের কিনারা থেকে ওপরের কিনারা।", where: "দুই মাথা ও মাঝখানে, তিন জায়গায়।", tool: "স্কেল", mark: "১৪ সারি × ০.৪ সেমি।", check: "ট্রের কিনারার চেয়ে নিচু থাকে।" },
    { id: "bend", label: "বাঁকের গভীরতা", value: cm(DEPTH), what: "মাঝের সোজা দাগ থেকে বাঁকের সবচেয়ে দূরের জায়গা।", where: "গোল কাগজের নকশায়।", tool: "স্কেল", mark: `মাঝখান থেকে ${cm(q)} দূরে।`, check: "দুই বাঁক সমান গভীর।" },
  ]),
  base, walls: [{ label: "দেয়াল", spec: wall }],
  cordOrder: ["তলার ৩০ পাক সাদা, মাঝখান থেকে একটানা।", "একই সাদা কর্ডে দেয়ালের সারি ২ থেকে ১৬।", "সারি ১৭ ও ১৮ মাস্টার্ড।", "আলাদা ফালি: ১ সারি মাস্টার্ড, ১১ সারি সাদা, ২ সারি মাস্টার্ড।"],
  components: [
    { id: "base", name: "Base", nameBn: "গোল তলা", preview: { k: "coil", base, from: 1, to: 30 }, dims: ["ব্যাস ২৪ সেমি", "৩০ পাক"], cords: [{ cord: "ivory", meters: row(/^তলা/).ivory }], start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [10, 20, 30].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "wave", "notround"], inspect: ["তিন দিকে ব্যাস ২৪ সেমির কাছে", "টেবিলে সমতল"] },
    { id: "wall", name: "Wall", nameBn: "নিচু খাড়া দেয়াল", preview: { k: "part", product: "ripple", index: 1 }, dims: [`উচ্চতা ${cm(t.height)}`, "১৮ সারি, এর মধ্যে নতুন ১৭"], cords: [{ cord: "ivory", meters: row(/^বডি/).ivory }, { cord: "mustard", meters: row(/^বডি/).mustard }], start: "তলার শেষ পাকের পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: "নতুন সারি ঠিক আগের সারির ওপরে।", direction: "তলার মতোই একই দিকে।", checkpoints: [at(5), at(10), `${at(16)}, এখানে রঙ বদল`, at(18)], mistakes: ["fold", "leanin", "leanout", "oneside", "rimstep"], inspect: [`উচ্চতা চার জায়গায় ${cm(t.height)}`, "দেয়াল খাড়া, মুখ গোল", "রঙের জোড়া পেছনে"] },
    { id: "divider", name: "Wave divider", nameBn: "ঢেউ দেয়াল", preview: draw(stripPart()), dims: ["২৮ × ৫.৬ সেমি", "১৪ সারি"], cords: [{ cord: "ivory", meters: row(/^ঢেউ/).ivory }, { cord: "mustard", meters: row(/^ঢেউ/).mustard }], start: "নিচের মাস্টার্ড কর্ডের বাঁ মাথা থেকে।", position: "সোজা কর্ড পাশাপাশি, মাথায় ঘুরিয়ে ফেরানো।", direction: "এক সারি যায়, পরের সারি ফেরে।", checkpoints: ["৬ সারি: চওড়া ২.৪ সেমি", "১২ সারি: চওড়া ৪.৮ সেমি", "১৪ সারি: চওড়া ৫.৬ সেমি", "লম্বা সব সময় ২৮ সেমি"], mistakes: ["ends", "count", "wave", "miss"], inspect: ["কিনারা সোজা", "দুই মাথায় আলগা কর্ড নেই", "ট্রের ভেতরে দুই মাথা দেয়াল ছোঁয়"] },
  ],
  assemblyNote: "ট্রে পুরো শেষ হওয়ার পর ঢেউ দেয়াল বসবে। আগে বসালে তলা কাত করে দেয়াল তোলা যাবে না। আগে দুই মাথা, তারপর নিচের কিনারা, দুটোই মোটা হাতের সুচে।",
  tools: [{ id: "hand", title: "মোটা হাতের সুচ ও থিম্বল", detail: "ঢেউ দেয়াল ট্রেতে বসানোর জন্য" }, { id: "paper", title: "কাগজ, ২৫ × ২৫ সেমি", detail: "S-এর নকশার জন্য" }],
  palettes,
  origin: {
    photo: { src: "/new/ref/ripple.webp", w: 720, h: 1080 },
    seen: ["গোল নিচু ট্রে, সাদা কর্ডে।", "ভেতরে S-এর মতো একটি দেয়াল, দুই মাথা ট্রের দেয়ালে।", "মুখে ও ঢেউয়ের ওপর-নিচে হালকা বাদামি সারি।"],
    changed: ["হালকা বাদামির জায়গায় মাস্টার্ড।", "ঢেউ দেয়াল আলাদা সোজা ফালি হিসেবে বানিয়ে হাতে সেলাই করে বসানো হবে। ছবির পণ্যে কীভাবে বসানো, তা দেখা যায় না।"],
    unknown: ["আসল মাপ।", "ঢেউ দেয়াল তলায় কীভাবে আটকানো।", "তলার নিচের দিক।"],
  },
  steps: fresh([
    ...cordSteps("ripple", ["ivory", "mustard"], "ট্রের তলা ও দেয়াল প্রায় পুরোটাই সাদা।", { ivory: "তলা ও দেয়ালের সারি ১৬ পর্যন্ত একটানা। তারপর ঢেউ ফালির ১১ সারি।", mustard: "মুখের ২ সারি, আর ঢেউ ফালির নিচে ১ ও ওপরে ২ সারি।" }),
    ...machineSteps({ double: false }),
    ...techniqueSteps([{
      id: "handtest", title: "ছোট গোলের ওপর একটি ফালি হাতে বসান", making: "জোড়ার নমুনা", start: "ফালির এক মাথা থেকে।", action: ["অনুশীলনের ছোট গোলটি নিন।", "৫ সেমি লম্বা, ৪ সারির একটি ছোট ফালি বানান।", "ফালি গোলের ওপর খাড়া করে মোটা হাতের সুচে নিচের কর্ড সেলাই করুন।"], needs: [{ text: "যেকোনো রঙের কর্ড, আনুমানিক ৩০ সেমি" }, { text: "মোটা হাতের সুচ, শক্ত সুতা" }], dims: ["ফোঁড় প্রতি ০.৮ সেমিতে একটি", "একবার যাওয়া, একবার ফেরা"], needle: "নিচের কর্ডের ভেতর দিয়ে, দুই পাশ থেকে।", look: "ঠেললে ফালি এক দিকে শুয়ে পড়ে কি না।", result: "ছোট ফালি খাড়া দাঁড়িয়ে থাকে।", warning: "এখানে না দাঁড়ালে ট্রেতেও দাঁড়াবে না। ফোঁড় আরও ঘন, প্রতি ০.৪ সেমিতে দিয়ে আবার দেখুন।", mistakes: ["weak"], diagrams: [cut("খাড়া ফালি, নিচের কর্ড দুই পাশ থেকে ধরা", 1), scene("handNeedle")], topic: "joining", status: "prototype", extra: true,
    }]),
    ...roundBase({ product: "ripple", part: "base", what: "ট্রের গোল তলা", base, size: 6, src: { start: 1, first: 1, grow: 2 }, stops: { 18: "এখানে থামুন। ব্যাস ১৪.৪ সেমি, একদম সমতল হলে তবেই এগোন।" } }),
    ...wallSteps({ product: "ripple", part: "wall", what: "ট্রের দেয়াল", wall, shape: "round", angle: 90, angleText: "প্রায় ৯০° (খাড়া)", src: { rise: 3, colour: 4, grow: 5, rim: 5 }, stops: { 7: `চারপাশ ${cm(aroundAt(wall, 7))}-এর কাছে থাকতে হবে। কমে গেলে মুখ ছোট হচ্ছে, কর্ড আরও ঢিলা ছাড়ুন।` } }),
    ...stripSteps,
    ...join,
    ...finishSteps({
      source: 8, shape: [ironStep("ট্রের তলা", 8)],
      symmetry: { title: "গোল মুখ, উচ্চতা ও ঢেউ মিলান", action: ["মুখের ব্যাস তিন দিকে মাপুন।", "চার জায়গায় উচ্চতা মাপুন।", "উপর থেকে দেখুন দুই বাঁক সমান কি না।"], dims: ["ব্যাস ২৪ সেমি", `উচ্চতা ${cm(t.height)}`, `বাঁক ${cm(DEPTH)}`], diagram: { k: "view", product: "ripple", index: 3 }, result: "মুখ গোল, ট্রে টলে না, দুই ভাগ প্রায় সমান।", mistakes: ["notround", "oneside", "bowl"] },
    }),
  ]),
  extraChecks: [
    { id: "divider", title: "ঢেউ দেয়াল খাড়া ও শক্ত", detail: "আস্তে ঠেললে জোড়া খোলে না" },
    { id: "under", title: "নিচে সুতা উঁচু নেই", detail: "ট্রে উল্টে হাত বুলিয়ে দেখুন" },
  ],
};
