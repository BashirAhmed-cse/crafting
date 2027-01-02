import { baseSize } from "@/lib/geometry";
import type { BaseSpec, Cord, Drawing } from "../types";
import { matRegions, type Dims } from "./cot";
import { dash, type Pt } from "./draw";
import { arc, cordOn, lenOf, near, polar, straight } from "./free";
import { along, band, close, LINE, PAPER, stadium, ticks } from "./paths";
import { drawing, rings, type Region } from "./spec";

/** Flat rugs built from a solid middle, an open ring of pieces and a border. Everything is laid on a paper pattern first. */
/** Edge of the rug at radius `r`, starting at the middle of the top, clockwise. `s`: straight part, 0 for a round rug. */
export const edge = (s: number, r: number): Pt[] => (s ? close(stadium(s, r).slice(0, -1)) : arc([0, 0], r, 90, -270));
export type Spot = { p: Pt; u: Pt };
/** `n` places at equal distances along the edge, the first one at the middle of the top. */
export const spots = (s: number, r: number, n: number): Spot[] => { const e = edge(s, r), L = lenOf(e); return Array.from({ length: n }, (_, i) => along(e, (i * L) / n)); };
export const part = (b: BaseSpec, to: number): BaseSpec => ({ ...b, turns: to, segs: b.segs.filter((g) => g.from <= to).map((g) => ({ ...g, to: Math.min(g.to, to) })) });
export const ringsAt = (b: BaseSpec, list: Spot[]) => list.map(({ p }) => rings(b, p[0], -p[1])).join("");
/** Small marks where a disc touches the shape inside it, the shape outside it, and the next disc. */
export const touching = (list: Spot[], half: number) => {
  const out = (k: number) => list.map(({ p, u }) => ({ p: [p[0] - u[1] * half * k, p[1] + u[0] * half * k] as Pt, u }));
  return { inner: out(-1), outer: out(1), side: list.map(({ p }, i) => { const q = list[(i + 1) % list.length].p, d: Pt = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d); return { p: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2] as Pt, u: [-d[1] / l, d[0] / l] as Pt }; }) };
};
export const sewn = (list: Spot[], half = 1) => ticks(list, half, 0.34);
/** One cord going out and back `n` times round a circle, touching it at every inner bend. */
export const radial = (n: number, rin: number, rout: number, turn = 0): Pt[] => {
  const step = 360 / n, half = step / 4, k = Math.sin((half * Math.PI) / 180), c = Math.cos((half * Math.PI) / 180), out: Pt[] = [];
  const ro = ((rout - 0.2) * k) / (1 + k), ri = ((rin + 0.2) * k) / (1 - k), co = rout - 0.2 - ro, ci = rin + 0.2 + ri;
  for (let i = 0; i < n; i++) {
    const g = 90 - i * step - turn;
    out.push(...straight(polar(ci * c, g + half), polar(co * c, g + half)), ...arc(polar(co, g), ro, g + 90 + half, g - 90 - half).slice(1), ...straight(polar(co * c, g - half), polar(ci * c, g - half)).slice(1), ...arc(polar(ci, g - step / 2), ri, g - step / 2 + 90 + half, g - step / 2 + 270 - half).slice(1, -1));
  }
  return out;
};
export const inBends = (n: number, r: number, turn = 0): Spot[] => Array.from({ length: n }, (_, i) => { const g = 90 - ((i + 0.5) * 360) / n - turn; return { p: polar(r, g), u: polar(1, g - 90) }; });
export const outBends = (n: number, r: number, turn = 0): Spot[] => Array.from({ length: n }, (_, i) => { const g = 90 - (i * 360) / n - turn; return { p: polar(r, g), u: polar(1, g - 90) }; });
/** A whole rug drawn flat, and a close piece of it. */
export const sheetOf = (L: number, W: number) => {
  const G: Region = matRegions(L, W).top;
  return { G, whole: (caption: string, s: string, dims: Dims = []): Drawing => drawing(caption, G, s, dims), zoom: (caption: string, b: Region, s: string, dims: Dims = []): Drawing => near(caption, b, s, "", dims) };
};
/** Pattern lines on paper: edges at the given radii and `n` marks between two of them. */
export const pattern = (s: number, radii: number[], marks: { n: number; from: number; to: number }[] = []) => {
  const R = Math.max(...radii), L = s / 2 + R;
  return PAPER(edge(s, R), R * 0.005 + 0.05) + [...radii].sort((a, b) => a - b).slice(0, -1).map((r) => LINE(edge(s, r), R * 0.006 + 0.05)).join("") + dash(`M${-L} 0H${L}M0 ${-R}V${R}`, R * 0.003 + 0.05) + marks.map((m) => { const mid = (m.from + m.to) / 2, h = (m.to - m.from) / 2; return spots(s, mid, m.n).map(({ p, u }) => `<path d="M${(p[0] + u[1] * h).toFixed(2)} ${(-p[1] + u[0] * h).toFixed(2)}L${(p[0] - u[1] * h).toFixed(2)} ${(-p[1] - u[0] * h).toFixed(2)}" stroke="#12303f" stroke-width="${R * 0.003 + 0.04}"/>`).join(""); }).join("");
};
export const cordsOn = (path: Pt[], n: number, c: Cord) => band(path, n, true).map((p) => cordOn(p, c)).join("");
export const wide = (b: BaseSpec, n = b.turns) => { const o = baseSize(b, n); return o; };
