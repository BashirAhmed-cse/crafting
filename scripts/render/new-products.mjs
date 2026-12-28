/**
 * Draws the pictures of the added products from the same measurements the guides use.
 * Usage: node scripts/render/new-products.mjs [product] [picture] [--draft]
 * Output: public/new/* and content/generated/new-arrows.json
 */
import fs from "node:fs";
import path from "node:path";
import { root } from "../ts-loader.mjs";
import { camera, Model, project, render } from "./engine.mjs";

const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const draft = process.argv.includes("--draft");
const out = path.join(root, "public/new");
const arrowFile = path.join(root, "content/generated/new-arrows.json");
fs.mkdirSync(path.join(out, "steps"), { recursive: true });
if (!fs.existsSync(arrowFile)) fs.writeFileSync(arrowFile, "{}\n");
const arrows = JSON.parse(fs.readFileSync(arrowFile, "utf8"));
const list = {};
for (const f of fs.readdirSync(path.join(root, "scripts/render/models"))) list[f.replace(".mjs", "")] = (await import(`./models/${f}`)).default;

/** The flat views are lit from beside the camera, so no side is in the dark. */
const lights = { front: [-0.5, -1, 0.8], back: [0.5, 1, 0.8], side: [1, -0.5, 0.8], top: [-0.5, 0.4, 1], bottom: [0.5, 0.4, -1] };
const px = (v) => Math.round(draft ? v / 2 : v);
const model = (draw) => { const m = new Model(); draw(m); return m; };
for (const [id, p] of Object.entries(list)) {
  if (args[0] && args[0] !== id) continue;
  const want = (n) => !args[1] || args[1] === String(n);
  if (p.hero && want("hero")) {
    const { W = 1100, H = 1000, draw, ...c } = p.hero;
    await render(model(draw), camera({ ...c, W: px(W), H: px(H) }), { file: path.join(out, `${id}.jpg`), spp: draft ? 4 : 16 });
  }
  for (const [name, v] of Object.entries(p.views)) {
    if (!want(name)) continue;
    // A flat view of exactly the region the measurement lines are drawn on.
    const [x, y, w, h] = v.region, k = 900 / Math.max(w, h), cx = x + w / 2, cy = -(y + h / 2);
    const cam = { front: [[cx, -200, cy], [cx, 0, cy]], back: [[-cx, 200, cy], [-cx, 0, cy]], side: [[200, cx, cy], [0, cx, cy]], top: [[cx, cy, 200], [cx, cy, 0], [0, 1, 0]], bottom: [[-cx, cy, -200], [-cx, cy, 0], [0, 1, 0]] }[v.from ?? name];
    const W = px(w * k), H = px(h * k);
    await render(model(v.draw), camera({ eye: cam[0], at: cam[1], up: cam[2], W, H, ortho: W / w, light: lights[v.from ?? name] }), { file: path.join(out, `${id}-${name}.webp`), spp: draft ? 4 : 16, floor: false });
  }
  for (const [n, f] of Object.entries(p.frames)) {
    if (!want(n)) continue;
    const { draw, arrow, ...c } = f;
    const full = camera({ ...c, W: 720, H: 540 });
    await render(model(draw), draft ? camera({ ...c, W: 360, H: 270 }) : full, { file: path.join(out, "steps", `${id}-${n}.webp`), spp: draft ? 4 : 16 });
    if (arrow) {
      const d = "M" + arrow().map((q) => project(full, q).map(Math.round).join(" ")).join("L");
      arrows[`${id}-${n}`] = `<path d="${d}" class="hb-ao"/><path d="${d}" class="hb-ai" marker-end="url(#hb-b)"/>`;
    }
  }
  console.log(id, "done");
}
fs.writeFileSync(arrowFile, JSON.stringify(arrows, null, 1) + "\n");
