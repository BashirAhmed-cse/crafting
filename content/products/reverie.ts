import { bn, cm } from "@/lib/bn";
import { cordSteps, finishSteps, ironStep, M, machineSteps, measures, techniqueSteps } from "../common";
import { assemblySteps, because, closeDisc, coil, coilCard, cottonSteps, draw, facts, frame, gauge, photo, plan, S } from "../new/cot-guide";
import { all, border, BORDER, disc, DISC, inner, laid, LONG, middle, N, outer, paper, reverie as data, RI, RO, STRAIGHT, WIDE } from "../new/reverie";
import { discSteps, PAPER_TOOLS, paperStep, ringCard, ringEnd, ringSteps, tearStep } from "../new/rug-guide";
import type { Product } from "../types";
import { ovalPractice } from "./oval-bags";

const f = facts("reverie", data, [3, 5], all), p = { product: "reverie" as const, part: "base", what: "মাঝের ওভাল" }, e = { product: "reverie" as const, part: "border", what: "বাইরের কিনারা" };
const size = `${cm(LONG)} × ${cm(WIDE)}`, mid = `${cm(STRAIGHT + 2 * RI)} × ${cm(2 * RI)}`;
export const reverie: Product = {
  ...f, tools: [...f.tools, ...PAPER_TOOLS("১৩০ × ৭০ সেমি", "৬০টি")], name: "Reverie Disc Ring Rug", kind: "লম্বা ওভাল রাগ", groups: ["decor"], levels: ["advanced"], difficulty: "কঠিন, বড়", short: "ক্যারামেল বাদামি রঙের লম্বা ওভাল রাগ। মাঝখান আর কিনারার মাঝে ২৮টি ছোট চাকতির ফাঁকা বলয়।", size,
  feasible: "সম্ভব মনে হয়। প্রতিটি অংশ সমতল পাক। কঠিন হলো বড় রাগ মেশিনে ঘোরানো আর চাকতির ছোট জোড়া।",
  explain: ["মাঝে একটি লম্বা ভরাট ওভাল।", "তার চারপাশে ২৮টি ছোট চাকতি, ফাঁকে মেঝে দেখা যায়।", "সবার বাইরে ২১ পাকের চওড়া কিনারা চাকতিগুলো ধরে রাখে।"],
  features: ["এক রঙ: ক্যারামেল বাদামি", "২৮টি সমান চাকতি", "দুই মাথা পুরো গোল", "এক কর্ড পুরু, দরজার নিচ দিয়ে আটকায় না"],
  closeUps: [{ step: 3, label: "একটি চাকতি" }, { step: 4, label: "চাকতির বলয়" }, { step: 5, label: "কিনারার শুরু" }],
  plan: plan(8, ["sample", "machine"], "সোফার সামনে বা খাটের পাশে।", "তিনটি চাকতি দুই সারি কর্ডের মাঝে সেলাই করে ছোট নমুনা বানান। দুই হাতে টেনে দেখুন।", "চাকতির রাগ একবার করার পর এটি ধরুন। এখানে বাইরে আরেকটি কিনারা সেলাই করতে হয়, আর রাগ অনেক বড়।"),
  measures: because(measures([gauge("long", "পুরো লম্বা", cm(LONG), "এক গোল মাথা থেকে অন্য মাথা।", "মাঝ বরাবর।", "ফিতা", "মেঝেতে সমতল রেখে।", "দুই পাশে সমান।"), gauge("wide", "পুরো চওড়া", cm(WIDE), "এক লম্বা পাশ থেকে অন্য পাশ।", "তিন জায়গায়।", "ফিতা", "আড়াআড়ি।", "পার্থক্য ১.৫ সেমির কম।"), M.baseL(STRAIGHT + 2 * RI, 34, STRAIGHT), M.baseW(2 * RI, 34), M.dia("disc", "একটি চাকতির ব্যাস", DISC, 10, "চাকতির মাঝখান দিয়ে।"), gauge("border", "কিনারার চওড়া", cm(BORDER * 0.4), "চাকতির মাথা থেকে রাগের শেষ।", "চার দিকে।", "স্কেল", `${bn(BORDER)} পাক।`, "চারদিকে সমান।")]),
  { long: "দুই আসনের সোফার সামনে মানায়, আবার একা তোলা যায়।", wide: "ছবির মতো লম্বা চওড়ার দ্বিগুণ। অর্ধেক ৩০ সেমি মেশিনের বাঁ পাশে রাখা যায় কি না, দেখে নিন।", baseL: "দুই দিকে চাকতি ও কিনারা বাদ দিয়ে।", baseW: "ছবিতে মাঝখান পুরো চওড়ার অর্ধেকের একটু কম।", disc: "ছোট হলে মেশিনে ঘোরানো কঠিন, বড় হলে ফাঁক বেশি হয়।", border: "ফাঁকা বলয় টান টান রাখতে চওড়া ভরাট কিনারা লাগে।" }),
  base: middle, baseName: "মাঝের ওভাল", walls: [], cordOrder: ["মাঝের ওভাল, একটানা।", "২৮টি চাকতি।", "শেষে বাইরের কিনারা, এখানে সবচেয়ে বেশি কর্ড লাগে।"],
  components: [
    coilCard(data, { id: "base", name: "Oval centre", nameBn: "মাঝের লম্বা ওভাল", base: middle, row: /^মাঝের/, inspect: ["লম্বা পাশ সোজা", "মাথায় ঢেউ নেই"] }),
    coilCard(data, { id: "disc", name: "Small discs", nameBn: "ছোট চাকতি", base: disc, disc: true, count: "২৮টি", row: /^ছোট/, inspect: ["সব ৮ সেমি", "টেবিলে সমতল"] }),
    ringCard(data, { id: "border", name: "Solid border", nameBn: "বাইরের কিনারা", base: border, row: /^বাইরের/, index: 2, product: "reverie", heads: "চাকতির মাথায়", inspect: ["প্রতিটি চাকতি আটকানো", "কিনারা মেঝেতে লেগে থাকে"] }),
  ],
  assemblyNote: "কাগজ না খুলে কিনারার অন্তত পাঁচ পাক দিন। তার আগে চাকতি সরে যেতে পারে।",
  origin: { photo: photo("reverie"), seen: ["লম্বা ওভাল রাগ, এক রঙের বাদামি।", "মাঝে ভরাট ওভাল, তার বাইরে ছোট চাকতির বলয়।", "বাইরে চওড়া ভরাট কিনারা।"], changed: ["চাকতির সংখ্যা ২৮, যাতে গায়ে গায়ে বসে।", "মোটা বিনুনির বদলে ৪ মিমি কর্ড, তাই পাক বেশি।"], unknown: ["আসল মাপ ও চাকতির ঠিক সংখ্যা।", "চাকতি কীভাবে জোড়া।", "নিচের পিঠ।"] },
  steps: cottonSteps([
    ...cordSteps("reverie", ["caramel"], "পুরো রাগ এক রঙের, সব কর্ড একবারে কিনুন।", { caramel: "মাঝের ওভাল, ২৮ চাকতি ও কিনারা।" }),
    ...machineSteps({ double: false }), ...techniqueSteps([ovalPractice("মাঝের ওভাল এভাবেই হবে, শুধু সোজা অংশ ৫৮ সেমি।")]),
    ...coil({ ...p, base: middle, name: "মাঝের ওভাল", src: { start: 1, first: 1, grow: 2 } }),
    ...closeDisc(p, { cord: "caramel", source: 2, size: mid, done: "মাঝের ওভাল শেষ, কিনারায় ধাপ নেই।" }),
    ...discSteps({ product: "reverie", part: "disc", what: "ছোট চাকতি" }, disc, { source: 3, copies: N }),
    ...assemblySteps("reverie", "চাকতির বলয়", [
      paperStep({ source: 4, sheet: "১৩০ × ৭০ সেমি", draw: ["মাঝের ওভাল কাগজের মাঝখানে রেখে চারপাশে দাগ দিন।", `তার ${cm(4)} ও ${cm(DISC)} বাইরে আরও দুটি সমান দূরের ওভাল আঁকুন।`], divide: "মাঝের দাগটি ফিতায় মেপে সমান ২৮ ভাগ করুন।", dims: [`মাঝের ওভাল ${mid}`, "দাগ থেকে দাগ ৮.১ সেমি"], diagram: draw(paper), result: "তিন ওভাল আর ২৮টি চাকতির মাঝখান।" }),
      S("lay", "২৮টি চাকতি দাগে বসান", "ওপরের লম্বা পাশের মাঝখান, ১ নম্বর থেকে।", ["মাঝের ওভাল পিন দিয়ে আটকান।", "প্রতি চাকতির মাঝখান একটি দাগে বসান, দুটি করে পিন দিন।", "চাকতির শেষ মাথা ওভালের দিকে ঘুরিয়ে রাখুন।"], "বাইরের দাগ সব চাকতি ছুঁয়েছে কি না।", "ওভাল ঘিরে ২৮টি চাকতি গায়ে গায়ে।", [draw(laid), frame("reverie", 4)], { source: 4, topic: "joining", needs: [{ text: "২৮টি চাকতি, ৬০টি পিন" }], count: "২৮টি", mistakes: ["count", "oneside"] }),
      S("inner", "চাকতি ওভালের সাথে আর নিজেদের সাথে আটকান", "১ নম্বর চাকতির ভেতরের ছোঁয়া থেকে।", ["ওভাল ছোঁয়ার জায়গায় ১.৬ সেমি জিগজ্যাগ দিন, তিনবার।", "তারপর পাশের চাকতির ছোঁয়ায় ১.২ সেমি দিন, তিনবার।", "এভাবে একটির পর একটি এগোন।"], "কোনো চাকতি কাত হয়ে গেছে কি না।", "২৮টি চাকতি দুই দিকে আটকানো।", [draw(inner)], { source: 4, topic: "joining", needs: [{ text: "মেলানো সেলাই সুতা" }], dims: ["ওভালে ১.৬ সেমি", "পাশের চাকতিতে ১.২ সেমি"], needle: "দুই কিনারার কর্ডের মাঝে, একবার এটিতে একবার ওটিতে।", hold: "কাগজ ধরে ঘোরান, চাকতি ধরে নয়।", count: "৫৬টি জোড়া", warning: "দুই মাথার বাঁকে চাকতির মাঝে সামান্য ফাঁক থাকলে মোটা সুচে হাতে সেলাই করুন।", mistakes: ["weak", "miss"] }),
    ]),
    ...ringSteps(e, border, { source: 5, later: 6, heads: "২৮টি চাকতির মাথায়", count: N, first: draw(outer), frame: frame("reverie", 6), seam: "১.৬ সেমি" }),
    ...ringEnd(e, border, 6, "কিনারা মসৃণ, কোথাও ধাপ নেই।"),
    ...assemblySteps("reverie", "কাগজ খোলা", [tearStep(6, { k: "view", product: "reverie", index: 2 }, "প্রতি চাকতিতে আঙুল দিয়ে আলতো চাপ দিন।")]),
    ...finishSteps({ source: 6, shape: [ironStep("রাগ", 6)], symmetry: { title: "লম্বা, চওড়া ও চাকতির বলয় মিলান", action: ["মাঝ বরাবর লম্বা মাপুন।", "তিন জায়গায় চওড়া মাপুন।", `চাকতির বলয় ${cm(RO - RI)} কি না ছয় জায়গায় দেখুন।`], dims: [size], diagram: { k: "view", product: "reverie", index: 0 }, result: "দুই মাথা সমান গোল, বলয় সমান চওড়া।", mistakes: ["ends", "wave"] } }),
  ]),
  extraChecks: [{ id: "discs", title: "২৮টি চাকতি শক্ত", detail: "প্রতিটি চার জায়গায় আটকানো" }, { id: "flat", title: "রাগ মেঝেতে লেগে থাকে", detail: "দুই মাথা উঠে থাকলে পা আটকাবে" }, { id: "slip", title: "নিচে পিছল-রোধক মাদুর", detail: "মাদুর ছাড়া মেঝেতে পা দেবেন না" }],
};
