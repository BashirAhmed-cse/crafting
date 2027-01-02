import { bn, cm } from "@/lib/bn";
import { aroundAt } from "@/lib/geometry";
import { scene } from "../builders";
import { cordSteps, finishSteps, M, machineSteps, measures, techniqueSteps } from "../common";
import { assemblySteps, because, coil, coilCard, cottonSteps, draw, facts, frame, gauge, handCard, handles, lidWords, nextCoil, nextWall, photo, plan, S, strapJoin, strip, stripCard, wallCard, wallSteps } from "../new/cot-guide";
import { fitCut, HAND, handleCut, handlePlace, hearth as data, hearthArt, hearthBase as base, hearthWall as wall, lid, lidWall, LOOP, ROWS, SEWN, TOP } from "../new/hearth";
import type { Product } from "../types";

const around = aroundAt(wall, ROWS);
const h = handles("hearth", HAND, { make: 7, join: 7, place: "", mark: "", test: "", what: "পাশের হাতল" });
export const hearth: Product = {
  ...facts("hearth", data, [3, 6], hearthArt), name: "Hearth Lidded Basket", kind: "ঢাকনাওয়ালা বড় ঝুড়ি", groups: ["storage", "decor"], levels: ["advanced"], difficulty: "কঠিন, খুব বড়", short: "খাকি রঙের চওড়া গোল ঝুড়ি, নিচে কালো আর তিনটি সরু কালো রেখা। পাশে দুই হাতল, ওপরে লুপওয়ালা ঢাকনা।", size: "ব্যাস ৫২ × উচ্চতা ৩৮ সেমি",
  feasible: "বানানোর নিয়ম সাধারণ, কিন্তু আকার খুব বড়। মেশিনের নিচে ঘোরানো যাবে কি না, সেটি আগে দেখতে হবে।",
  explain: ["ছবিতে লেখা মাপ ২০.৫ × ১৫ ইঞ্চি, মানে প্রায় ৫২ × ৩৮ সেমি।", "দেয়াল খাড়া। ঢাকনা বাইরে দিয়ে নামে, হাতলের ভেতর দিক দিয়ে।", "ঢাকনা তোলার জন্য মাঝখানে উঁচু লুপ।"],
  features: ["কম্বল, খেলনা বা কাপড়ের জন্য বড় জায়গা", "ময়লা ধরে নিচে, সেখানে কালো কর্ড", "ঢাকনা ধুলা আটকায়", "কাঠ বা ধাতু নেই"],
  closeUps: [{ step: 4, label: "সরু কালো রেখা" }, { step: 7, label: "পাশের হাতল" }, { step: 8, label: "ঢাকনার লুপ" }],
  plan: plan(7, ["machine", "load"], "বসার ঘরে কম্বল ও বালিশ, শোবার ঘরে কাপড়, বা খেলনা রাখা।", "৫২ সেমি গোল কার্ডবোর্ড মেশিনের নিচে এক পাক ঘুরিয়ে দেখুন। তারপর হাতলের নমুনায় ৫ কেজি ঝুলিয়ে দেখুন।", "কর্ড লাগে তিনশ মিটারের বেশি, আর কাজটি ভারী। ছোট ঝুড়িগুলো ভালো হওয়ার পর ধরুন।", ["ঢাকনা ঝুড়ির চেয়ে ২ পাক বড়, তাই প্রতি পাশে প্রায় ০.৪ সেমি ফাঁক।"]),
  measures: because(measures([M.dia("base", "তলার ব্যাস", 52, 65, "তলার মাঝখান দিয়ে, টেবিলে সমতল রেখে।"), M.height(38, ROWS), M.around(around), M.dia("lid", "ঢাকনার ব্যাস", 53.6, 67, "ঢাকনার মাঝখান দিয়ে।"),
    gauge("skirt", "ঢাকনার কিনারা", cm(2.8), "ঢাকনার ওপর থেকে কিনারার নিচ পর্যন্ত।", "ঢাকনার বাইরের পাশে।", "স্কেল", "৭ সারি।", "চার জায়গায় সমান।"),
    M.span(HAND.span), M.depth(HAND.depth, "হাতলের পা মুখ থেকে কত নিচে নামে"), M.handleH(HAND.above + HAND.depth, HAND.above),
    gauge("loop", "ঢাকনার লুপ", `${cm(LOOP.len)} × ${cm(1.6)}`, "লুপ সোজা করে রাখলে যত লম্বা ও চওড়া।", "টেবিলে সমতল রেখে।", "স্কেল", "৪ সারি।", "দুই আঙুল ঢোকে কি না।")]),
  { base: "ছবিতে লেখা ২০.৫ ইঞ্চি। সেটিই সেমিতে।", height: "ছবিতে লেখা ১৫ ইঞ্চি। সেটিই সেমিতে।", around: "দেয়াল খাড়া, তাই তলার চারপাশের সমান।", lid: "ঝুড়ির চেয়ে ১.৬ সেমি বড়, যাতে কিনারা বাইরে দিয়ে নামে।", skirt: "ছবির মতো নিচু। বেশি লম্বা হলে হাতলে আটকে যাবে।", span: "এক হাতের চার আঙুল সহজে ঢোকে।", depth: "ওপরের চার সেমি খোলা থাকে ঢাকনার জন্য, নিচের সাড়ে পাঁচ সেমি সেলাই হয়।", handleH: "ঢাকনার ওপরে হাত গলানোর জায়গা থাকে।", loop: "দাঁড়ানো ফোঁটার মতো আকার হয়, ছবির মতো।" }),
  base, walls: [{ label: "দেয়াল", spec: wall }, { label: "ঢাকনার কিনারা", spec: lidWall, part: "lidwall", count: 1 }],
  cordOrder: ["কালোতে তলা ও দেয়ালের সারি ২৫ পর্যন্ত, একটানা।", "সারি ২৬ থেকে ৪৩: খাকি ৩, কালো ২, খাকি ৫, কালো ২, খাকি ৪, কালো ২ সারি।", "সারি ৪৪ থেকে ৯৫ খাকি।", "খাকিতে ঢাকনা, দুই হাতল ও লুপ।"],
  components: [
    coilCard(data, { id: "base", name: "Round base", nameBn: "বড় গোল তলা", base, row: /^তলা/, inspect: ["মাঝখান উঁচু নয়", "তিন দিকে ব্যাস সমান"] }),
    wallCard(data, { product: "hearth", index: 1, nameBn: "খাড়া দেয়াল", wall, row: /দেয়াল/, inspect: ["কালো রেখা টেবিলের সমান্তরাল", "চারপাশ সব উচ্চতায় একই"] }),
    coilCard(data, { id: "lid", name: "Lid top", nameBn: "ঢাকনার ওপর", base: lid, disc: true, row: /^ঢাকনার ওপর/, inspect: ["সমতল, মাঝখান দেবে নেই"] }),
    wallCard(data, { id: "lidwall", product: "hearth", index: 2, name: "Lid edge", nameBn: "ঢাকনার কিনারা", wall: lidWall, row: /^ঢাকনার কিনারা/, start: "ঢাকনার শেষ পাক থেকে, কর্ড না কেটে।", inspect: ["ঝুড়িতে পরালে চাপ ছাড়া নামে"] }),
    handCard(data, { product: "hearth", index: 3, hand: HAND, row: /হাতল/, nameBn: "পাশের দুই হাতল" }),
    stripCard(data, { id: "loop", name: "Lid loop", nameBn: "ঢাকনার লুপ", len: LOOP.len, rows: LOOP.rows, row: /লুপ/, index: 4, product: "hearth", inspect: ["দুই মাথা শক্ত"] }),
  ],
  assemblyNote: "আগে ঢাকনা পরিয়ে দেখুন। তারপর হাতল পিন দিয়ে বসিয়ে আবার ঢাকনা নামান। ঠিক থাকলে তবেই সেলাই করুন।",
  origin: { photo: photo("hearth"), seen: ["খাকি রঙের চওড়া গোল ঝুড়ি, লেখা মাপ ২০.৫ × ১৫ ইঞ্চি।", "নিচে চওড়া কালো অংশ, ওপরে সরু কালো রেখা।", "দুই পাশে কর্ডের হাতল, গোড়ায় চামড়ার টুকরা।", "ঢাকনার মাঝখানে দাঁড়ানো লুপ।"], changed: ["হাতলের গোড়ায় চামড়ার টুকরার বদলে ঘন সেলাই।", "হাতল চার সারির চ্যাপটা ফিতা, যাতে ওজন ছড়ায়।"], unknown: ["ঢাকনার ব্যাস।", "ছবির কর্ড কত মোটা।", "হাতল কীভাবে আটকানো।"] },
  steps: cottonSteps([
    ...cordSteps("hearth", ["black", "khaki"], "তলা আর নিচের দেয়াল কালো, তাই এই কর্ড আগে নিন।", { black: "তলা, দেয়ালের নিচের ২৫ সারি ও তিনটি সরু রেখা।", khaki: "বাকি দেয়াল, ঢাকনা, হাতল ও লুপ।" }),
    ...machineSteps({ double: true, risk: "৫২ সেমি চওড়া গোল কার্ডবোর্ড ফুটের নিচে রেখে পুরো এক পাক ঘোরান। কোথাও ঠেকলে এই মাপ আপনার মেশিনে হবে না, ছোট করতে হবে।" }), ...techniqueSteps([]),
    ...coil({ product: "hearth", part: "base", what: "ঝুড়ির গোল তলা", base, src: { start: 1, first: 1, grow: 2 }, stops: { 30: "তলা এখন ২৪ সেমি। টেবিলে রেখে দেখুন মাঝখান উঠে আছে কি না। বড় তলায় ভুল শুরুতে ধরলেই ঠিক করা যায়।", 50: "তলা এখন ৪০ সেমি। মেশিনের বাঁ পাশে একটি চেয়ার বা টেবিল রাখুন, যেন তলা ঝুলে না পড়ে।" } }),
    ...wallSteps({ product: "hearth", part: "wall", what: "ঝুড়ির দেয়াল", wall, shape: "round", angle: 90, angleText: "প্রায় ৯০° (খাড়া)", src: { rise: 3, colour: 4, grow: 5, rim: 5 }, chunk: 10, stops: { 50: "ঝুড়ি এখন ভারী। ওজন টেবিলে রাখুন, হাতে ঝুলিয়ে নয়। সুচ বেঁকে গেলে থামুন।" } }),
    ...nextCoil({ product: "hearth", part: "lid", what: "ঢাকনার ওপর", name: "ঢাকনা", like: "ঝুড়ির তলা", base: lid, src: { start: 6, first: 6, grow: 6 }, frames: false }),
    ...nextWall({ product: "hearth", part: "lidwall", what: "ঢাকনার কিনারা", on: "ঢাকনা", like: "ঝুড়ির দেয়াল", wall: lidWall, shape: "round", angle: 90, angleText: "প্রায় ৯০° (খাড়া)", src: { rise: 6, grow: 6, rim: 6 } }).map(lidWords),
    ...h.make,
    ...strip({ product: "hearth", part: "loop", what: "ঢাকনার লুপ" }, { cord: LOOP.cord, len: LOOP.len, rows: LOOP.rows, source: 8 }),
    ...assemblySteps("hearth", "ঢাকনা, হাতল ও লুপ", [
      S("fit", "ঢাকনা পরিয়ে মাপ যাচাই করুন", "এক পাশ থেকে।", ["ঢাকনা ঝুড়ির ওপর রেখে এক পাক ঘোরান।", "কোথাও আটকালে সেই জায়গার কিনারা একটু বাইরে টানুন।", "বেশি ঢিলা হলে শেষ তিন সারি খুলে একটু ভেতরে দিন।"], "দুই দেয়ালের মাঝে সমান সরু ফাঁক আছে কি না।", "ঢাকনা নিজের ওজনে নামে।", [draw(fitCut), frame("hearth", 6)], { source: 9, topic: "joining", dims: ["প্রতি পাশে ফাঁক প্রায় ০.৪ সেমি"], mistakes: ["leanin", "leanout"] }),
      S("hand-mark", "দুই পাশে হাতলের জায়গা দাগ দিন", "পেছনের মাঝখানের দাগ থেকে।", [`পেছনের দাগ থেকে চারপাশের চার ভাগের এক ভাগ মাপুন, প্রায় ${cm(around / 4)}। এটি পাশের মাঝখান।`, `মাঝখান থেকে দুই দিকে ${cm(HAND.span / 2)} করে দাগ দিন।`, `মুখ থেকে ${cm(HAND.depth - SEWN)} আর ${cm(HAND.depth)} নিচে দুটি করে দাগ দিন। অন্য পাশেও একই।`], "দুই পাশ ঠিক মুখোমুখি কি না।", "চার পায়ের জন্য চারটি ঘর।", [draw(handlePlace(0))], { source: 7, topic: "handles", needs: [{ text: "ফিতা, স্কেল, চক" }], dims: [`দুই পা ${cm(HAND.span)} দূরে`, `সেলাইয়ের ঘর ${cm(SEWN)} লম্বা`], mistakes: ["handles"] }),
      S("hand-pin", "হাতল পিন দিয়ে বসিয়ে ঢাকনা নামিয়ে দেখুন", "এক পায়ের নিচের মাথা থেকে।", ["হাতলের পা দাগে বসান, শুধু নিচের অংশে পিন দিন।", `ওপরের ${cm(HAND.depth - SEWN)} খোলা থাকবে।`, "এবার ঢাকনা পরান। কিনারা হাতল আর দেয়ালের মাঝ দিয়ে নামবে।"], "ঢাকনা হাতলে ঠেকে কি না।", "হাতল লাগানো থাকলেও ঢাকনা পুরো নামে।", [draw(handlePlace(1)), draw(handleCut)], { source: 7, topic: "handles", needs: [{ text: "দুই হাতল, ৮টি পিন" }], mistakes: ["handles"] }),
      S("hand-sew", "চার পায়ের নিচের অংশে ঘর ও ক্রস সেলাই দিন", "ঘরের নিচের এক কোণা থেকে।", ["ফুট ঝুড়ির ভেতরে, হাতল নিচে রেখে দেয়াল শুইয়ে নিন।", "চারকোনা ঘর ঘুরে সেলাই করুন, তারপর ভেতরে কোনাকুনি দুবার।", "নিচের কাটা মাথায় ঘন জিগজ্যাগ দিন।"], "ওপরের খোলা অংশে সেলাই পড়েনি।", "টানলে পা নড়ে না, ওপরের অংশ খোলা।", [draw(handlePlace(2)), frame("hearth", 7)], { source: 7, topic: "handles", needs: [{ text: "সেলাই সুতা" }], dims: [`ঘর ${cm(1.2)} × ${cm(SEWN - 0.6)}`], needle: "হাতল ও দেয়াল, দুই স্তরের ভেতর দিয়ে।", direction: "ঘরের চার পাশ ঘুরে, তারপর কোনাকুনি দুবার।", hold: "ঝুড়ির বাকি অংশ চেয়ারে ভর দিয়ে রাখুন।", count: "৪টি পা", warning: "৩৮ সেমি গভীর ঝুড়ির ভেতরে ফুট নাও পৌঁছাতে পারে। তখন মোটা সুচ ও শক্ত সুতায় হাতে একই দাগে সেলাই করুন, দুবার করে।", mistakes: ["weak", "foot"] }),
      ...strapJoin({ id: "loop", lid, strap: LOOP, what: "ঢাকনা", source: 8, picture: 8, product: "hearth" }),
      S("load", "অল্প ওজন দিয়ে হাতল পরীক্ষা করুন", "খালি ঝুড়ি দিয়ে।", ["প্রথমে ২ কেজি রেখে দুই হাতল ধরে তুলুন।", "জোড়া ঠিক থাকলে ৫ কেজি দিন, এক মিনিট ধরে রাখুন।", "সুতা টান খেলে বা পা নড়লে আবার সেলাই দিন।"], "চার পায়ের সেলাই একটি একটি করে দেখুন।", "৫ কেজিতে কোনো পা নড়ে না।", [{ k: "view", product: "hearth", index: 2 }, scene("hang")], { source: 7, topic: "handles", needs: [{ text: "২ ও ৫ কেজি চাল বা বই" }], warning: "পরীক্ষা শেষ না হলে ভরা ঝুড়ি হাতল ধরে তুলবেন না।", mistakes: ["weak"] }),
    ]),
    ...finishSteps({ source: 9, shape: [{ id: "shape", title: "ঝুড়ি গোল করে বসিয়ে রাখুন", making: "শেষ যত্ন", action: ["ভেতরে মোড়ানো কম্বল ভরুন, দেয়াল সব দিকে সমান চাপ পাবে।", "ঢাকনা পরিয়ে দিন।", "দুই রাত এভাবেই রাখুন।"], look: "উপর থেকে মুখ গোল কি না।", result: "মুখ গোল, ঢাকনা যেদিকেই ঘোরান বসে।", mistakes: ["notround", "oneside"], diagrams: [{ k: "view", product: "hearth", index: 3 }, frame("hearth", 9)], source: 9, topic: "quality", status: "prototype" }],
      symmetry: { title: "ছবির লেখা মাপের সাথে মিলান", action: ["ব্যাস তিন দিকে মাপুন।", "দেয়ালের উচ্চতা চার জায়গায় মাপুন।"], dims: ["ব্যাস ৫২ সেমি (২০.৫ ইঞ্চি)", "উচ্চতা ৩৮ সেমি (১৫ ইঞ্চি)", `লুপসহ ${cm(TOP)}`], diagram: { k: "view", product: "hearth", index: 0 }, result: "পার্থক্য ১ সেমির কম।", mistakes: ["notround", "oneside"] } }),
  ]),
  extraChecks: [{ id: "lid", title: "ঢাকনা হাতলে আটকায় না", detail: "চার দিক থেকে পরিয়ে দেখুন" }, { id: "lines", title: `${bn(3)}টি কালো রেখা সমান`, detail: "চার জায়গায় টেবিল থেকে মাপুন" }, { id: "load", title: "হাতলে ৫ কেজি", detail: "এক মিনিট, কিছু নড়ে না" }],
};
