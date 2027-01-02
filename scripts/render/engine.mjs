/**
 * Small ray tracer for cord models. A model is a list of capsules (cord pieces and thread).
 * Used only to draw the pictures in public/new. Nothing here runs in the app.
 */
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { fileURLToPath } from "node:url";
import os from "node:os";
import sharp from "sharp";

const lin = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
export const COLORS = { ivory: lin("#efe6d2"), mustard: lin("#d69a1c"), sky: lin("#7fb4d3"), thread: lin("#e6decc"), olive: lin("#66742c"), sage: lin("#8db096"), jute: lin("#c99d5c"), brown: lin("#a9733a"), cream: lin("#efe6d2"), pale: lin("#dccdae"), tan: lin("#b98e5c"), stone: lin("#ab9a86"), mauve: lin("#8f7a71"), straw: lin("#d8caa0"), khaki: lin("#8f8268"), caramel: lin("#9c6533"), coffee: lin("#472c1e"), black: lin("#242322"), white: lin("#f5f3ee"), denim: lin("#3c6079"), rust: lin("#b84a22"), forest: lin("#1d3a2e"), mint: lin("#8dbba5"), shade: lin("#5d5148") };
/** Cords that are sewn with a dark thread. */
export const DARK = new Set(["coffee", "black", "forest", "mauve", "khaki", "denim", "rust", "caramel"]);
const NAMES = Object.keys(COLORS);
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** 14 numbers per capsule: a, b, radius, colour, length before a, sheet normal, spare. */
const F = 14;
export class Model {
  data = [];
  capsule(a, b, r, color, s = 0, n = [0, 0, 1]) { this.data.push(...a, ...b, r, NAMES.indexOf(color), s, ...n, 0, 0); }
  /** pts: [{p, n}] */
  cord(pts, color, r = 0.2) {
    let s = 0;
    for (let i = 1; i < pts.length; i++) {
      const c = typeof color === "function" ? color(i) : color;
      this.capsule(pts[i - 1].p, pts[i].p, r, c, s, pts[i].n);
      s += Math.hypot(...sub(pts[i].p, pts[i - 1].p));
    }
  }
  thread(pts, r = 0.023, dark = this.dark) { for (let i = 1; i < pts.length; i++) this.capsule(pts[i - 1], pts[i], r, dark ? "shade" : "thread"); }
}

function build(data) {
  const n = data.length / F;
  const box = new Float64Array(n * 6);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) {
    const a = data[i * F + k], b = data[i * F + 3 + k], r = data[i * F + 6];
    box[i * 6 + k] = Math.min(a, b) - r;
    box[i * 6 + 3 + k] = Math.max(a, b) + r;
  }
  const idx = Array.from({ length: n }, (_, i) => i);
  const nodes = [];
  const rec = (lo, hi) => {
    const me = nodes.length / 8;
    const b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
    for (let i = lo; i < hi; i++) for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], box[idx[i] * 6 + k]); b[k + 3] = Math.max(b[k + 3], box[idx[i] * 6 + 3 + k]); }
    nodes.push(...b, 0, 0);
    if (hi - lo <= 3) { nodes[me * 8 + 6] = lo; nodes[me * 8 + 7] = hi - lo; return me; }
    const d = [b[3] - b[0], b[4] - b[1], b[5] - b[2]];
    const ax = d[0] > d[1] && d[0] > d[2] ? 0 : d[1] > d[2] ? 1 : 2;
    const part = idx.slice(lo, hi).sort((p, q) => box[p * 6 + ax] + box[p * 6 + ax + 3] - box[q * 6 + ax] - box[q * 6 + ax + 3]);
    for (let i = 0; i < part.length; i++) idx[lo + i] = part[i];
    const mid = (lo + hi) >> 1;
    rec(lo, mid);
    nodes[me * 8 + 6] = rec(mid, hi);
    return me;
  };
  rec(0, n);
  const sorted = new Float64Array(new SharedArrayBuffer(n * F * 8));
  idx.forEach((j, i) => { for (let k = 0; k < F; k++) sorted[i * F + k] = data[j * F + k]; });
  const nb = new Float64Array(new SharedArrayBuffer(nodes.length * 8));
  nb.set(nodes);
  return { caps: sorted, nodes: nb };
}

/* ------------------------------------------------------------------ tracing */
const stack = new Int32Array(128);
let hitT = 0, hitI = -1;
function trace(caps, nodes, ox, oy, oz, dx, dy, dz, tmax, any) {
  hitT = tmax; hitI = -1;
  const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz;
  let sp = 0;
  stack[sp++] = 0;
  while (sp) {
    const m = stack[--sp], o = m * 8;
    let a = (nodes[o] - ox) * ix, b = (nodes[o + 3] - ox) * ix;
    let t0 = a < b ? a : b, t1 = a < b ? b : a;
    a = (nodes[o + 1] - oy) * iy; b = (nodes[o + 4] - oy) * iy;
    if (a > b) { const q = a; a = b; b = q; }
    if (a > t0) t0 = a;
    if (b < t1) t1 = b;
    a = (nodes[o + 2] - oz) * iz; b = (nodes[o + 5] - oz) * iz;
    if (a > b) { const q = a; a = b; b = q; }
    if (a > t0) t0 = a;
    if (b < t1) t1 = b;
    if (t1 < 0 || t0 > t1 || t0 > hitT) continue;
    const cnt = nodes[o + 7];
    if (!cnt) { stack[sp++] = nodes[o + 6]; stack[sp++] = m + 1; continue; }
    const lo = nodes[o + 6];
    for (let i = lo; i < lo + cnt; i++) {
      const c = i * F;
      const bax = caps[c + 3] - caps[c], bay = caps[c + 4] - caps[c + 1], baz = caps[c + 5] - caps[c + 2];
      const oax = ox - caps[c], oay = oy - caps[c + 1], oaz = oz - caps[c + 2];
      const r = caps[c + 6];
      const baba = bax * bax + bay * bay + baz * baz, bard = bax * dx + bay * dy + baz * dz, baoa = bax * oax + bay * oay + baz * oaz;
      const rdoa = dx * oax + dy * oay + dz * oaz, oaoa = oax * oax + oay * oay + oaz * oaz;
      const A = baba - bard * bard;
      let B = baba * rdoa - baoa * bard, C = baba * oaoa - baoa * baoa - r * r * baba, h = B * B - A * C, t = -1;
      if (h >= 0 && A > 1e-12) {
        t = (-B - Math.sqrt(h)) / A;
        const y = baoa + t * bard;
        if (y <= 0 || y >= baba) {
          const ocx = y <= 0 ? oax : ox - caps[c + 3], ocy = y <= 0 ? oay : oy - caps[c + 4], ocz = y <= 0 ? oaz : oz - caps[c + 5];
          B = dx * ocx + dy * ocy + dz * ocz;
          C = ocx * ocx + ocy * ocy + ocz * ocz - r * r;
          h = B * B - C;
          t = h > 0 ? -B - Math.sqrt(h) : -1;
        }
      }
      if (t > 1e-4 && t < hitT) { hitT = t; hitI = i; if (any) return true; }
    }
  }
  return hitI >= 0;
}

function renderRows({ caps, nodes, view, W, H, out, counter }) {
  const { eye, right, up, fwd, scale, ortho, spp, floor } = view;
  let seed = 1;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
  const L = norm(view.light ?? [-0.5, -0.62, 1]);
  const n2 = Math.round(Math.sqrt(spp));
  const COL = NAMES.map((k) => COLORS[k]);
  const ground = lin("#c6bcab");
  for (;;) {
    const y = Atomics.add(counter, 0, 1);
    if (y >= H) return;
    seed = y * 7919 + 17;
    for (let x = 0; x < W; x++) {
      let R = 0, G = 0, Bl = 0, Al = 0;
      for (let q = 0; q < n2 * n2; q++) {
        const px = (x + ((q % n2) + rnd()) / n2 - W / 2) * scale, py = (H / 2 - y - (((q / n2) | 0) + rnd()) / n2) * scale;
        let o = eye, d = fwd;
        if (ortho) o = [0, 1, 2].map((k) => eye[k] + right[k] * px + up[k] * py);
        else d = norm([0, 1, 2].map((k) => fwd[k] + right[k] * px + up[k] * py));
        d = d.map((v) => (Math.abs(v) < 1e-9 ? 1e-9 : v));
        let hit = trace(caps, nodes, o[0], o[1], o[2], d[0], d[1], d[2], 1e6, false);
        let t = hitT, n, col, thread = false;
        const tf = floor ? -o[2] / d[2] : -1;
        if (tf > 0 && tf < t) { hit = true; t = tf; n = [0, 0, 1]; col = ground; }
        else if (hit) {
          const c = hitI * F, p = [0, 1, 2].map((k) => o[k] + d[k] * t);
          const a = [caps[c], caps[c + 1], caps[c + 2]], ba = [caps[c + 3] - a[0], caps[c + 4] - a[1], caps[c + 5] - a[2]];
          const len = Math.hypot(...ba), ax = ba.map((v) => v / len), pa = sub(p, a);
          const s = Math.max(0, Math.min(len, dot(pa, ax)));
          n = norm([0, 1, 2].map((k) => pa[k] - ax[k] * s));
          col = COL[caps[c + 7]];
          thread = caps[c + 7] === 3 || caps[c + 7] === NAMES.length - 1;
          if (!thread) {
            // Three twisted strands: shade the grooves and tilt the surface towards them.
            const e1 = norm(cross(ax, [caps[c + 9], caps[c + 10], caps[c + 11]])), e2 = cross(e1, ax);
            const psi = 3 * Math.atan2(dot(n, e1), dot(n, e2)) + ((caps[c + 8] + s) * 2 * Math.PI) / 0.42;
            const w = Math.sin(psi), g = Math.cos(psi);
            const tang = cross(ax, n);
            n = norm([0, 1, 2].map((k) => n[k] + w * (0.34 * tang[k] + 0.3 * ax[k])));
            const m = 0.8 + 0.2 * Math.min(1, 0.75 + 0.6 * g);
            col = [col[0] * m, col[1] * m, col[2] * m];
          }
        }
        if (!hit) continue;
        Al++;
        const p = [0, 1, 2].map((k) => o[k] + d[k] * t + n[k] * 0.012);
        const l = norm(L.map((v) => v + (rnd() - 0.5) * 0.16));
        const nl = Math.max(0, dot(n, l));
        let sun = 0;
        if (nl > 0) sun = trace(caps, nodes, p[0], p[1], p[2], l[0], l[1], l[2], 200, true) ? 0 : nl;
        // One bounce of sky light.
        const u = rnd() * 2 - 1, f = rnd() * 6.2832, k = Math.sqrt(1 - u * u);
        const a = norm([n[0] + k * Math.cos(f), n[1] + k * Math.sin(f), n[2] + u]);
        const open = trace(caps, nodes, p[0], p[1], p[2], a[0], a[1], a[2], 14, true) ? 0.45 : a[2] < -0.05 && floor ? 0.6 : 1;
        const e = 0.78 * sun, am = 0.62 * open * (0.88 + 0.12 * a[2]);
        R += col[0] * (e * 1.04 + am * 0.97);
        G += col[1] * (e + am);
        Bl += col[2] * (e * 0.92 + am * 1.0);
      }
      const i = (y * W + x) * 4, m = Al || 1;
      const to = (v) => Math.max(0, Math.min(255, Math.round(255 * (v / m) ** (1 / 2.2))));
      out[i] = to(R); out[i + 1] = to(G); out[i + 2] = to(Bl);
      out[i + 3] = Math.round((255 * Al) / (n2 * n2));
    }
  }
}
if (!isMainThread && workerData?.cordRender) { renderRows(workerData); parentPort.postMessage(1); }

/** Perspective camera from `eye` to `at`, or a flat view when `ortho` holds the pixels per cm. */
export function camera({ eye, at, fov = 30, up = [0, 0, 1], W, H, ortho, light }) {
  const fwd = norm(sub(at, eye)), right = norm(cross(fwd, up)), u = cross(right, fwd);
  return { light, eye, right, up: u, fwd, ortho: !!ortho, scale: ortho ? 1 / ortho : (2 * Math.tan((fov * Math.PI) / 360)) / H, W, H };
}
/** Picture position of a point, for arrows drawn over the picture. */
export function project(cam, p) {
  const d = sub(p, cam.eye), z = cam.ortho ? 1 : dot(d, cam.fwd);
  return [cam.W / 2 + dot(d, cam.right) / z / cam.scale, cam.H / 2 - dot(d, cam.up) / z / cam.scale];
}
export async function render(model, cam, { file, spp = 9, floor = true, quality = 84 }) {
  const { caps, nodes } = build(model.data);
  const { W, H } = cam;
  const out = new Uint8Array(new SharedArrayBuffer(W * H * 4));
  const counter = new Int32Array(new SharedArrayBuffer(4));
  const job = { cordRender: true, caps, nodes, view: { ...cam, spp, floor }, W, H, out, counter };
  await Promise.all(Array.from({ length: Math.max(1, os.availableParallelism()) }, () => new Promise((ok, no) => {
    const w = new Worker(fileURLToPath(import.meta.url), { workerData: job });
    w.on("message", ok); w.on("error", no);
  })));
  const img = sharp(Buffer.from(out), { raw: { width: W, height: H, channels: 4 } });
  await (file.endsWith(".jpg") ? img.flatten({ background: "#d9cfbe" }).jpeg({ quality, mozjpeg: true }) : img.webp({ quality })).toFile(file);
}
