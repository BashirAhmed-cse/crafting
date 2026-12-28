import { bn, cm } from "@/lib/bn";
import { aroundAt, heightAt } from "@/lib/geometry";
import { scene } from "../builders";
import type { BaseSpec, Cord, Drawing, Step, WallSpec } from "../types";
import { cordLine, HEX, pointer, text } from "./draw";
import { basketRegions, drawing, pic, widest, type Region } from "./spec";
import type { NewId } from "../types";

/** Pieces shared by the baskets with a rounded wall, and by parts made of straight rows. */
export const bend = (from: number, to: number, rows: number) => (n: number) => from + ((to - from) * (n - 2)) / (rows - 2);
/** Angle between the base and the table while sewing: 90 for an upright wall, less for a wall that leans out. */
export const holdAngle = (lean: number) => Math.round((90 - lean) / 5) * 5;
export const holdText = (lean: number) => {
  const a = holdAngle(lean);
  return `প্রায় ${bn(a)}°${a < 85 ? " (বাইরে হেলানো)" : a > 95 ? " (ভেতরের দিকে)" : " (খাড়া)"}`;
};
/** Adds to every group of rows a picture of the angle to hold, and a step where the wall starts to close. */
export function roundedWall(steps: Step[], w: WallSpec, lean: (n: number) => number, part = "wall"): Step[] {
  const m = widest(w);
  const mid = (s: Step) => { const d = s.diagrams[0]; return d.k === "wall" ? (Math.max(3, d.from) + d.to) / 2 : 0; };
  const out = steps.map((s) => (s.id.startsWith(`${part}-rows-`) ? { ...s, status: "prototype" as const, diagrams: [s.diagrams[0], scene("tilt", { angle: holdAngle(lean(mid(s))), wall: 1 }), ...s.diagrams.slice(1)] } : s.id === `${part}-tilt` ? { ...s, diagrams: [scene("tilt", { angle: holdAngle(lean(2)), wall: 0 }), ...s.diagrams.slice(1)] } : s));
  const at = out.findIndex((s) => { const d = s.diagrams[0]; return s.id.startsWith(`${part}-rows-`) && d.k === "wall" && d.from > m.n - 4; });
  if (at < 0) return out;
  const first = out[at].diagrams[0];
  const n = first.k === "wall" ? first.from - 1 : m.n;
  const step: Step = {
    ...out[at], id: `${part}-belly`, title: "পেট সবচেয়ে চওড়া, এবার ভেতরে ঘুরবে", start: "পেছনের মাঝখানের দাগ থেকে।",
    action: ["এখানে থামুন, সুচ নিচে রাখুন।", `চারপাশ মাপুন: ${cm(aroundAt(w, n))}-এর কাছে, উচ্চতা ${cm(heightAt(w, n))}।`, "পরের সারি থেকে তলা ৯০°-এর চেয়ে বেশি তুলে ধরবেন। এতে প্রতি সারি আগের চেয়ে একটু ছোট হবে।"],
    needs: [{ text: "ফিতা, স্কেল" }], dims: [`চারপাশ ${cm(aroundAt(w, n))}`, `সবচেয়ে চওড়া ${cm(m.width)}`], cord: "কর্ড কাটবেন না। একই কর্ডে কাজ চলবে।", needle: undefined, direction: undefined, count: undefined,
    hold: "তলা একবারে নয়, প্রতি সারিতে একটু একটু করে বেশি তুলুন।", look: "উপর থেকে দেখুন পেট গোল কি না, এক পাশ বেশি ফোলা কি না।", result: "পেট গোল, দেয়াল চারদিকে সমান উঁচু।", warning: "হঠাৎ বেশি তুললে দেয়ালে ভাঁজ পড়ে।", mistakes: ["leanin", "leanout", "fold"],
    diagrams: [{ k: "wall", wall: w, from: 1, to: n }, scene("tilt", { angle: 95, wall: 1 })], status: "prototype",
  };
  return [...out.slice(0, at), step, ...out.slice(at)];
}
/** The flat views with room above the rim for a lid or handles. */
export function tallRegions(b: BaseSpec, w: WallSpec, above: number, wide = 0): ReturnType<typeof basketRegions> {
  const R = basketRegions(b, w);
  const up = (r: Region): Region => [r[0] - wide, r[1] - above, r[2] + 2 * wide, r[3] + above];
  return { front: up(R.front), back: up(R.back), side: up(R.side), top: [R.top[0] - wide, R.top[1] - wide, R.top[2] + 2 * wide, R.top[3] + 2 * wide], bottom: [R.bottom[0] - wide, R.bottom[1] - wide, R.bottom[2] + 2 * wide, R.bottom[3] + 2 * wide] };
}
export const view = (id: NewId, name: "front" | "back" | "side" | "top" | "bottom", caption: string, r: Region, dims: Parameters<typeof drawing>[3]) => drawing(caption, r, pic(id, name, r), dims);

/** Straight rows side by side, the cord turning back at each end. */
export function stripRows(len: number, rows: number, cord: Cord, upTo = rows) {
  const x = len / 2 - 0.2;
  let s = "";
  for (let n = upTo; n >= 1; n--) {
    const y = -0.4 * (n - 0.5);
    const e = n % 2 ? 1 : -1;
    s += cordLine(`M${-x} ${y}H${x}${n > 1 ? `M${e * x} ${y}A0.2 0.2 0 0 ${e > 0 ? 1 : 0} ${e * x} ${y + 0.4}` : ""}`, cord);
  }
  return s;
}
export const stripPlan = (len: number, rows: number, cord: Cord, caption: string, upTo = rows): Drawing =>
  drawing(caption, [-len / 2, -rows * 0.4 - 0.4, len, rows * 0.4 + 0.8], stripRows(len, rows, cord, upTo), [
    { t: cm(len), h: [-len / 2, len / 2, 1.6], from: 0 },
    { t: cm(rows * 0.4), v: [-rows * 0.4, 0, len / 2 + 1.2], from: len / 2 },
  ]);
/** Cross-section: the wall lies on the table with its inside up, the leg is under it, the foot is inside the mouth. */
export const insideUp = (wall: Cord, leg: Cord): Drawing => {
  const dot = (x: number, y: number, c: Cord) => `<circle cx="${x}" cy="${y}" r="0.42" fill="${HEX[c]}" stroke="#12303f" stroke-width="0.12"/>`;
  let s = `<path d="M-8 1.05H9" stroke="#12303f" stroke-width="0.22"/>`;
  for (let i = 0; i < 9; i++) s += dot(4 - 0.88 * i, -0.3, wall);
  for (let i = 0; i < 6; i++) s += dot(5.8 - 0.88 * i, 0.56, leg);
  // The rest of the basket stands up on the left.
  for (let i = 1; i < 8; i++) s += dot(-3.04 - 0.35 * i, -0.3 - 0.8 * i, wall);
  s += `<path d="M1.3 -1.2H4.1V-1.9H3V-5.2H2.4V-1.9H1.3Z" fill="#fff" stroke="#12303f" stroke-width="0.14"/><path d="M2.7 -1.2V0.9" stroke="#12303f" stroke-width="0.14"/>`;
  return drawing("পাশ থেকে কাটা দৃশ্য: ভেতরের পিঠ ওপরে, পা দেয়ালের নিচে", [-9, -7.4, 21.5, 11.4], s + text(4.6, -4.4, "ফুট মুখের ভেতরে", 0.95, "start") + pointer("M6.2 -2.3L4.4 -0.7") + text(5.4, -2.7, "দেয়ালের ভেতরের পিঠ", 0.85, "start") + pointer("M6.6 2.2L5.4 1.0") + text(4.4, 3, "হ্যান্ডেলের পা নিচে, বাইরের পিঠে", 0.85), []);
};
