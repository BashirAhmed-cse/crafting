import { cm } from "@/lib/bn";
import type { Cord, Drawing } from "../types";
import { cordLine, dash, HEX, line, num, text, type Pt } from "./draw";
import { arc, flip, lenOf, seamOn, straight } from "./free";
import { drawing } from "./spec";

/** Paths used by the jute products. Centimetres, x to the right, y up, clockwise from the top unless said otherwise. */
export const close = (p: Pt[]): Pt[] => [...p, p[0]];
/** Rounded rectangle, half width `a`, half height `b`, corner radius `r`. Starts at the middle of the top. */
export const roundRect = (a: number, b: number, r: number): Pt[] => {
  const c = (x: number, y: number, from: number) => (r > 0.01 ? arc([x, y], r, from, from - 90) : [[x, y] as Pt]);
  return [...straight([0, b], [a - r, b]), ...c(a - r, b - r, 90), ...straight([a, b - r], [a, -b + r]).slice(1), ...c(a - r, -b + r, 0), ...straight([a - r, -b], [-a + r, -b]).slice(1), ...c(-a + r, -b + r, -90), ...straight([-a, -b + r], [-a, b - r]).slice(1), ...c(-a + r, b - r, 180), ...straight([-a + r, b], [0, b]).slice(1)];
};
/** Oval of straight length `s` (left to right) and radius `r`. */
export const stadium = (s: number, r: number) => roundRect(s / 2 + r, r, r);
/** The same path moved sideways: positive goes to the left of the direction of travel. */
export const offset = (p: Pt[], d: number, closed = false): Pt[] => {
  const n = p.length, last = closed && Math.hypot(p[0][0] - p[n - 1][0], p[0][1] - p[n - 1][1]) < 1e-6 ? n - 1 : n;
  return p.map((q, i) => {
    const k = closed ? i % last : i;
    const a = closed ? p[(k - 1 + last) % last] : p[Math.max(0, i - 1)], b = closed ? p[(k + 1) % last] : p[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    return [q[0] - (dy / l) * d, q[1] + (dx / l) * d];
  });
};
/** `n` cords side by side, centred on a path. */
export const band = (p: Pt[], n: number, closed = false) => Array.from({ length: n }, (_, i) => offset(p, (i - (n - 1) / 2) * 0.4, closed));
export const drawBand = (p: Pt[], n: number, c: Cord, closed = false, scale = 1) => band(p, n, closed).map((q) => cordLine(line(flip(q)) + (closed ? "Z" : ""), c, 1, 0.4 * scale)).join("");
/** Evenly spaced points on a path, with the direction of travel. */
export const along = (p: Pt[], d: number): { p: Pt; u: Pt } => {
  let left = d;
  for (let i = 1; i < p.length; i++) {
    const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (left <= l || i === p.length - 1) { const k = l ? left / l : 0, u: Pt = l ? [(p[i][0] - p[i - 1][0]) / l, (p[i][1] - p[i - 1][1]) / l] : [1, 0]; return { p: [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k], u }; }
    left -= l;
  }
  return { p: p[p.length - 1], u: [1, 0] };
};
/** One cord going up and down along a line: `n` waves of width `pitch`, `high` from middle to middle. x runs along, y from 0 to `high`. */
export const waves = (n: number, pitch: number, high: number): Pt[] => {
  const r = pitch / 4, out: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const x = k * pitch;
    out.push(...straight([x, high / 2], [x, high - r]).slice(k ? 1 : 0), ...arc([x + r, high - r], r, 180, 0).slice(1), ...straight([x + 2 * r, high - r], [x + 2 * r, r]).slice(1), ...arc([x + 3 * r, r], r, 180, 360).slice(1), ...straight([x + 4 * r, r], [x + 4 * r, high / 2]).slice(1));
  }
  return out;
};
/** Lays (x, y) of a strip along a path: x along it, y to its left. */
export const layOn = (strip: Pt[], path: Pt[]): Pt[] => strip.map(([x, y]) => { const q = along(path, x); return [q.p[0] - q.u[1] * y, q.p[1] + q.u[0] * y]; });
/** Where a closed path crosses itself, in the order it is walked. Every second visit goes over. */
export type Cross = { at: Pt; i: number; j: number; over: boolean };
export function weave(p: Pt[]): Cross[] {
  const n = p.length - 1, out: { at: Pt; i: number; j: number }[] = [];
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) {
    if (i === 0 && j === n - 1) continue;
    const [a, b, c, d] = [p[i], p[i + 1], p[j], p[j + 1]];
    const den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
    if (Math.abs(den) < 1e-12) continue;
    const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den, u = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den;
    if (t < 0 || t >= 1 || u < 0 || u >= 1) continue;
    const at: Pt = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    out.push({ at, i: i + t, j: j + u }, { at, i: j + u, j: i + t });
  }
  return out.sort((a, b) => a.i - b.i).map((x, k) => ({ ...x, over: k % 2 === 0 }));
}
export const LINE = (p: Pt[], w = 0.14, extra = "") => `<path d="${line(flip(p))}" fill="none" stroke="#12303f" stroke-width="${w}" ${extra}/>`;
export const PAPER = (p: Pt[], w = 0.14, fill = "#fff") => `<path d="${line(flip(p))}Z" fill="${fill}" stroke="#12303f" stroke-width="${w}"/>`;
/** Ring of rows around a shape, biggest first so the smaller ones stay on top. */
export const nest = (shapes: { p: Pt[]; c: Cord }[]) => [...shapes].reverse().map(({ p, c }) => `<path d="${line(flip(p))}Z" fill="${HEX[c]}" stroke="#12303f" stroke-opacity="0.55" stroke-width="0.06"/>`).join("");
export const hole = (p: Pt[]) => `<path d="${line(flip(p))}Z" fill="#fff" stroke="#12303f" stroke-width="0.09"/>`;
/** Short hand stitches across a line at the given places. */
export const ticks = (list: { p: Pt; u: Pt }[], half = 0.45, w = 0.22) => list.map(({ p, u }) => { const d = `M${(p[0] - u[1] * half).toFixed(2)} ${(-p[1] - u[0] * half).toFixed(2)}L${(p[0] + u[1] * half).toFixed(2)} ${(-p[1] + u[0] * half).toFixed(2)}`; return `<path d="${d}" stroke="#fff" stroke-width="${w * 2}" stroke-linecap="round"/><path d="${d}" stroke="#a02c2c" stroke-width="${w}" stroke-linecap="round"/>`; }).join("");
export const every = (p: Pt[], step: number) => { const L = lenOf(p), n = Math.max(1, Math.round(L / step)); return Array.from({ length: n }, (_, i) => along(p, ((i + 0.5) * L) / n)); };

/* ------------------------------------------------------------------ an oval ring used as a handle or strap */
export interface Ring { straight: number; open: number; rows: number; cord: Cord }
export const ringRow = (r: Ring, n: number) => 2 * r.straight + 2 * Math.PI * (r.open + 0.4 * n - 0.2);
export const ringCm = (r: Ring) => Array.from({ length: r.rows }, (_, i) => ringRow(r, i + 1)).reduce((a, b) => a + b, 0);
export const ringLong = (r: Ring) => r.straight + 2 * (r.open + 0.4 * r.rows);
export const ringWide = (r: Ring) => 2 * (r.open + 0.4 * r.rows);
/** The ring standing up: lower round end at [0, 0], upper one at [0, straight]. */
export const upright = (r: Ring, n: number): Pt[] => { const q = r.open + 0.4 * n - 0.2; return [...arc([0, r.straight], q, 180, 0), ...straight([q, r.straight], [q, 0]).slice(1), ...arc([0, 0], q, 0, -180).slice(1), ...straight([-q, 0], [-q, r.straight]).slice(1)]; };
export const ringBand = (r: Ring, upTo = r.rows) => Array.from({ length: upTo }, (_, i) => cordLine(line(flip(upright(r, upTo - i))) + "Z", r.cord)).join("");
/** Drawn lying on its side so it fills the width of a phone. */
export const ringPlan = (r: Ring, caption: string, upTo = r.rows, paper = false): Drawing => {
  const L = ringLong(r), W = ringWide(r), side = `<g transform="translate(${-r.straight / 2} 0) rotate(90)">${paper ? LINE(close(upright({ ...r, open: r.open }, 0.5)), 0.12, 'stroke-dasharray="0.5 0.3"') : ""}${upTo ? ringBand(r, upTo) : ""}</g>`;
  return drawing(caption, [-L / 2 - 0.3, -W / 2 - 0.3, L + 0.6, W + 0.6], side + (paper ? dash(`M${-r.straight / 2} ${-r.open}V${r.open}M${r.straight / 2} ${-r.open}V${r.open}`, 0.12) : ""), [
    { t: cm(L), h: [-L / 2, L / 2, W / 2 + L * 0.07], from: 0 }, { t: cm(W), v: [-W / 2, W / 2, L / 2 + L * 0.05], from: 0 },
    ...(paper ? [{ t: `সোজা অংশ ${cm(r.straight)}`, h: [-r.straight / 2, r.straight / 2, -W / 2 - L * 0.05] as [number, number, number], from: -r.open }] : []),
  ]);
};
/** The seams of a ring, for close-up drawings. */
export const ringSeams = (r: Ring) => Array.from({ length: r.rows - 1 }, (_, i) => seamOn(upright(r, i + 1.5), 0.2, 0.5)).join("");
export { num, text };
