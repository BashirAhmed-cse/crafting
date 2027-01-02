/** Pictures of flat rugs that have open parts. */
import { flat, sheet } from "./sheet.mjs";
import { DARK } from "./engine.mjs";
import { lying, pathOn, seamOn } from "./free.mjs";
import { dense } from "./wall.mjs";
import { arc } from "@/content/new/free";
import { band } from "@/content/new/paths";

/** A solid coil or ring of the rug. */
export const solid = (b, at = [0, 0]) => { const s = sheet({ straight: b.straight, profile: flat(b), at }), from = b.open ? 1 : b.straight ? 0.76 : 0.35; return Object.assign((m, to = s.rows + 1, o) => s.sew(m, from, to, o), { s }); };
/** A short row of stitches across a joint. */
export const joints = (m, list, half = 0.8) => { for (const { p, u } of list) seamOn(m, dense([[p[0] - u[0] * half, p[1] - u[1] * half], [p[0] + u[0] * half, p[1] + u[1] * half]]), lying); };
export const line = (m, pts, cord, share = 1) => pathOn(m, share === 1 ? [...pts, pts[0]] : pts.slice(0, Math.round(pts.length * share)), lying, cord);
/** Cords side by side along a closed path, sewn together. */
export const strand = (m, path, n, cord, upTo = n) => { const b = band(path, n, true).slice(0, upTo); for (const p of b) pathOn(m, p, lying, cord); for (let i = 1; i < upTo; i++) seamOn(m, b[i].map((q, k) => [(q[0] + b[i - 1][k][0]) / 2, (q[1] + b[i - 1][k][1]) / 2]), lying, { dark: DARK.has(cord) }); };
/** A cord that climbs over another where they cross. `over`: the places where it is on top. */
export const overLine = (m, pts, cord, over) => m.cord([...pts, pts[0]].map(([x, y]) => { let h = 0; for (const c of over) { const d = Math.hypot(x - c[0], y - c[1]), k = Math.max(0, Math.min(1, (1.1 - d) / 0.8)); h = Math.max(h, k * k * (3 - 2 * k)); } return { p: [x, y, 0.2 + 0.4 * h], n: [0, 0, 1] }; }), cord);
export { arc };
