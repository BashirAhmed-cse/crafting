/** Drawn bundles of jute cord and of the cotton colours to buy. Usage: node scripts/render/hanks.mjs [colour,colour] */
import path from "node:path";
import { root } from "../ts-loader.mjs";
import { camera, Model, render } from "./engine.mjs";

const bundle = (m, c) => {
  for (let k = 0; k < 26; k++) {
    const layer = Math.floor(k / 9), i = k % 9, r = 2.1 + i * 0.41 - layer * 0.12, sag = 0.12 * Math.sin(k * 2.3), z = 0.22 + layer * 0.36;
    m.cord(Array.from({ length: 121 }, (_, q) => { const g = (q / 120) * 2 * Math.PI, x = (6.2 + 0.55 * i + sag) * Math.cos(g), pinch = 0.62 + 0.38 * Math.min(1, (x / 5) ** 2); return { p: [x, r * Math.sin(g) * pinch + 0.1 * Math.sin(3 * g + k), z + 0.1 * Math.sin(5 * g + k)], n: [0, 0, 1] }; }), c);
  }
  for (let i = -3; i <= 3; i++) m.cord(Array.from({ length: 41 }, (_, q) => { const g = (q / 40) * Math.PI; return { p: [i * 0.42, 3.75 * Math.cos(g), 0.1 + 1.75 * Math.sin(g) ** 0.6], n: [0, Math.cos(g), Math.sin(g)] }; }), c);
};
for (const c of process.argv[2]?.split(",") ?? ["olive", "sage", "jute", "brown", "cream", "pale", "tan", "stone", "mauve", "straw", "khaki", "caramel", "coffee", "black", "white", "denim", "rust", "forest", "mint"]) { const m = new Model(); bundle(m, c); await render(m, camera({ eye: [0, -17, 21], at: [0, 0, 0], fov: 40, W: 800, H: 600 }), { file: path.join(root, `public/new/hank-${c}.webp`), spp: 9 }); }
