import { cm } from "@/lib/bn";
import { aroundAt } from "@/lib/geometry";
import { scene } from "../builders";
import { cordSteps, finishSteps, M, machineSteps, measures, techniqueSteps } from "../common";
import { archCard, archSteps, assemblySteps, because, coil, coilCard, cottonSteps, draw, facts, frame, gauge, nextCoil, nextWall, photo, plan, S, wallCard, wallSteps } from "../new/cot-guide";
import { AROUND, CUP_ROWS, cupBase, cupWall, PANEL, serene as data, sereneArt, tray as t, TRAY_ROWS, trayBase as base, trayWall as wall, wrapPlan } from "../new/serene";
import type { Product } from "../types";
import { ovalPractice } from "./oval-bags";

const around = aroundAt(wall, TRAY_ROWS);
export const serene: Product = {
  ...facts("serene", data, [1.5, 3], sereneArt), name: "Serene Vanity Set", kind: "বাথরুমের তিন টুকরা সেট", groups: ["storage", "decor"], levels: ["intermediate"], difficulty: "মাঝারি, ছোট কাজ", short: "ধূসর-মভ রঙের নিচু ওভাল ট্রে আর দুটি ছোট কাপ। কাপের গায়ে গোল মাথার প্যানেল মোড়ানো।", size: `ট্রে ${cm(t.length)} × ${cm(t.width)}, কাপ ব্যাস ৮ × ৮ সেমি`,
  feasible: "ট্রে সহজ। কাপ খুব ছোট, তাই মেশিনে ঘোরানো যায় কি না আগে দেখতে হবে। প্যানেল হাতে বসাতে হবে।",
  explain: ["ট্রের কিনারা নিচু ও বাইরে হেলানো, গয়না রাখার জন্য।", "দুই কাপে কটন বাড ও কটন প্যাড ধরে।", "প্যানেল আলাদা বানিয়ে কাপের বাইরে পাশ ফিরিয়ে মোড়ানো হয়।"],
  features: ["কর্ড কম লাগে, উপহারের জন্য ভালো সেট", "কটন প্যাড সাধারণত ৫.৫ সেমি, কাপের ভেতর ৭.২ সেমি", "পুরো সেট এক রঙের", "ছোট টুকরা কর্ড কাজে লাগে"],
  closeUps: [{ step: 4, label: "হেলানো কিনারা" }, { step: 6, label: "প্যানেল" }, { step: 7, label: "প্যানেল মোড়ানো" }],
  plan: plan(9, ["sample", "machine"], "বাথরুম বা ড্রেসিং টেবিলে কটন বাড, কটন প্যাড ও গয়না রাখা।", "আগে একটি কাপ বানান। ৮ সেমি চওড়া দেয়াল মেশিনের হাতায় আটকালে কাপের তলা ১২ পাক করে নিন।", "ছোট জিনিস দেখতে সহজ, কিন্তু ছোট গোল ঘোরানো কঠিন। বড় ঝুড়িতে হাত পাকার পর ধরুন।"),
  measures: because(measures([M.baseL(23.8, 16, 11), M.baseW(12.8, 16), M.topW(t.length, "ট্রের মুখের লম্বা", "দেয়াল ২৫° বাইরে হেলানো।"), M.height(t.height, TRAY_ROWS, "ট্রের উচ্চতা"), M.around(around, "ট্রের মুখের চারপাশ"), M.dia("cup", "কাপের ব্যাস", 8, 10, "কাপের তলার মাঝখান দিয়ে।"),
    gauge("cupH", "কাপের উচ্চতা", cm(8), "টেবিল থেকে কাপের মুখ।", "চার জায়গায়।", "স্কেল", `${CUP_ROWS} সারি।`.replace("20", "২০"), "কটন বাড বসিয়ে দেখুন, মাথা একটু বেরিয়ে থাকবে।"),
    gauge("panel", "মোড়ানোর প্যানেল", "৮ × ১৫ সেমি", "প্যানেলের চওড়া ও লম্বা, সমতল অবস্থায়।", "টেবিলে রেখে।", "স্কেল", "১০টি U, সোজা পা ১১ সেমি।", "চওড়া কাপের উচ্চতার সমান কি না।")]),
  { baseL: "একটি চিরুনি বা ব্রেসলেট লম্বালম্বি রাখা যায়।", baseW: "বেসিনের পাশের সরু তাকে আঁটে।", topW: "কিনারা হেলানো, তাই জিনিস তোলা সহজ।", height: "গয়না গড়িয়ে পড়ে না, আবার ভেতর দেখা যায়।", around: "হেলানো দেয়ালের হিসাব থেকে।", cup: "কটন প্যাড ৫.৫ সেমি, দুই পাশে আঙুল ঢোকার জায়গা থাকে।", cupH: "কটন বাড প্রায় ৭.৫ সেমি। ৮ সেমি হলে মাথা ধরে তোলা যায়।", panel: `কাপের চারপাশ ${cm(AROUND)}। প্যানেল তার অর্ধেকের একটু বেশি ঢাকে, ছবির মতো।` }),
  base, baseName: "ট্রের তলা", walls: [{ label: "ট্রের কিনারা", spec: wall }, { label: "কাপের দেয়াল", spec: cupWall, part: "cupwall", count: 2 }], cordOrder: ["ট্রের তলা ও কিনারা, একটানা।", "প্রথম কাপের তলা ও দেয়াল, তারপর দ্বিতীয় কাপ।", "শেষে দুটি প্যানেল।"],
  components: [
    coilCard(data, { id: "base", name: "Tray base", nameBn: "ট্রের তলা", base, row: /^তলা/, inspect: ["টেবিলে সমতল", "দুই মাথা সমান গোল"] }),
    wallCard(data, { product: "serene", index: 1, nameBn: "ট্রের হেলানো কিনারা", wall, row: /^দেয়াল/, inspect: ["সব দিকে সমান হেলানো", "ট্রে টলে না"] }),
    coilCard(data, { id: "cupbase", name: "Cup base", nameBn: "কাপের তলা", base: cupBase, disc: true, count: "২টি", row: /^কাপের তলা/, inspect: ["দুটি একই মাপের"] }),
    { ...wallCard(data, { id: "cupwall", product: "serene", index: 3, name: "Cup wall", nameBn: "কাপের দেয়াল", wall: cupWall, row: /^কাপের দেয়াল/, inspect: ["দেয়াল খাড়া", "দুই কাপ সমান উঁচু"] }), count: "২টি" },
    archCard(data, { id: "panel", name: "Wrapped panel", nameBn: "মোড়ানোর প্যানেল", arch: PANEL, row: /প্যানেল/, index: 4, product: "serene", count: "২টি", inspect: ["চওড়া কাপের উচ্চতার সমান", "সমতল, পাক খায় না"] }),
  ],
  assemblyNote: "প্যানেল কাপের গায়ে পাশ ফিরিয়ে বসে: গোল মাথা সামনে ডান দিকে, কাটা মাথা পেছনে।",
  origin: { photo: photo("serene"), seen: ["ধূসর-মভ রঙের নিচু ওভাল ট্রে।", "একই রঙের দুটি কাপ, গায়ে গোল মাথার কয়েল মোড়ানো।", "ছোট বাদামি চামড়ার লেবেল।"], changed: ["কাপ আলাদা পুরো বানিয়ে তার ওপর প্যানেল, যাতে কাপ শক্ত থাকে।", "চামড়ার লেবেল দেওয়া হয়নি।"], unknown: ["আসল মাপ।", "কাপের পেছনের দিক।", "ছবির প্যানেল আলাদা না দেয়ালের অংশ।"] },
  steps: cottonSteps([
    ...cordSteps("serene", ["mauve"], "পুরো সেট এক রঙের।", { mauve: "ট্রে, দুই কাপ ও দুই প্যানেল।" }),
    ...machineSteps({ double: false }), ...techniqueSteps([ovalPractice("ট্রের তলা এভাবেই হবে, শুধু সোজা অংশ ১১ সেমি।")]),
    ...coil({ product: "serene", part: "base", what: "ট্রের ওভাল তলা", base, src: { start: 1, first: 1, grow: 2 } }),
    ...wallSteps({ product: "serene", part: "wall", what: "ট্রের কিনারা", wall, shape: "oval", angle: 65, angleText: "প্রায় ৬৫° (বাইরে হেলানো)", src: { rise: 3, grow: 4, rim: 4 } }),
    ...nextCoil({ product: "serene", part: "cupbase", what: "কাপের তলা", name: "কাপের তলা", like: "গোল চাকতি", base: cupBase, src: { start: 5, first: 5, grow: 5 }, frames: false }),
    ...nextWall({ product: "serene", part: "cupwall", what: "কাপের দেয়াল", on: "কাপের তলা", like: "", how: "এবার তলা পুরো খাড়া ধরুন, প্রায় ৯০°। ট্রের মতো হেলানো নয়।", wall: cupWall, shape: "round", angle: 90, angleText: "প্রায় ৯০° (খাড়া)", src: { rise: 5, grow: 5, rim: 5 } }),
    ...archSteps({ product: "serene", part: "panel", what: "মোড়ানোর প্যানেল" }, PANEL, { source: 6, picture: 6, copies: 2, what: "প্যানেল" }),
    ...assemblySteps("serene", "প্যানেল মোড়ানো", [
      S("second", "একই মাপে দ্বিতীয় কাপ বানান", "আবার তলার মাঝখান থেকে।", ["একই ১০ পাক ও ২০ সারি দিন।", "দুই কাপ পাশাপাশি রেখে মিলান।"], "উচ্চতা ও মুখ সমান কি না।", "দুটি একই মাপের কাপ।", [scene("compare", { cord: "mauve", w: 8, h: 8 }), frame("serene", 5)], { source: 5, topic: "round", needs: [{ cord: "mauve", text: "ধূসর-মভ কর্ড" }], dims: ["ব্যাস ৮ সেমি", "উচ্চতা ৮ সেমি"], mistakes: ["count"] }),
      S("mark", "কাপের গায়ে প্যানেলের শুরু দাগ দিন", "কাপের পেছনের মাঝখানের দাগ থেকে।", ["পেছনের দাগের একটু বাঁ পাশে খাড়া দাগ টানুন। কাটা মাথা এখানে বসবে।", "সেখান থেকে ডান দিকে ১৫ সেমি মেপে আরেকটি দাগ দিন। গোল মাথা এখানে থামবে।"], "দুই কাপে দাগ একই জায়গায় কি না।", "শুরু ও শেষের দুটি দাগ।", [draw(wrapPlan(0))], { source: 7, topic: "joining", needs: [{ text: "ফিতা, চক" }], dims: [`চারপাশ ${cm(AROUND)}`, "প্যানেল ১৫ সেমি"], mistakes: ["count"] }),
      S("pin", "প্যানেল পাশ ফিরিয়ে মুড়ে পিন দিন", "কাটা মাথার দিক থেকে।", ["প্যানেল শুইয়ে ধরুন, গোল মাথা ডান দিকে।", "কাটা মাথা প্রথম দাগে বসান, টেনে কাপের গায়ে মোড়ান।", "ওপর, নিচ ও গোল মাথায় পিন দিন।"], "প্যানেলের ওপর কিনারা কাপের মুখের সমান কি না।", "প্যানেল কাপের গায়ে টান টান।", [draw(wrapPlan(1))], { source: 7, topic: "joining", needs: [{ text: "প্যানেল, ৮টি পিন" }], mistakes: ["oneside"] }),
      S("sew", "কিনারা ধরে হাতে সেলাই করুন", "কাটা মাথার ওপরের কোণা থেকে।", ["মোটা সুচে শক্ত সুতা নিন।", "প্যানেলের শেষ কর্ড আর কাপের দেয়াল একসাথে ধরে ১ সেমি পর পর ফোঁড় দিন।", "ওপর, গোল মাথা, নিচ ও কাটা মাথা, পুরো চারপাশ ঘুরুন।"], "ভেতরে সুতা ঝুলে আছে কি না।", "প্যানেল কাপের সাথে এক হয়ে যায়।", [draw(wrapPlan(2)), scene("handNeedle"), frame("serene", 7)], { source: 7, topic: "joining", needs: [{ text: "মোটা হাতের সুচ, শক্ত সুতা" }], needle: "প্যানেলের শেষ কর্ডের নিচ দিয়ে, দেয়ালের একটি কর্ড ধরে।", direction: "ওপর থেকে গোল মাথা ঘুরে নিচে।", hold: "কাপের ভেতরে দুই আঙুল রাখুন, সুচ যেন আঙুলে না লাগে।", warning: "এটি হাতের সেলাই। কত শক্ত হয়, প্রথম কাপে টেনে দেখুন।", mistakes: ["weak"] }),
    ]),
    ...finishSteps({ source: 8, shape: [{ id: "shape", title: "কাপ গোল করে বসিয়ে রাখুন", making: "শেষ যত্ন", action: ["প্রতিটি কাপে একটি ছোট গ্লাস বা কৌটা বসান।", "ট্রে বইয়ের নিচে রেখে তলা সমান করুন।", "এক রাত রাখুন।"], look: "কাপের মুখ গোল কি না।", result: "কাপ সোজা দাঁড়ায়, ট্রে টলে না।", mistakes: ["notround", "bowl"], diagrams: [{ k: "view", product: "serene", index: 2 }, frame("serene", 8)], source: 8, topic: "quality", status: "prototype" }],
      symmetry: { title: "দুই কাপ পাশাপাশি মিলান", action: ["দুই কাপের উচ্চতা ও ব্যাস মাপুন।", "দুই প্যানেলের গোল মাথা একই দিকে কি না দেখুন।"], dims: ["কাপ ৮ × ৮ সেমি", `ট্রে ${cm(t.length)} × ${cm(t.width)}`], diagram: { k: "view", product: "serene", index: 0 }, result: "দুই কাপ জোড়ার মতো দেখায়।", mistakes: ["count", "oneside"] } }),
  ]),
  extraChecks: [{ id: "buds", title: "কটন বাড ও প্যাড বসিয়ে দেখা", detail: "সহজে ঢোকে ও ওঠে" }, { id: "panel", title: "প্যানেলের কিনারা তোলা যায় না", detail: "নখ দিয়ে টেনে দেখুন" }, { id: "flat", title: "তিনটি টুকরাই টলে না", detail: "সমান টেবিলে" }],
};
