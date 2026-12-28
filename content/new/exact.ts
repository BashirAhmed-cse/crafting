import { cm, metres } from "@/lib/bn";
import { sym } from "../builders";
import type { LooseStep } from "../common";
import type { Cord, Drawing, Palette, Step } from "../types";
import type { HandbookProduct } from "../handbook";

/** Pieces shared by the products that must look exactly like the owner's photo. */
export const rowOf = (h: HandbookProduct, r: RegExp) => h.cordTable.find((x) => r.test(x.part))!;
/** One colour set only: the colours of the photo. */
export const onlySet = (h: HandbookProduct, name: string, draw: Drawing): Palette[] => {
  const t = rowOf(h, /^মোট/);
  return [{ name, note: "ছবির রঙ যেমন, তেমনই। এই পণ্যে অন্য রঙের সাজ দেওয়া হয়নি।", draw, cords: { ivory: t.ivory, mustard: t.mustard, sky: t.sky } }];
};
/** Same shared steps in the words of one part. */
export const words = (pairs: [string, string][]) => (s: Step): Step => JSON.parse(pairs.reduce((t, [a, b]) => t.replaceAll(a, b), JSON.stringify(s)));
export const joinSame = (c: Cord, name: string): LooseStep => ({
  id: "same", title: `${name} কর্ডের সাথে নতুন ${name} কর্ড জোড়া দিন`, making: "কর্ড জোড়ার নমুনা", start: "ছয় সারির নমুনার শেষ সারির মাঝখান থেকে।",
  action: ["কর্ড শেষ হয়ে এলে দুই মাথা সোজা কেটে মুখোমুখি রাখুন, একটির ওপর আরেকটি নয়।", "দুই পাশে ১ সেমি করে সেলাই সুতা পেঁচান।", "জোড়ার ওপর ২ সেমি সামনে, পেছনে, আবার সামনে জিগজ্যাগ দিন।"],
  needs: [{ cord: c, text: `${name} কর্ডের দুটি ছোট টুকরা` }, { text: "কাঁচি, সেলাই সুতা" }], dims: ["দুই পাশে ১ সেমি সুতা", "জোড়ার ওপর ২ সেমি, তিনবার"], cord: "নতুন কর্ড আগের কর্ডের সোজা লাইনে।", needle: "আগের সারি আর জোড়ার মাঝের খাঁজে।", direction: "যেদিকে সেলাই চলছিল সেদিকেই।", hold: "জোড়ার জায়গায় হাতের চাকা ঘুরিয়ে।", count: "১টি জোড়া",
  look: "আঙুল বুলালে জোড়া উঁচু লাগে কি না।", result: "জোড়া চোখে পড়ে না, টানলে খোলে না।", warning: "আসল কাজে জোড়া সব সময় পেছনের দিকে ফেলুন। পাশাপাশি দুই সারিতে জোড়া একই জায়গায় দেবেন না।", mistakes: ["bulky", "gap"], diagrams: [sym("join")], topic: "joining", status: "prototype",
});
export const upTo = (n: number) => `আনুমানিক ${metres(n)}`;
export const disc = (d: number) => `ব্যাস ${cm(d)}`;
export const CLOCK = "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে।";
