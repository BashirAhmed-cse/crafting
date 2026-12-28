import { bn, cm, metres } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import { asPart, frame, handleSteps, rimSteps, roundBase, scene, sym, wallSteps } from "../builders";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { fresh } from "../new/adapt";
import { draw } from "../new/draw";
import { ABOVE, BELLY, bellyAround, blind, button, BUTTON, buttonsOn, DEPTH, handle, HANDLE_ROWS, handlePart, harvest as data, harvestBase as base, harvestPalettes, harvestWall as wall, HIGH, inside, lean, marks, MOUTH, ROWS, SPAN, tacked, TOP } from "../new/harvest";
import { holdText, insideUp, roundedWall } from "../new/round";
import { hoursOf, totalOf, weightOf } from "../new/spec";
import type { Product, Step } from "../types";

const row = (part: RegExp) => data.cordTable.find((r) => part.test(r.part))!;
const at = (n: number) => `সারি ${bn(n)}: উচ্চতা ${cm(heightAt(wall, n))}, চারপাশ ${cm(aroundAt(wall, n))}`;
const wide = cm(HANDLE_ROWS * 0.4);
const buttonWords = (s: Step): Step => JSON.parse(JSON.stringify(s).replaceAll("তলা শেষ", "বোতাম শেষ").replaceAll("তলার", "বোতামের").replaceAll("তলা ", "বোতাম "));
const join = { stage: "assembly" as const, making: "হ্যান্ডেল ও ঝুড়ির জোড়া", topic: "handles" as const, source: 7, status: "prototype" as const };
const seam = insideUp("mustard", "ivory");

const assembly: Step[] = [
  {
    ...join, id: "attach-mark", title: "সামনে ও পেছনে হ্যান্ডেলের জায়গা দাগ দিন", start: "পেছনের মাঝখানের দাগ থেকে।", action: ["পেছনের মাঝখানের ঠিক উল্টো দিকে সামনের মাঝখান। দুই জায়গায় দাগ দিন।", `প্রতি মাঝখান থেকে দুই দিকে ${cm(SPAN / 2)} করে দাগ দিন।`, `মুখের কিনারা থেকে ${cm(DEPTH)} নিচে আরেকটি দাগ দিন।`],
    needs: [{ text: "ফিতা, পিন বা রঙিন সুতা" }], dims: [`দুই পায়ের দূরত্ব ${cm(SPAN)}`, `মুখ থেকে নিচে ${cm(DEPTH)}`], look: "সামনের ও পেছনের দাগ ঠিক মুখোমুখি কি না।", result: "চারটি পায়ের জন্য চারটি পরিষ্কার জায়গা।", mistakes: ["handles"], diagrams: [draw(marks)],
  },
  {
    ...join, id: "attach-tack", title: "পা বাইরে বসিয়ে রঙিন সুতায় বড় ফোঁড় দিন", start: "সামনের বাঁ পা থেকে।", action: ["হ্যান্ডেলের পা দেয়ালের বাইরের পিঠে দাগের ওপর রাখুন, পিন দিন।", "নীল বা অন্য রঙের সুতায় হাতে বড় বড় ফোঁড় দিন, পায়ের ঠিক মাঝ বরাবর। ফোঁড় দেয়াল ভেদ করে ভেতরে দেখা যাবে।", "পিন খুলে নিন। একই হ্যান্ডেলের অন্য পা-ও এভাবে বসান।"],
    needs: [{ text: "রঙিন সুতা, হাতের সুচ, পিন" }], dims: [`ফোঁড়ের দাগ ${cm(DEPTH - 0.5)} লম্বা`], cord: `পায়ের কাটা মাথা নিচে, ${cm(DEPTH)} দাগ পর্যন্ত।`, look: "ভেতর থেকে রঙিন ফোঁড় পরিষ্কার দেখা যায় কি না।", result: "হ্যান্ডেল নড়ে না, ভেতরের পিঠে রঙিন সুতার সোজা দাগ।", warning: "এই ফোঁড় শুধু ধরে রাখার জন্য। শেষে খুলে ফেলবেন।", mistakes: ["handles", "twist"], diagrams: [draw(tacked), frame("harvest", 7)],
  },
  {
    ...join, id: "attach-lift", title: "আলতো তুলে দেখুন সোজা থাকে কি না", start: "হ্যান্ডেলের মাঝখান ধরে।", action: ["দুই হ্যান্ডেল বড় ফোঁড়ে বসানো হলে খালি ঝুড়ি আলতো তুলুন।", "এক দিকে হেলে গেলে ফোঁড় খুলে পা সরান।"], look: "দুই হ্যান্ডেল সমান উঁচু কি না।", result: "খালি ঝুড়ি সোজা ওঠে। মুখ ভেতরে ঘোরানো বলে হ্যান্ডেল একটু ভেতরে হেলে থাকবে, এটি ঠিক আছে।", warning: "এখন ঝুড়িতে কিছু রাখবেন না।", mistakes: ["handles"], diagrams: [{ k: "view", product: "harvest", index: 0 }],
  },
  {
    ...join, id: "attach-lay", title: "ভেতরের পিঠ ওপরে রেখে ফুটের নিচে আনুন", start: "সামনের বাঁ পা থেকে।", action: ["মেশিন বন্ধ রাখুন। ঝুড়ি কাত করে মুখ ফুটের দিকে আনুন।", "ফুট মুখের ভেতরে ঢুকবে। দেয়ালের বাইরের পিঠ আর হ্যান্ডেলের পা থাকবে নিচে, টেবিলের দিকে।", "হাতের চাকা এক পাক ঘুরিয়ে দেখুন সুচ রঙিন ফোঁড়ের পাশে নামে কি না।"],
    dims: ["দুই স্তর কর্ড, প্রায় ০.৮ সেমি", `মুখ থেকে ভেতরে ${cm(DEPTH)}`], needle: "রঙিন ফোঁড়ের পাশে, দেয়াল ও পা দুই স্তরের ওপর।", hold: "বাঁ হাতে ঝুড়ির তলা তুলে ধরুন, ডান হাতে বিপরীত দেয়াল মেশিনের মাথা থেকে সরিয়ে রাখুন।", look: "ফুটের নিচে শুধু এক দেয়াল ও এক পা আছে কি না।", result: "ফুট দুই স্তরে নেমেছে, ঝুড়ি চেপে যায়নি।",
    warning: "বাইরের পিঠ ওপরে রাখলে তলা ও অন্য দেয়াল নিচে চাপা পড়ে, তাই এভাবেই ধরুন। ফুট না ঢুকলে জোর করবেন না, পরের দুই ধাপ মোটা হাতের সুচে করুন।", mistakes: ["foot"], diagrams: [draw(seam), scene("footGap", { two: 1 })],
  },
  {
    ...join, id: "attach-box", title: "রঙিন দাগ ঘিরে চারকোনা ঘর সেলাই করুন", start: "মুখের কাছে ঘরের বাঁ কোণ থেকে।", action: ["রঙিন ফোঁড় মাঝখানে রেখে চারকোনা ঘর সেলাই করুন।", "প্রতি কোণায় সুচ নিচে রেখে ফুট তুলে ঘোরান।", "হাতের চাকা ঘুরিয়ে ধীরে করুন।"],
    dims: ["ঘর ১.২ × ৩.২ সেমি"], needle: "দেয়ালের ভেতরের পিঠ থেকে নিচের পা পর্যন্ত, দুই স্তর ভেদ করে।", direction: "এক কোণ থেকে চার পাশ ঘুরে আবার সেই কোণে।", hold: "ঝুড়ির ভার হাতে রাখুন, যেন সেলাই না টানে।", look: "কাজ তুলে বাইরের পিঠ দেখুন, সেলাই পায়ের ওপরেই পড়েছে কি না।", result: "পা চার দিক থেকে আটকানো।", mistakes: ["weak", "foot"], diagrams: [draw(inside(1)), draw(inside(0))],
  },
  {
    ...join, id: "attach-cross", title: "ঘরের ভেতরে ক্রস দিন", start: "ঘরের ১ নম্বর কোণ থেকে।", action: ["এক কোণ থেকে কোনাকুনি উল্টো কোণ পর্যন্ত সেলাই করুন।", "তারপর অন্য দুই কোণ জোড়া দিন।", "রঙিন ফোঁড় টেনে খুলে ফেলুন।"], needle: "দুই স্তরের ভেতর দিয়ে।", direction: "দুটি কোনাকুনি সেলাই, X-এর মতো।", look: "বাইরের পিঠেও X এসেছে কি না।", result: "পা টানলে নড়ে না।", mistakes: ["weak"], diagrams: [draw(inside(2)), sym("box")],
  },
  {
    ...join, id: "attach-others", title: "বাকি তিনটি পা একইভাবে জোড়া দিন", start: "একই হ্যান্ডেলের দ্বিতীয় পা থেকে।", action: ["আগে একই হ্যান্ডেলের দ্বিতীয় পা, তারপর পেছনের হ্যান্ডেলের দুই পা।", "প্রতিবার ভেতরের পিঠ ওপরে, ঘর ও ক্রস দুটোই দিন।"], count: "মোট ৪টি পা", look: "প্রতিবার দেখুন বিপরীত দেয়াল সেলাইয়ে আটকে যায়নি।", result: "চার পা শক্ত, দুই হ্যান্ডেল সমান উঁচু।", mistakes: ["handles", "weak"], diagrams: [draw(seam)],
  },
  {
    ...join, source: 8, id: "attach-button", title: "চার পায়ের মাথায় গোল বোতাম হাতে সেলাই করুন", start: "বোতামের ওপরের কিনারা থেকে।", action: ["বোতাম পায়ের ওপর এমনভাবে রাখুন যেন কাটা মাথা পুরো ঢেকে যায়।", "মোটা হাতের সুচে দুই ফালি শক্ত সাদা সুতা নিন।", "বোতামের শেষ পাকের কর্ড ও দেয়ালের কর্ড ধরে চারপাশে ফোঁড় দিন, শেষে গিঁট দিয়ে ভেতরে গুঁজুন।"],
    needs: [{ text: "৪টি গোল বোতাম, মোটা হাতের সুচ, থিম্বল, শক্ত সাদা সুতা" }], dims: [`বোতাম ${cm(BUTTON)}`, "ফোঁড় প্রতি ১ সেমি"], needle: "বোতামের কিনারার কর্ডের ভেতর দিয়ে দেয়ালে।", direction: "গোল করে পুরো এক পাক।", count: "প্রতি বোতামে প্রায় ১২ ফোঁড়, মোট ৪টি", look: "চার বোতাম একই উচ্চতায় কি না।", result: "কাটা মাথা ও মেশিনের সেলাই ঢাকা, চারটি বোতাম সমান।", warning: "ওজন ধরে রাখে ভেতরের ঘর ও ক্রস, বোতাম নয়। আগে সেগুলো শক্ত কি না দেখুন।", mistakes: ["weak", "handles"], diagrams: [draw(buttonsOn), scene("handNeedle")], topic: "joining",
  },
  {
    ...join, source: 8, id: "attach-test", title: "১ কেজি, তারপর ২ কেজি রেখে তুলে দেখুন", start: "দুই হ্যান্ডেল একসাথে ধরে।", action: ["ঝুড়িতে ১ কেজি রেখে দুই হ্যান্ডেল ধরে তুলুন, ১০ মিনিট ঝুলিয়ে রাখুন।", "চার জোড়ার সেলাই দেখুন। ঠিক থাকলে ২ কেজি দিয়ে আবার করুন।", "ফলটি প্রোটোটাইপের খাতায় লিখুন।"], needs: [{ text: "১ ও ২ কেজি ওজনের জিনিস, ঘড়ি" }], dims: ["১ কেজি, তারপর ২ কেজি", "প্রতিবার ১০ মিনিট"], look: "মুখ ভেতরে চেপে আসে কি না, পা সরে কি না।", result: "জোড়া নড়েনি, মুখ গোল আছে।", warning: "এটি পরীক্ষার মান, বহন ক্ষমতার নিশ্চয়তা নয়। নিচে নরম কিছু রাখুন, পা সরিয়ে রাখুন।", mistakes: ["weak"], diagrams: [scene("hang")],
  },
];

export const harvest: Product = {
  id: "harvest", name: "Harvest Carry Basket", kind: "হাতলসহ চওড়া ঝুড়ি", groups: ["storage", "decor"], levels: ["advanced"], difficulty: "কঠিন",
  short: "নিচু, চওড়া মাস্টার্ড ঝুড়ি। দুটি সাদা হাতল, পায়ে গোল কয়েলের বোতাম।",
  size: `পেট ${cm(BELLY.width)}, উচ্চতা ${cm(HIGH)}`, hours: hoursOf(data.cordTable, [1.5, 2.5]), weight: weightOf(data.cordTable), cordM: totalOf(data.cordTable), threadM: data.threadM,
  hero: { src: "/new/harvest.jpg", w: 1100, h: 1000 },
  feasible: "সম্ভব মনে হয়। দুটি পরীক্ষা জরুরি: ফোলা দেয়াল, আর ভেতর থেকে হ্যান্ডেল সেলাই।",
  explain: ["বড় গোল তলা থেকে দেয়াল বাইরে ছড়ায়, তারপর মুখের কাছে একটু ভেতরে আসে।", "ছবির ঝুড়িতে হ্যান্ডেল গিঁট দিয়ে বাঁধা। এখানে গিঁট নেই, সব জোড়া জিগজ্যাগ সেলাই ও হাতের ফোঁড়ে।", "হ্যান্ডেলের পায়ে ছোট গোল বোতাম বসে। এটি গিঁটের জায়গায় একই রকম গোল নজর কাড়ে, আর কাটা মাথা ঢাকে।"],
  features: [`তলা ২৬ পাক, ব্যাস ${cm(20.8)}`, `দেয়াল ${bn(ROWS)} সারি, উচ্চতা ${cm(HIGH)}`, `সবচেয়ে চওড়া ${cm(BELLY.width)}, মুখ ${cm(MOUTH)}`, `২টি হ্যান্ডেল, ৪ সারি করে, মুখের ওপরে ${cm(ABOVE)}`, `৪টি গোল বোতাম, ${cm(BUTTON)}`],
  closeUps: [{ step: 4, label: "পেট সবচেয়ে চওড়া" }, { step: 7, label: "হ্যান্ডেলের পা" }, { step: 8, label: "বোতাম বসানোর পর" }],
  measures: measures([
    M.dia("base", "তলার ব্যাস", 20.8, 26, "উল্টো করে তলার মাঝখান দিয়ে।"),
    { ...M.height(HIGH, ROWS, "দেয়ালের উচ্চতা"), mark: `দেয়াল বাঁকা, তাই ১০ সারিতে ৪ সেমি বাড়ে না। টেবিল দেখে মিলান। মোট ${bn(ROWS)} সারি।` },
    { ...M.dia("belly", "সবচেয়ে চওড়া জায়গা", BELLY.width, null, `টেবিল থেকে প্রায় ${cm(BELLY.height)} ওপরে।`), mark: `প্রায় ${bn(BELLY.n)} নম্বর সারিতে।` },
    M.dia("top", "মুখের ব্যাস", MOUTH, null, "মুখের এক কিনারা থেকে উল্টো কিনারা।"), M.around(aroundAt(wall, ROWS)),
    M.handleH(handle.height, ABOVE), M.span(SPAN), M.depth(DEPTH, "হ্যান্ডেল জোড়ার গভীরতা"),
    { id: "handleW", label: "হ্যান্ডেলের চওড়া", value: wide, what: "হ্যান্ডেলের ফালি আড়াআড়ি কত চওড়া।", where: "পা ও ওপরের বাঁকে।", tool: "স্কেল", mark: "৪ সারি × ০.৪ সেমি।", check: "দুই হ্যান্ডেল একই চওড়া।" },
    M.dia("button", "গোল বোতাম", BUTTON, 5, "বোতামের মাঝখান দিয়ে।"),
    { id: "total", label: "হ্যান্ডেলসহ মোট উচ্চতা", value: cm(TOP), what: "টেবিল থেকে হ্যান্ডেলের মাথা পর্যন্ত।", where: "হ্যান্ডেল সোজা তুলে ধরে।", tool: "ফিতা", mark: "দেয়াল ও হ্যান্ডেলের উচ্চতার যোগফল।", check: "দুই হ্যান্ডেল সমান উঁচু।" },
  ]),
  base, walls: [{ label: "দেয়াল", spec: wall }],
  cordOrder: ["তলার ২৬ পাক মাস্টার্ড, মাঝখান থেকে একটানা।", `একই মাস্টার্ড কর্ডে দেয়ালের সারি ২ থেকে ${bn(ROWS)}।`, "সাদা কর্ডে দুটি হ্যান্ডেল।", "সাদা কর্ডে চারটি গোল বোতাম।"],
  components: [
    { id: "base", name: "Base", nameBn: "গোল তলা", preview: { k: "coil", base, from: 1, to: 26 }, dims: ["ব্যাস ২০.৮ সেমি", "২৬ পাক"], cords: [{ cord: "mustard", meters: row(/^তলা/).mustard }], start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: [6, 13, 20, 26].map((n) => `${bn(n)} পাক: ব্যাস ${cm(n * 0.8)}`), mistakes: ["center", "bowl", "wave", "notround"], inspect: ["তিন দিকে ব্যাস ২০.৮ সেমির কাছে", "টেবিলে সমতল"] },
    { id: "wall", name: "Rounded wall", nameBn: "ফোলা দেয়াল", preview: { k: "part", product: "harvest", index: 1 }, dims: [`উচ্চতা ${cm(HIGH)}`, `${bn(ROWS)} সারি, এর মধ্যে নতুন ${bn(ROWS - 1)}`, `মুখ ${cm(MOUTH)}`], cords: [{ cord: "mustard", meters: row(/দেয়াল/).mustard }], start: "তলার শেষ পাকের পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: "প্রথমে আগের সারির ওপরে একটু বাইরে, শেষ দিকে একটু ভেতরে।", direction: "তলার মতোই একই দিকে।", checkpoints: [10, 20, 30, 38].map(at), mistakes: ["fold", "leanout", "leanin", "oneside", "rimstep"], inspect: ["চারপাশের মাপ টেবিলের সাথে মেলে, পার্থক্য ২ সেমির কম", "মুখ গোল", "ঝুড়ি টলে না"] },
    { id: "handle", name: "Handles", nameBn: "সাদা হ্যান্ডেল", count: "২টি", preview: draw(handlePart), dims: [`মুখের ওপরে ${cm(ABOVE)}`, `চওড়া ${wide}`, `দুই পায়ের দূরত্ব ${cm(SPAN)}`], cords: [{ cord: "ivory", meters: row(/হ্যান্ডেল/).ivory }], start: "সবচেয়ে ভেতরের সারির এক পায়ের মাথা থেকে।", position: "প্রতি সারি আগের সারির বাইরের গায়ে।", direction: "একবার যাওয়া, একবার ফেরা।", checkpoints: handle.lens.map((l, i) => `সারি ${bn(i + 1)}: ${cm(l)}`), mistakes: ["twist", "handles", "gap"], inspect: ["দুটি একটির ওপর আরেকটি রাখলে মেলে", "ওপরের বাঁক গোল"] },
    { id: "button", name: "Coiled buttons", nameBn: "গোল বোতাম", count: "৪টি", preview: { k: "coil", base: button, from: 1, to: 5 }, disc: button, dims: [`ব্যাস ${cm(BUTTON)}`, "৫ পাক"], cords: [{ cord: "ivory", meters: row(/বোতাম/).ivory }], start: "ঠিক মাঝখান থেকে।", position: "প্রতিটি পাক আগের পাকের গায়ে।", direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।", checkpoints: ["৩ পাক: ২.৪ সেমি", "৫ পাক: ৪ সেমি"], mistakes: ["center", "bowl", "rimstep"], inspect: ["চারটি একটির ওপর একটি রাখলে মেলে", "সমতল, মাঝে ফুটো নেই"] },
  ],
  assemblyNote: "হ্যান্ডেল দেয়ালের বাইরে বসে, কিন্তু সেলাই হয় ভেতর থেকে। তাই আগে রঙিন সুতায় হাতে বসিয়ে নেবেন, যেন ভেতর থেকে জায়গা দেখা যায়। বোতাম বসবে সবার শেষে।",
  tools: [{ id: "paper", title: "কাগজ, ২০ × ২৫ সেমি", detail: "হ্যান্ডেলের ছাঁচের জন্য" }, { id: "hand", title: "মোটা হাতের সুচ ও থিম্বল", detail: "গোল বোতামের জন্য" }, { id: "tack", title: "নীল বা অন্য রঙের সেলাই সুতা", detail: "হ্যান্ডেল সাময়িক বসানোর জন্য, পরে খুলে ফেলবেন" }],
  palettes: harvestPalettes,
  origin: {
    photo: { src: "/new/ref/harvest.webp", w: 720, h: 960 },
    seen: ["নিচু, চওড়া, ফোলা একটি ঝুড়ি, হালকা বাদামি।", "দুটি হাতল, প্রতিটিতে দুটি কর্ড পাশাপাশি।", "হাতলের মাথা দেয়াল ভেদ করে গিঁট দেওয়া, ছোট লেজ ঝুলছে।", "এক পাশে চামড়ার লেবেল।"],
    changed: ["হালকা বাদামির জায়গায় মাস্টার্ড, হাতল ও বোতাম সাদা।", "গিঁট বাদ, কারণ গিঁট বাঁধা জিগজ্যাগ সেলাই নয়। হাতল দেয়ালে সেলাই করা, ওপরে গোল কয়েলের বোতাম।", "হাতলে দুটির বদলে চারটি কর্ড, যেন ধরতে আরাম হয় আর সেলাইয়ের জায়গা বেশি থাকে।", "চামড়ার লেবেল বাদ।"],
    unknown: ["আসল মাপ।", "দেয়ালের ফুটো কীভাবে বানানো ও শক্ত করা।", "ঝুড়ি কত ওজন নেয়।"],
  },
  steps: fresh([
    ...cordSteps("harvest", ["mustard", "ivory"], "পুরো ঝুড়ি মাস্টার্ড, তাই লম্বা একটানা মাস্টার্ড কর্ড আগে নিন।", { mustard: "তলা ও দেয়াল, একটানা। মাঝে কাটবেন না।", ivory: "দুটি হ্যান্ডেল, তারপর চারটি গোল বোতাম।" }),
    ...machineSteps({ double: true }),
    ...techniqueSteps([
      {
        id: "blind", title: "নিচের ফালি না দেখে সেলাই করা শিখুন", making: "জোড়ার নমুনা", start: "রঙিন দাগের এক মাথা থেকে।", action: ["অনুশীলনের ছয় সারির টুকরার নিচে চার সারির একটি ছোট ফালি রাখুন।", "রঙিন সুতায় বড় ফোঁড়ে দুটি একসাথে আটকান, যেন ওপর থেকে দাগ দেখা যায়।", "দাগ মাঝখানে রেখে ছোট চারকোনা ঘর সেলাই করুন, উল্টে দেখুন।"], needs: [{ text: "ছয় সারির টুকরা, ৫ সেমি লম্বা চার সারির ফালি" }, { text: "রঙিন সুতা, হাতের সুচ" }], dims: ["দুই স্তর, প্রায় ০.৮ সেমি", "ঘর প্রায় ১.২ × ২ সেমি"], needle: "রঙিন দাগের দুই পাশে, দুই স্তর ভেদ করে।", direction: "এক কোণ থেকে চার পাশ ঘুরে।", hold: "চাকা হাতে ঘুরিয়ে।", look: "নিচের ফালির ওপরেই ঘর পড়েছে কি না।", result: "ঘর ফালির মাঝখানে, কোনো পাশে বেরিয়ে যায়নি।", mistakes: ["foot", "weak"], diagrams: [draw(blind)], topic: "joining", status: "prototype",
      },
    ]),
    ...roundBase({ product: "harvest", part: "base", what: "ঝুড়ির গোল তলা", base, size: 7, src: { start: 1, first: 1, grow: 2 } }),
    ...roundedWall(wallSteps({
      product: "harvest", part: "wall", what: "ফোলা দেয়াল", wall, shape: "round", angle: 40, angleText: holdText(lean(2)), src: { rise: 3, colour: 4, grow: 5, rim: 5 },
      growAngle: (from, to) => `ধীরে ধীরে ${holdText(lean(from)).replace(/ \(.*/, "")} থেকে ${holdText(lean(to))}`,
      stops: { 7: `সারি ১০ শেষে চারপাশ ${cm(aroundAt(wall, 10))}-এর কম হলে তলা আরও শুইয়ে ধরুন, বেশি হলে আরও তুলুন।`, 34: `মুখ ${cm(MOUTH)}-এর কাছে শেষ হবে। প্রতি ৪ সারিতে চারপাশ মাপুন।` },
    }), wall, lean).map((s) => (s.id === "wall-belly" ? { ...s, source: 4, diagrams: [...s.diagrams, frame("harvest", 4)] } : s)),
    ...handleSteps({ product: "harvest", part: "handle", what: "সাদা হ্যান্ডেল", u: handle, source: 6, frameIdx: true }).map((s) => (s.id === "handle-rest" ? { ...s, start: "আগের সারি যে পায়ে শেষ হয়েছে, সেই পা থেকে।" } : s)),
    ...[...roundBase({ product: "harvest", part: "button", what: "গোল বোতাম", base: button, frames: false, src: { start: 8, first: 8, grow: 8 } }), ...asPart({ product: "harvest", part: "button", what: "গোল বোতাম" }, [
      ...rimSteps("ivory", 8, "short", "বোতামের", "আগের পাকের"),
      { id: "more", title: "আরও তিনটি বোতাম বানান", start: "নতুন কর্ডের মাথা থেকে।", action: ["একই ভাবে আরও তিনটি গোল বানান, প্রতিটি ৫ পাক।", "চারটি একটির ওপর একটি রেখে মিলান।"], needs: [{ cord: "ivory", text: `সাদা কর্ড, চারটিতে মোট আনুমানিক ${metres(row(/বোতাম/).ivory)}` }], dims: [`প্রতিটি ${cm(BUTTON)}`], count: "মোট ৪টি", look: "কোনোটি বড় বা বাটির মতো কি না।", result: "চারটি সমান গোল বোতাম।", mistakes: ["count", "bowl"], diagrams: [{ k: "coil", base: button, from: 1, to: 5 }], source: 8, topic: "round", status: "unverified" },
    ])].map(buttonWords),
    ...assembly,
    ...finishSteps({
      source: 8, shape: [ironStep("ঝুড়ির তলা", 8), {
        id: "shape", title: "মুখ হাতে গোল করুন", making: "শেষ যত্ন", action: ["হ্যান্ডেল বসানোর পর মুখ একটু চ্যাপ্টা হতে পারে।", "ভেতরে দুই হাত দিয়ে মুখ বাইরের দিকে আলতো চাপুন, ঝুড়ি ঘুরিয়ে চারদিকে করুন।"], dims: [`মুখ ${cm(MOUTH)}`, `পেটের চারপাশ ${cm(bellyAround)}`], hold: "দুই হাত ভেতরে, মুখোমুখি।", look: "হ্যান্ডেলের জায়গায় মুখ ভেতরে টেনে গেছে কি না।", result: "উপর থেকে দেখলে মুখ গোল।", mistakes: ["notround"], diagrams: [{ k: "view", product: "harvest", index: 3 }], source: 8, topic: "quality", status: "prototype",
      }],
      symmetry: { title: "দুই হ্যান্ডেল ও চার বোতাম মিলান", action: [`মুখ থেকে দুই হ্যান্ডেলের মাথা মাপুন, দুটিই ${cm(ABOVE)}।`, "মুখ থেকে চার বোতামের দূরত্ব মাপুন।", "মুখের ব্যাস তিন দিকে মাপুন।"], dims: [`হ্যান্ডেল ${cm(ABOVE)}`, `মুখ ${cm(MOUTH)}`, `মোট ${cm(TOP)}`], diagram: { k: "view", product: "harvest", index: 1 }, result: "দুই হ্যান্ডেল সমান উঁচু, চার বোতাম এক লাইনে।", mistakes: ["handles", "notround"] },
    }),
  ]),
  extraChecks: [
    { id: "even", title: "দুই হ্যান্ডেল সমান উঁচু", detail: `মুখ থেকে ${cm(ABOVE)} করে` },
    { id: "load", title: "ওজন পরীক্ষা লেখা হয়েছে", detail: "১ ও ২ কেজিতে জোড়া নড়েনি" },
    { id: "button", title: "চার বোতামে কাটা মাথা ঢাকা", detail: "রঙিন বড় ফোঁড় খুলে ফেলা হয়েছে" },
  ],
};
