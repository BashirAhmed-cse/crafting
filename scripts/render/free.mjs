/** Cords that follow a drawn path instead of a coil. `place(x, y)` turns a point of the drawing into { p, n } in space. */
export const lying = (x, y) => ({ p: [x, y, 0.2], n: [0, 0, 1] });
export const pathOn = (m, pts, place, cord) => m.cord(pts.map(([x, y]) => place(x, y)), cord);
/** Zigzag stitches along a line, on both faces. */
export const seamOn = (m, pts, place, { a = 0.12, step = 0.105, sides = [1, -1], dark = false } = {}) => {
  for (const side of sides) {
    const out = []; let k = 0, left = 0;
    for (let i = 1; i < pts.length; i++) {
      const dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1], l = Math.hypot(dx, dy);
      if (!l) continue;
      for (left += l; left > step; left -= step) { const g = k++ % 2 ? a : -a, u = 1 - left / l, f = place(pts[i - 1][0] + dx * u - (dy / l) * g, pts[i - 1][1] + dy * u + (dx / l) * g); out.push(f.p.map((v, j) => v + f.n[j] * side * 0.205)); }
    }
    if (out.length > 1) m.thread(out, undefined, dark);
  }
};
/** Separate hand stitches from one point to another. */
export const handOn = (m, list, r = 0.03) => { for (const [a, b] of list) m.thread([a, b], r); };
export const looseEnd = (len = 18) => (p) => Array.from({ length: Math.round(len / 0.3) }, (_, i) => [p[0] + (i + 1) * 0.3, p[1] + 0.036 * i, 0.2]);
export const turnArrow = (s, q, a, b, up = 0.8) => () => Array.from({ length: 15 }, (_, i) => { const f = s.point(q, a + ((b - a) * i) / 14).p; return [f[0], f[1], f[2] + up]; });
