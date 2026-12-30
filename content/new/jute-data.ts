import { bn, JUTE_GRAMS } from "@/lib/bn";
import type { CordRow } from "../handbook";
import type { Amount } from "../types";
import { NONE } from "./free";
import { totalOf } from "./spec";

/** Amounts and open questions for jute. Kept free of the step helpers, because the measurement files load before those. */
export const only = (a: Partial<Amount>): Amount => ({ ...NONE, ...a });
const used = (t: CordRow[]) => t.find((r) => r.part === "যোগফল")!.total;
export const juteWeight = (t: CordRow[]) => JUTE_GRAMS.map((g) => bn(Math.round((used(t) * g) / 10) * 10)).join("–") + " গ্রাম";
/** Our guess of 9 m of thread per metre of jute cord, rounded up to 50 m. */
export const juteThread = (t: CordRow[]) => Math.ceil((used(t) * 9) / 50) * 50;
/** Our guess of 12 to 28 m of jute an hour, plus the time to place and join the parts. */
export const juteHours = (t: CordRow[], joining: [number, number]) => {
  const half = (v: number) => bn(Math.max(0.5, Math.round(v * 2) / 2));
  return `${half(totalOf(t) / 28 + joining[0])} থেকে ${half(totalOf(t) / 12 + joining[1])} ঘণ্টা`;
};
export const JUTE_UNSURE = {
  first: "এটি এখনো একবারও বানানো হয়নি। ছবিতে কোনো মাপ লেখা নেই, তাই সব মাপ আমাদের প্রস্তাব।",
  ten: "পাটের দড়িতে ১০ সারির চওড়া ৪.০ সেমি ধরা হয়েছে, এখনো মাপা হয়নি। কটন কর্ডে যা পেয়েছেন তা এখানে চলবে না।",
  machine: "আপনার মেশিনের ফাঁকা জায়গা, সুচ, সুতা, টান ও সেলাইয়ের ঘর পাটের দড়িতে চলবে কি না, পরীক্ষা হয়নি। গাইডে কোনো সেটিং ঠিক বলে লেখা হয়নি।",
  sums: "সময়, দড়ি, ওজন ও সুতা হিসাব করে বের করা, মেপে নয়।",
  bend: "পাটের দড়ি শক্ত। ছোট গোল বা সরু বাঁক কটনের মতো সহজে ঘুরবে কি না, নমুনায় দেখতে হবে।",
};
