import { bnr } from "@/lib/bn";
import type { Drawing } from "../types";
import { cordLine, line, zig, type Pt } from "./draw";
import { drawing, type Region } from "./spec";
import type { Cord } from "../types";

/** Pieces for products whose cord leaves the plain coil. Positions are in cm, x to the right and y up. */
export type { Pt };
export const flip = (p: Pt[]): Pt[] => p.map(([x, y]) => [x, -y]);
export const lenOf = (p: Pt[]) => p.slice(1).reduce((t, q, i) => t + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
/** First `share` (0 to 1) of a path. */
export const upTo = (p: Pt[], share: number) => p.slice(0, Math.max(2, Math.round(p.length * share)));
export const polar = (r: number, deg: number, c: Pt = [0, 0]): Pt => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] + r * Math.sin((deg * Math.PI) / 180)];
/** Arc from one angle to another, in degrees, about every 2 mm. */
export const arc = (c: Pt, r: number, from: number, to: number): Pt[] => {
  const n = Math.max(3, Math.ceil((Math.abs(to - from) * Math.PI * r) / 180 / 0.2));
  return Array.from({ length: n + 1 }, (_, i) => polar(r, from + ((to - from) * i) / n, c));
};
export const straight = (a: Pt, b: Pt): Pt[] => { const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.2)); return Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]); };
/** Cord coiled clockwise from the middle outwards, seen from the front. The last turn ends at `end` degrees. */
export const spiral = (turns: number, end: number, c: Pt = [0, 0]): Pt[] => {
  const n = Math.round(turns * 48);
  return Array.from({ length: n + 1 }, (_, i) => { const u = (i / n) * turns; return polar(Math.max(0.05, 0.4 * u - 0.2), end + 360 * (turns - u), c); });
};
export const cordOn = (p: Pt[], c: Cord, o = 1) => cordLine(line(flip(p)), c, o);
export const seamOn = (p: Pt[], a = 0.22, step = 0.3) => zig(flip(p), a, step);
export const round1 = (r: Region): Region => r.map((v) => Math.round(v * 10) / 10) as Region;
/** Enlarged piece of a bigger drawing. */
export const near = (caption: string, b: Region, inner: string, extra = "", dims: Parameters<typeof drawing>[3] = []): Drawing =>
  drawing(caption, b, `<svg x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" viewBox="${b.join(" ")}">${inner}</svg>${extra}`, dims);
export const NONE = { ivory: 0, mustard: 0, sky: 0 };
export const UNSURE = {
  first: "এটি এখনো একবারও বানানো হয়নি। ছবিতে কোনো মাপ লেখা নেই, তাই সব মাপ আমাদের প্রস্তাব।",
  ten: "১০ সারির চওড়া ৪.০ সেমি ধরা হয়েছে। আপনার মেশিনে অন্য রকম হলে পাক ও সারির সংখ্যা বদলাবে।",
  sums: "সময়, কর্ড, ওজন ও সুতা হিসাব করে বের করা, মেপে নয়।",
};
/** Straight rows side by side with their size. Long strips are drawn thicker than they are, so the rows stay visible on a phone. */
export const stripPlanOf = (len: number, rows: number, cord: Cord, caption: string, upTo = rows): Drawing => {
  const k = Math.max(1, len / 40), h = rows * 0.4 * k, r = 0.2 * k, x = len / 2 - r;
  let s = "";
  for (let n = upTo; n >= 1; n--) {
    const y = -0.4 * k * (n - 0.5), e = n % 2 ? 1 : -1;
    s += cordLine(`M${-x} ${y}H${x}${n > 1 ? `M${e * x} ${y}A${r} ${r} 0 0 ${e > 0 ? 1 : 0} ${e * x} ${y + 0.4 * k}` : ""}`, cord, 1, 0.4 * k);
  }
  return drawing(caption, [-len / 2, -h - 0.4 * k, len, h + 0.8 * k], s, [
    { t: `${bnr(len)} সেমি`, h: [-len / 2, len / 2, len * 0.06 + 1], from: 0 },
    { t: `${bnr(rows * 0.4)} সেমি`, v: [-h, 0, len / 2 + len * 0.03 + 0.6], from: len / 2 },
  ]);
};
