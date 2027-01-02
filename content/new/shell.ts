import type { Drawing } from "../types";
import { archHigh, archRows, type Arch, type Dims } from "./cot";
import { drawing } from "./spec";

/** Bags whose sides are made of flat panels standing round an oval floor. Sizes in cm, heights along the wall. */
export interface Shell { straight: number; turns: number; rows: number; lean: (n: number) => number }
const rad = (d: number) => (d * Math.PI) / 180;
export const radiusAt = (s: Shell, y: number) => { let r = 0.4 * s.turns; for (let n = 2; n <= Math.round(y / 0.4); n++) r += 0.4 * Math.sin(rad(s.lean(n))); return r; };
export const shellHigh = (s: Shell) => { let z = 0.4; for (let n = 2; n <= s.rows; n++) z += 0.4 * Math.cos(rad(s.lean(n))); return z; };
/** A quarter of the way round at height y: from the middle of the front to the middle of a side. */
export const quarterAt = (s: Shell, y: number) => s.straight / 2 + (Math.PI * radiusAt(s, y)) / 2;
export const topOf = (s: Shell) => { const r = radiusAt(s, s.rows * 0.4); return { length: s.straight + 2 * r, width: 2 * r, height: shellHigh(s) }; };
/** Half the width of an arch panel, and of an oval disc standing on its end, at height y. */
export const halfArch = (a: Arch, y: number) => { const R = 0.4 * archRows(a); return y <= a.leg ? R : y >= archHigh(a) ? 0 : Math.sqrt(R * R - (y - a.leg) ** 2); };
export const halfOval = (straight: number, turns: number, y: number) => { const R = 0.4 * turns, lo = R, hi = R + straight; if (y < 0 || y > straight + 2 * R) return 0; const d = y < lo ? lo - y : y > hi ? y - hi : 0; return Math.sqrt(R * R - d * d); };
/** Height where two neighbouring panels stop covering each other. */
export const splitAt = (s: Shell, a: (y: number) => number, b: (y: number) => number) => { let y = 4; while (y < s.rows * 0.4 && a(y) + b(y) >= quarterAt(s, y)) y += 0.1; return Math.round(y * 2) / 2; };
export const SEW = "#a02c2c", INK = "#12303f";
/** Outline of an arch panel up to height `to`, as an SVG path. `dx` moves it, `sides` picks the left, right or both edges. */
export const edgeLine = (a: Arch, to: number, dx = 0, side: -1 | 1 = 1, inset = 0.2) => { let d = ""; for (let y = 0.4; y <= to + 0.01; y += 0.4) d += `${d ? "L" : "M"}${(dx + side * (halfArch(a, y) - inset)).toFixed(2)} ${(-y).toFixed(2)}`; return d; };
export const red = (d: string, w = 0.34) => `<path d="${d}" fill="none" stroke="${SEW}" stroke-width="${w}" stroke-dasharray="0.9 0.5"/>`;
export const flatPlan = (caption: string, half: number, high: number, s: string, dims: Dims = [], id = "fp"): Drawing => drawing(caption, [-half, -high, 2 * half, high + 0.4], `<clipPath id="${id}"><rect x="${-half}" y="${-high}" width="${2 * half}" height="${high + 0.4}"/></clipPath><g clip-path="url(#${id})">${s}</g>`, dims);
