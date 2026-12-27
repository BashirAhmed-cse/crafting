import { bn } from "@/lib/bn";
import type { Cord, Diagram, Drawing } from "../types";

/** Pieces for the drawings of the added products. All positions are in cm, x to the right and y down. */
export const HEX: Record<Cord, string> = { ivory: "#f0e8d6", mustard: "#d9a312", sky: "#6fb2dc" };
const INK = "#12303f";
const f = (v: number) => v.toFixed(2);
export type Pt = [number, number];
export const line = (p: Pt[]) => p.map(([x, y], i) => `${i ? "L" : "M"}${f(x)} ${f(y)}`).join("");
/** A cord seen from above. */
export const cordLine = (d: string, c: Cord, o = 1, w = 0.4) =>
  `<g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"><path d="${d}" stroke="#5b6f79" stroke-width="${f(w)}"/><path d="${d}" stroke="${HEX[c]}" stroke-width="${f(w * 0.82)}"/></g>`;
/** Zigzag stitches along a line of points. `a` is half the width of the zigzag. */
export function zig(p: Pt[], a = 0.25, step = 0.24) {
  const out: Pt[] = [];
  let k = 0;
  for (let i = 1; i < p.length; i++) {
    const [x1, y1] = p[i - 1], [x2, y2] = p[i];
    const len = Math.hypot(x2 - x1, y2 - y1);
    for (let s = 0; s < len; s += step, k++) {
      const u = s / len, g = k % 2 ? a : -a;
      out.push([x1 + (x2 - x1) * u - ((y2 - y1) / len) * g, y1 + (y2 - y1) * u + ((x2 - x1) / len) * g]);
    }
  }
  const d = line(out);
  return `<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${d}" stroke="${INK}" stroke-width="0.17"/><path d="${d}" stroke="#fff" stroke-width="0.09"/></g>`;
}
export const text = (x: number, y: number, t: string, s: number, a = "middle") => `<text x="${f(x)}" y="${f(y)}" font-size="${f(s)}" text-anchor="${a}">${t}</text>`;
export const num = (x: number, y: number, n: number, s: number) =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s * 0.85)}" fill="${INK}" stroke="#fff" stroke-width="${f(s * 0.12)}"/><text x="${f(x)}" y="${f(y + s * 0.36)}" font-size="${f(s)}" text-anchor="middle" style="fill:#fff">${bn(n)}</text>`;
/** Movement arrow with a white edge. */
export const move = (d: string, w = 0.22) =>
  `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#fff" stroke-width="${f(w * 2)}"/><path d="${d}" stroke="${INK}" stroke-width="${f(w)}" marker-end="url(#hb-m)"/></g>`;
export const pointer = (d: string, w = 0.1) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${f(w)}" marker-end="url(#hb-a)"/>`;
export const dash = (d: string, w = 0.1) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${f(w)}" stroke-dasharray="${f(w * 4)} ${f(w * 3)}"/>`;
export const pin = (x1: number, y1: number, x2: number, y2: number, s = 1) =>
  `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="#fff" stroke-width="${f(0.32 * s)}"/><path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${INK}" stroke-width="${f(0.14 * s)}"/><circle cx="${f(x1)}" cy="${f(y1)}" r="${f(0.34 * s)}" fill="#fff" stroke="${INK}" stroke-width="${f(0.13 * s)}"/>`;
export const faded = (s: string, o = 0.35) => `<g opacity="${o}">${s}</g>`;
/** The needle and presser foot from above, for showing where a seam runs. */
export const foot = (x: number, y: number, s = 1, r = 0) =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${r}) scale(${s})"><path d="M-0.75 -1.3V1.1Q-0.75 1.5 -0.4 1.5H-0.3V-0.2H0.3V1.5H0.4Q0.75 1.5 0.75 1.1V-1.3Z" fill="#fff" fill-opacity="0.72" stroke="${INK}" stroke-width="0.1"/><circle cx="0" cy="0.15" r="0.14" fill="${INK}"/></g>`;
export const draw = (d: Drawing): Diagram => ({ k: "draw", d });
