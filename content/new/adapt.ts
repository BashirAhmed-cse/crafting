import type { Cord, Drawing } from "../types";
import type { BaseSpec, Palette, Step, WallSpec } from "../types";
import { amounts, cordTable, drawing, rings, wallPart, topSize, widest } from "./spec";

/** Where the work starts in each kind of step. The first match wins. */
const STARTS: [RegExp, string][] = [
  [/-grow-/, "আগের পাক যেখানে শেষ হয়েছে, সেখান থেকে একটানা।"],
  [/-rows-/, "পেছনের মাঝখানের দাগ থেকে, কর্ড না কেটে।"],
  [/-colour-\d+(-sew)?$/, "জোড়ার ১ সেমি আগে থেকে।"],
  [/-colour-/, "যেখানে আগের রঙ শেষ হয়েছে।"],
  [/-(back|tilt|climb)$/, "তলার শেষ পাক যেখানে শেষ, পেছনের মাঝখানে।"],
  [/-row2$/, "পেছনের মাঝখানের দাগ থেকে।"],
  [/-(mark|slant)$/, "কর্ডের টেপ দেওয়া মাথা থেকে।"],
  [/-(fold)$/, "প্রথম দাগ থেকে।"],
  [/-(wind)$/, "তেরছা কাটা মাথা মাঝখানে রেখে।"],
  [/-(lock)$/, "ঠিক মাঝখান থেকে।"],
  [/-(groove)$/, "মাঝখানের খাঁজের এক মাথা থেকে।"],
  [/-(turn)$/, "সোজা অংশ যেখানে শেষ, বাঁকের শুরু থেকে।"],
  [/-(rim|rim-cut|rim-blend|rim-sew)$/, "শেষ মাথার ৪ সেমি আগে থেকে।"],
  [/^machine-(pull|ten)$/, "কর্ডের এক মাথা থেকে।"],
  [/^technique-(six|oval)$/, "কর্ডের এক মাথা থেকে।"],
  [/^technique-small$/, "ঠিক মাঝখান থেকে।"],
];
/**
 * The shared steps were written from the handbook's general method. On a product the handbook
 * does not cover, they are a method we have not tried yet, so the label says so.
 */
export const fresh = (steps: Step[], starts: Record<string, string> = {}): Step[] =>
  steps.map((s) => ({ ...s, status: s.status === "reference" ? "unverified" : s.status, start: s.start ?? starts[s.id] ?? STARTS.find(([r]) => r.test(s.id))?.[1] }));

/** Colour sets for a basket or tray. Every set keeps the same turns and rows, only the colours change. */
export function basketPalettes(b: BaseSpec, w: WallSpec, sets: { name: string; note: string; base: Cord[]; wall: Cord[] }[]): Palette[] {
  return sets.map((x) => {
    const B = { ...b, segs: b.segs.map((s, i) => ({ ...s, cord: x.base[i] })) };
    const W = { ...w, segs: w.segs.map((s, i) => ({ ...s, cord: x.wall[i] })) };
    const t = topSize(B, W);
    const h = t.height + 2;
    const L = w.curve ? widest(w).width : t.length;
    const inner = `<g transform="translate(0 ${-(t.width / 2) - 1.5})">${wallPart(B, W, "").inner.replace(/<(path class="hb-|text)[\s\S]*$/, "")}</g>${rings(B)}`;
    const d: Drawing = drawing(x.name, [-L / 2, -t.width / 2 - h, L, t.width + h], inner, []);
    const sum = cordTable([["তলা", amounts.base(B)], ["দেয়াল", amounts.wall(W)]]).at(-1)!;
    return { name: x.name, note: x.note, draw: d, cords: { ivory: sum.ivory, mustard: sum.mustard, sky: sum.sky } };
  });
}
