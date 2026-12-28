import type { ReactNode } from "react";
import type { Cord } from "@/content/types";
import { bn, CORD_HEX } from "@/lib/bn";

export const INK = "#12303f";
export const hex = (c: string | number | undefined) => CORD_HEX[(c as Cord) ?? "ivory"] ?? CORD_HEX.ivory;

/** One cord seen from above. */
export function C({ d, c = "ivory", w = 26, o, cap = "butt" }: { d: string; c?: string | number; w?: number; o?: number; cap?: "butt" | "round" }) {
  return (
    <g opacity={o} fill="none" strokeLinejoin="round" strokeLinecap={cap}>
      <path d={d} stroke={INK} strokeWidth={w + 3} />
      <path d={d} stroke={hex(c)} strokeWidth={w} />
    </g>
  );
}
/** Zigzag stitches from one point to another. */
export function Z({ x1, y1, x2, y2, a = 9, p = 8, w = 3 }: { x1: number; y1: number; x2: number; y2: number; a?: number; p?: number; w?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const n = Math.max(2, Math.round(len / p));
  const nx = -(y2 - y1) / len;
  const ny = (x2 - x1) / len;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const s = i % 2 ? a : -a;
    d += `${i ? "L" : "M"}${(x1 + ((x2 - x1) * i) / n + nx * s).toFixed(1)} ${(y1 + ((y2 - y1) * i) / n + ny * s).toFixed(1)}`;
  }
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={w + 2.4} />
      <path d={d} stroke="#fff" strokeWidth={w} />
    </g>
  );
}
export function T({ x, y, s = 18, a = "middle", children }: { x: number; y: number; s?: number; a?: "start" | "middle" | "end"; children: ReactNode }) {
  return (
    <text x={x} y={y} fontSize={s} textAnchor={a}>
      {children}
    </text>
  );
}
/** Movement arrow with a white edge, so it reads on any cord colour. */
export function Ar({ d, w = 4.5 }: { d: string; w?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#fff" strokeWidth={w + 5} />
      <path d={d} stroke={INK} strokeWidth={w} markerEnd="url(#hb-m)" />
    </g>
  );
}
/** Thin pointer from a label to the thing it names. */
export const P = ({ d }: { d: string }) => <path d={d} fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" markerEnd="url(#hb-a)" />;
/** Dimension line with an arrow at both ends. */
export const Dim = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (
  <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={INK} strokeWidth={2.2} markerStart="url(#hb-a)" markerEnd="url(#hb-a)" />
);
export const Dash = ({ d, w = 2.2 }: { d: string; w?: number }) => <path d={d} fill="none" stroke={INK} strokeWidth={w} strokeDasharray="7 6" />;
export const Line = ({ d, w = 3, f = "none" }: { d: string; w?: number; f?: string }) => <path d={d} fill={f} stroke={INK} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />;
export const N = ({ x, y, n }: { x: number; y: number; n: number | string }) => (
  <g>
    <circle cx={x} cy={y} r={14} fill={INK} stroke="#fff" strokeWidth={2} />
    <text x={x} y={y + 6} fontSize={17} textAnchor="middle" style={{ fill: "#fff" }}>
      {bn(n)}
    </text>
  </g>
);
export const Pin = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (
  <g>
    <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <circle cx={x1} cy={y1} r={8} fill="#fff" stroke={INK} strokeWidth={3} />
  </g>
);
export const Scissors = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round">
    <path d="M0 0L34 46M0 0L-0 0M34 0L0 46" />
    <circle cx={-6} cy={56} r={11} fill="#fff" />
    <circle cx={40} cy={56} r={11} fill="#fff" />
  </g>
);
export const Ok = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r={13} fill="#fff" stroke={INK} strokeWidth={2.5} />
    <path d={`M${x - 6} ${y}l4 5 8 -10`} fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const No = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r={13} fill="#fff" stroke={INK} strokeWidth={2.5} />
    <path d={`M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`} fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
  </g>
);
/** Path of coiled turns `from`..`to`. `k` is pixels per cm, `s` half the straight length in cm. */
export function coilPath(from: number, to: number, k: number, s = 0, gap = 0) {
  let d = "";
  const S = s * k;
  for (let n = from; n <= to; n++) {
    const a = Math.max(0, gap + 0.4 * (n - 1) - 0.2) * k;
    const b = (gap + 0.4 * n - 0.2) * k;
    const r = (a + b) / 2;
    d += `${n === from ? "M" : "L"}${-S} ${-a}L${S} ${-a}A${r} ${r} 0 0 1 ${S} ${b}L${-S} ${b}A${b} ${b} 0 0 1 ${-S} ${-b}`;
  }
  return d;
}
