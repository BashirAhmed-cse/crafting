import { bn, cm } from "@/lib/bn";
import { cordSteps, finishSteps, M, machineSteps, measures, techniqueSteps } from "../common";
import { assemblySteps, because, coil, coilCard, cottonSteps, draw, facts, frame, gauge, lidWords, nextCoil, nextWall, photo, plan, S, strapJoin, strip, stripCard, wallCard, wallSteps } from "../new/cot-guide";
import { boxBase, boxWall, fitCut, gapPlan, lid, lidWall, ROUND_STRAP, roundBase, roundLid, roundLidWall, roundWall, STRAP, tandem as data, tandemArt } from "../new/tandem";
import type { Product } from "../types";
import { ovalPractice } from "./oval-bags";

const up = { angle: 90, angleText: "প্রায় ৯০° (খাড়া)" };
export const tandem: Product = {
  ...facts("tandem", data, [1, 2], tandemArt), name: "Tandem Lidded Boxes", kind: "ঢাকনাওয়ালা দুই বাক্স", groups: ["storage", "decor"], levels: ["beginner", "intermediate"], difficulty: "মাঝারি", short: "খড়রঙা দুটি বাক্স, একটি লম্বা ওভাল, একটি গোল। ঢাকনা বাইরে দিয়ে বসে, ওপরে কফি রঙের ফিতা।", size: "৩৫ × ২০ × ১০ ও ব্যাস ২৪ × ৮ সেমি",
  feasible: "সম্ভব মনে হয়। চারটি অংশই সাধারণ তলা ও নিচু খাড়া দেয়াল। ঢাকনা মাপে বসে কি না, সেটিই আসল পরীক্ষা।",
  explain: ["প্রতিটি বাক্সের দুটি অংশ: নিচের বাক্স ও একটু বড় ঢাকনা।", "ঢাকনার নিচু কিনারা বাক্সের দেয়ালের বাইরে দিয়ে নামে।", "ছবিতে লেখা মাপ হলো ঢাকনাসহ বাইরের মাপ।"],
  features: ["মাপ ছবিতেই লেখা: ৩৫ × ২০ × ১০ এবং ২৪ × ৮ সেমি", "ঢাকনা সরে যায় না, কারণ কিনারা বাইরে নামে", "দুই বাক্স আলাদাও বিক্রি করা যায়", "পুরোটা এক রঙের, জোড়া কম"],
  closeUps: [{ step: 2, label: "ওভাল তলা" }, { step: 5, label: "ঢাকনার কিনারা" }, { step: 7, label: "ঢাকনার ফিতা" }],
  plan: plan(3, ["sample"], "গয়না, সেলাইয়ের জিনিস, চা বা রান্নাঘরের ছোট জিনিস রাখা।", "আগে গোল বাক্সটি বানিয়ে ঢাকনা পরিয়ে দেখুন। ঠিক বসলে লম্বাটি ধরুন।", "দেয়াল শেখার পর এটি করুন। ছোট অংশ, কিন্তু মাপ ঠিক রাখতে হয়।", ["ঢাকনা বাক্সের চেয়ে ২ পাক বড়, তাই প্রতি পাশে প্রায় ০.৪ সেমি ফাঁক।"]),
  measures: because(measures([
    gauge("long", "লম্বা বাক্স, ঢাকনাসহ", "৩৫ × ২০ × ১০ সেমি", "ঢাকনার বাইরের লম্বা ও চওড়া, আর টেবিল থেকে ঢাকনার ওপর পর্যন্ত।", "ঢাকনা পরানো অবস্থায়।", "স্কেল", "ঢাকনা ২৫ পাক, বাক্সের দেয়াল ২৪ সারি।", "লেখা মাপের সাথে পার্থক্য ০.৫ সেমির কম।"),
    gauge("round", "গোল বাক্স, ঢাকনাসহ", "ব্যাস ২৪, উচ্চতা ৮ সেমি", "ঢাকনার বাইরের ব্যাস ও মোট উচ্চতা।", "ঢাকনা পরানো অবস্থায়।", "স্কেল", "ঢাকনা ৩০ পাক, বাক্সের দেয়াল ১৯ সারি।", "তিন দিকে ব্যাস মাপুন।"),
    gauge("body", "নিচের বাক্সের তলা", "৩৩.৪ × ১৮.৪ এবং ব্যাস ২২.৪ সেমি", "ঢাকনা ছাড়া বাক্সের বাইরের মাপ।", "তলার মাঝ বরাবর।", "স্কেল", "ঢাকনার চেয়ে ২ পাক কম।", "ঢাকনা পরিয়ে নাড়ুন, আটকে বা পড়ে যায় কি না।"),
    gauge("skirt", "ঢাকনার কিনারা", "৪.০ ও ৩.২ সেমি", "ঢাকনার ওপর থেকে কিনারার নিচ পর্যন্ত।", "ঢাকনার বাইরের পাশে।", "স্কেল", "১০ ও ৮ সারি।", "চার জায়গায় সমান।"),
    gauge("strap", "ঢাকনার ফিতা", "১৫ × ১.২ সেমি", "ফিতা সোজা করে রাখলে যত লম্বা ও চওড়া।", "টেবিলে সমতল রেখে।", "স্কেল", "৩ সারি।", "দুই ফিতা সমান।"),
  ]), { long: "ছবিতে লেখা মাপ, তাই বদলানো হয়নি।", round: "ছবিতে লেখা মাপ, তাই বদলানো হয়নি।", body: "ঢাকনা বাইরে দিয়ে নামবে। ঢাকনার দেয়াল ০.৪ সেমি মোটা, আর দুই দেয়ালের মাঝে ০.৪ সেমি ফাঁক লাগে।", skirt: "ছবিতে কিনারা বাক্সের প্রায় তিন ভাগের এক ভাগের একটু বেশি ঢাকে।", strap: "চার আঙুলের দুটি ঢোকার মতো উঁচু ধনুক হয়।" }),
  base: boxBase, baseName: "লম্বা বাক্সের তলা", walls: [{ label: "লম্বা বাক্সের দেয়াল", spec: boxWall }, { label: "লম্বা ঢাকনার কিনারা", spec: lidWall, part: "lidwall", count: 1 }, { label: "গোল বাক্সের দেয়াল", spec: roundWall, part: "rwall", count: 1 }, { label: "গোল ঢাকনার কিনারা", spec: roundLidWall, part: "rlidwall", count: 1 }],
  cordOrder: ["লম্বা বাক্সের তলা ও দেয়াল, একটানা।", "লম্বা ঢাকনা ও কিনারা, একটানা।", "গোল বাক্স, তারপর গোল ঢাকনা।", "শেষে কফি কর্ডে দুটি ফিতা।"],
  components: [
    coilCard(data, { id: "base", name: "Long box base", nameBn: "লম্বা বাক্সের তলা", base: boxBase, row: /^তলা/, inspect: ["দুই মাথা সমান গোল", "টেবিলে সমতল"] }),
    wallCard(data, { product: "tandem", index: 1, nameBn: "লম্বা বাক্সের দেয়াল", wall: boxWall, row: /^দেয়াল/, inspect: ["দেয়াল খাড়া, বাইরে হেলে নেই"] }),
    coilCard(data, { id: "lid", name: "Long lid top", nameBn: "লম্বা ঢাকনার ওপর", base: lid, disc: true, row: /^লম্বা ঢাকনার ওপর/, inspect: ["বাক্সের তলার চেয়ে চারদিকে ০.৮ সেমি বড়"] }),
    wallCard(data, { id: "lidwall", product: "tandem", index: 2, name: "Long lid edge", nameBn: "লম্বা ঢাকনার কিনারা", wall: lidWall, row: /^লম্বা ঢাকনার কিনারা/, start: "ঢাকনার শেষ পাক থেকে, কর্ড না কেটে।", inspect: ["বাক্সে পরালে চাপ ছাড়া নামে"] }),
    coilCard(data, { id: "rbase", name: "Round box base", nameBn: "গোল বাক্সের তলা", base: roundBase, disc: true, row: /^গোল বাক্সের তলা/, inspect: ["সব দিকে ব্যাস সমান"] }),
    wallCard(data, { id: "rwall", product: "tandem", index: 3, name: "Round box wall", nameBn: "গোল বাক্সের দেয়াল", wall: roundWall, row: /^গোল বাক্সের দেয়াল/, inspect: ["দেয়াল খাড়া"] }),
    coilCard(data, { id: "rlid", name: "Round lid top", nameBn: "গোল ঢাকনার ওপর", base: roundLid, disc: true, row: /^গোল ঢাকনার ওপর/, inspect: ["সমতল, মাঝখান উঁচু নয়"] }),
    wallCard(data, { id: "rlidwall", product: "tandem", index: 4, name: "Round lid edge", nameBn: "গোল ঢাকনার কিনারা", wall: roundLidWall, row: /^গোল ঢাকনার কিনারা/, start: "ঢাকনার শেষ পাক থেকে, কর্ড না কেটে।", inspect: ["ঘোরালে আটকায় না"] }),
    stripCard(data, { id: "strap", name: "Lid straps", nameBn: "ঢাকনার দুই ফিতা", len: STRAP.len, rows: STRAP.rows, row: /ফিতা/, index: 5, product: "tandem", count: "২টি", inspect: ["দুটি সমান লম্বা", "মাথা খোলা নেই"] }),
  ],
  assemblyNote: "আগে ঢাকনা বাক্সে পরিয়ে দেখুন। ঠিক বসলে তবেই ঢাকনার মাঝখানে ফিতা সেলাই করুন।",
  origin: { photo: photo("tandem"), seen: ["খড়রঙা লম্বা ওভাল বাক্স, লেখা মাপ ৩৫ × ২০ × ১০ সেমি।", "একই রঙের গোল বাক্স, লেখা মাপ ২৪ × ৮ সেমি।", "দুটিতেই বাইরে দিয়ে নামা ঢাকনা ও বাদামি চামড়ার ফিতা।"], changed: ["চামড়ার ফিতা ও ধাতুর রিভেটের বদলে একই বাদামি রঙের কর্ডের ফিতা।", "ব্র্যান্ডের ছোট লেবেল দেওয়া হয়নি।"], unknown: ["ভেতরের মাপ।", "ছবির কর্ড কত মোটা।", "ঢাকনার ভেতরের দিক।"] },
  steps: cottonSteps([
    ...cordSteps("tandem", ["straw", "coffee"], "বাক্স ও ঢাকনা সবই খড়রঙা, তাই এই কর্ড আগে নিন।", { straw: "দুই বাক্স ও দুই ঢাকনা।", coffee: "শুধু দুটি ফিতা।" }),
    ...machineSteps({ double: true }), ...techniqueSteps([ovalPractice("লম্বা বাক্সের তলা এভাবেই হবে, শুধু সোজা অংশ ১৫ সেমি।")]),
    ...coil({ product: "tandem", part: "base", what: "লম্বা বাক্সের তলা", base: boxBase, src: { start: 1, first: 1, grow: 2 } }),
    ...wallSteps({ product: "tandem", part: "wall", what: "লম্বা বাক্সের দেয়াল", wall: boxWall, shape: "oval", ...up, src: { rise: 3, grow: 4, rim: 4 }, stops: { 10: "দেয়াল বাইরে হেললে ঢাকনা আর নামবে না। এখানে মুখ মাপুন, ৩৩.৪ সেমির বেশি হলে তলা আরেকটু খাড়া ধরুন।" } }),
    ...nextCoil({ product: "tandem", part: "lid", what: "লম্বা ঢাকনা", name: "ঢাকনা", like: "লম্বা বাক্সের তলা", base: lid, src: { start: 5, first: 5, grow: 5 }, frames: false }),
    ...nextWall({ product: "tandem", part: "lidwall", what: "লম্বা ঢাকনার কিনারা", on: "ঢাকনা", like: "বাক্সের দেয়াল", wall: lidWall, shape: "oval", ...up, src: { rise: 5, grow: 5, rim: 5 } }).map(lidWords),
    ...nextCoil({ product: "tandem", part: "rbase", what: "গোল বাক্সের তলা", name: "গোল তলা", like: "আগের তলা", base: roundBase, src: { start: 6, first: 6, grow: 6 }, frames: false }),
    ...nextWall({ product: "tandem", part: "rwall", what: "গোল বাক্সের দেয়াল", on: "গোল তলা", like: "লম্বা বাক্স", wall: roundWall, shape: "round", ...up, src: { rise: 6, grow: 6, rim: 6 }, frames: false }),
    ...nextCoil({ product: "tandem", part: "rlid", what: "গোল ঢাকনা", name: "গোল ঢাকনা", like: "গোল তলা", base: roundLid, src: { start: 6, first: 6, grow: 6 }, frames: false }),
    ...nextWall({ product: "tandem", part: "rlidwall", what: "গোল ঢাকনার কিনারা", on: "গোল ঢাকনা", like: "লম্বা ঢাকনা", wall: roundLidWall, shape: "round", ...up, src: { rise: 6, grow: 6, rim: 6 } }).map(lidWords),
    ...strip({ product: "tandem", part: "strap", what: "ঢাকনার ফিতা" }, { cord: STRAP.cord, len: STRAP.len, rows: STRAP.rows, source: 7, copies: 2 }),
    ...assemblySteps("tandem", "ঢাকনা মেলানো ও ফিতা", [
      S("fit", "দুই ঢাকনা পরিয়ে মাপ যাচাই করুন", "এক গোল মাথা থেকে।", ["ঢাকনা বাক্সের ওপর রেখে চারদিকে সমান চাপ দিন।", "আটকে গেলে ঢাকনার শেষ সারিগুলো খুলে কিনারা একটু বাইরে দিয়ে আবার দিন।", "খুব ঢিলা হলে তুলে নিলে পড়ে যাবে। তখন কিনারা একটু ভেতরে দিন।"], "দুই দেয়ালের মাঝে সমান সরু ফাঁক আছে কি না।", "ঢাকনা নিজের ওজনে নেমে বসে, কিন্তু নড়বড় করে না।", [draw(fitCut), draw(gapPlan)], { source: 8, topic: "joining", dims: ["প্রতি পাশে ফাঁক প্রায় ০.৪ সেমি"], mistakes: ["leanin", "leanout"] }),
      ...strapJoin({ id: "long", lid, strap: STRAP, what: "লম্বা ঢাকনা", source: 7, picture: 7, product: "tandem" }),
      ...strapJoin({ id: "round", lid: roundLid, strap: ROUND_STRAP, what: "গোল ঢাকনা", source: 7, picture: 7, product: "tandem" }),
    ]),
    ...finishSteps({ source: 8, shape: [{ id: "shape", title: "দুই বাক্সের আকার ঠিক করুন", making: "শেষ যত্ন", action: ["ভেতরে মোড়ানো তোয়ালে ভরুন।", "ঢাকনা পরিয়ে ওপরে একটি বই রাখুন।", "এক রাত এভাবেই রাখুন।"], look: "ঢাকনার ওপর সমতল কি না।", result: "ঢাকনা সমতল, কিনারা সব দিকে সমান।", mistakes: ["bowl", "oneside"], diagrams: [{ k: "view", product: "tandem", index: 0 }, frame("tandem", 8)], source: 8, topic: "quality", status: "prototype" }],
      symmetry: { title: "লেখা মাপের সাথে মিলান", action: ["ঢাকনাসহ লম্বা, চওড়া ও উচ্চতা মাপুন।", "ছবিতে লেখা মাপের পাশে লিখে রাখুন।"], dims: ["লম্বা বাক্স ৩৫ × ২০ × ১০", "গোল বাক্স ২৪ × ৮ সেমি"], diagram: { k: "view", product: "tandem", index: 0 }, result: "পার্থক্য ০.৫ সেমির কম।", mistakes: ["count", "oneside"] } }),
  ]),
  extraChecks: [{ id: "lidfit", title: "ঢাকনা সহজে নামে ও ওঠে", detail: "এক হাতে, জোর ছাড়া" }, { id: "swap", title: "ঢাকনা উল্টো দিকেও বসে", detail: "লম্বা ঢাকনা ঘুরিয়ে পরিয়ে দেখুন" }, { id: "strap", title: `ফিতা মাঝখানে, দুই মাথায় ${bn(2)}টি ঘর`, detail: `প্রতি মাথা ${cm(2.5)}` }],
};
