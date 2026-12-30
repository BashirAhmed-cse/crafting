import { bn, CORD_NAME } from "@/lib/bn";
import { asPart, scene, sym } from "../builders";
import type { CordRow, HandbookProduct } from "../handbook";
import type { JuteCord, Measure, NewId, Palette, Step } from "../types";
import { fresh } from "./adapt";
import { rowOf, upTo, words } from "./exact";
import { S } from "./jute";
import { juteHours, juteWeight, only } from "./jute-data";
import { totalOf } from "./spec";

type P = { product: NewId; part: string; what: string };
/* ------------------------------------------------------------------ whole guides */
/** The shared base, wall and edge steps say "কর্ড". On a jute product the word is "দড়ি", except where cotton is named on purpose. */
const inJute = words([["রেকর্ড", "\u0004"], ["কটন কর্ডের", "\u0001"], ["কটন কর্ডে", "\u0002"], ["কটন কর্ড", "\u0003"], ["কর্ডের", "দড়ির"], ["কর্ডে", "দড়িতে"], ["কর্ড", "দড়ি"], ["\u0001", "কটন কর্ডের"], ["\u0002", "কটন কর্ডে"], ["\u0003", "কটন কর্ড"], ["\u0004", "রেকর্ড"]]);
/** Shared and own steps together. Nothing here was ever tried in jute, so every step says so. */
export const juteSteps = (steps: Step[], starts: Record<string, string> = {}): Step[] => fresh(steps, starts).map((s) => inJute({ ...s, status: "prototype" }));
const COLOURS: JuteCord[] = ["olive", "sage", "jute", "brown", "cream", "pale"];
export const coloursOf = (r: CordRow) => COLOURS.filter((c) => (r[c] ?? 0) > 0).map((c) => ({ cord: c, meters: r[c]! }));
/** Everything about a jute product that follows from its measurements and its photo. */
export function juteFacts(id: NewId, h: HandbookProduct, photo: { w: number; h: number }, joining: [number, number], setName: string) {
  const last = rowOf(h, /^মোট/), src = `/originals/${id}.jpg`;
  return {
    id, exact: true as const, material: "jute" as const, hours: juteHours(h.cordTable, joining), weight: juteWeight(h.cordTable), cordM: totalOf(h.cordTable), threadM: h.threadM, hero: { src, ...photo }, photo: { src, ...photo },
    palettes: [{ name: setName, note: "ছবির রঙ যেমন, তেমনই। এই পণ্যে অন্য রঙের সাজ দেওয়া হয়নি।", draw: h.views[0], cords: only(Object.fromEntries(coloursOf(last).map((x) => [x.cord, x.meters]))) }] as Palette[],
  };
}
/** Shared measuring notes with the jute word in them. */
export const juteMeasures = (list: Measure[]): Measure[] => list.map((m) => ({ ...m, mark: m.mark.replaceAll("সোজা কর্ড", "সোজা দড়ি") }));
export const cordsIn = (h: HandbookProduct, r: RegExp) => coloursOf(rowOf(h, r));
/** Tools every jute guide needs besides the usual ones. */
export const juteTools = [
  { id: "gloves", title: "পাতলা দস্তানা ও মাস্ক", detail: "পাটের আঁশ হাতে ও নাকে লাগে" },
  { id: "bigneedle", title: "মোটা হাতের সুচ ও শক্ত সুতা", detail: "যেখানে মেশিন পৌঁছায় না বা দুই স্তর মোটা" },
  { id: "brush", title: "ছোট ব্রাশ", detail: "মেশিনের নিচের ঘর থেকে আঁশ পরিষ্কার করতে" },
];
/** Close the end of a disc or a mat and keep it in one piece. */
export const discEnd = (p: P, o: { cord: JuteCord; source: number; size: string; done: string; copies?: number; each?: number }): Step[] =>
  asPart(p, [
    S("end", "শেষ মাথা তেরছা কেটে মিশিয়ে দিন", "শেষ মাথার ৪ সেমি আগে থেকে।", ["শেষ ৩ সেমি তেরছা কাটুন।", "মাথাটি আগের পাকের গায়ে শুইয়ে দিন।", "শেষ ৪ সেমি তিনবার সেলাই করুন, মাথায় সুতা পেঁচান।"], "মাথা উঁচু হয়ে আছে কি না।", o.done, [sym("end")], { source: o.source, topic: "edges", needs: [{ text: "কাঁচি, সেলাই সুতা" }], dims: [o.size, "সেলাই ৪ সেমি, তিনবার"], needle: "শেষ দুই পাকের মাঝের খাঁজে।", direction: "সামনে, পেছনে, আবার সামনে।", mistakes: ["rimstep"] }),
    ...((o.copies ?? 1) > 1 ? [S("copy", `একই মাপে মোট ${bn(o.copies!)}টি বানান`, "আবার ঠিক মাঝখান থেকে।", ["প্রথমটির মতোই একই সংখ্যক পাক দিন।", "প্রথমটির ওপর রেখে মিলান।", "পার্থক্য ০.৩ সেমির বেশি হলে শেষ পাক খুলে ঠিক করুন।"], "সবগুলোর কিনারা মেলে কি না।", `${bn(o.copies!)}টি একই মাপের।`, [scene("compare", { cord: o.cord, w: 12, h: 12 })], { source: o.source, topic: "round", needs: [{ cord: o.cord, text: `প্রতিটিতে ${CORD_NAME[o.cord]} দড়ি, ${upTo(o.each ?? 0)}` }], dims: [o.size], count: `মোট ${bn(o.copies!)}টি`, mistakes: ["count", "notround"] })] : []),
  ]);
