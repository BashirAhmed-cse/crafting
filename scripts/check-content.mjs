/** Run with: node scripts/check-content.mjs  (checks the guides against the handbook data) */
import { existsSync } from "node:fs";
import path from "node:path";
import { root } from "./ts-loader.mjs";

const { products, stages } = await import("@/content/products");
const { handbook, symbols, adjust } = await import("@/content/handbook");
const { mistakes } = await import("@/content/mistakes");
const { topicById, topics } = await import("@/content/knowledge");
const { turnCm, cordStraight, cordsOfBase, cordsOfWall, aroundAt, heightAt } = await import("@/lib/geometry");

const { isNew, newIds } = await import("@/content/new-ids");

const bad = [];
const ok = (c, m) => { if (!c) bad.push(m); };
const near = (a, b, t, m) => ok(Math.abs(a - b) <= t, `${m}: ${a.toFixed(2)} vs handbook ${b}`);
const CORDS = ["ivory", "mustard", "sky", "olive", "sage", "jute", "brown", "cream", "pale", "tan", "stone", "mauve", "straw", "khaki", "caramel", "coffee", "black", "white", "denim", "rust", "forest", "mint"];

const FIRST = ["quartet", "halo", "honey", "harbour", "skyline", "trio", "cloud", "sky"];
ok(FIRST.every((id, i) => products[i].id === id), "the eight handbook products come first, in order");
ok(products.slice(8).every((p, i) => isNew(p.id) && newIds[i] === p.id) && products.length === 8 + newIds.length, "added products");
ok(topics.length === 14, "fourteen topics");
for (const p of products) {
  const h = handbook[p.id];
  const ids = p.steps.map((s) => s.id);
  ok(new Set(ids).size === ids.length, `${p.id}: repeated step id ${ids.filter((x, i) => ids.indexOf(x) !== i)}`);
  const order = p.steps.map((s) => stages.findIndex((x) => x.id === s.stage));
  ok(order.every((x, i) => !i || x >= order[i - 1]), `${p.id}: stages out of order`);
  const used = new Set(p.steps.map((s) => s.source));
  h.steps.forEach((s, i) => ok(used.has(i + 1), `${p.id}: handbook step ${i + 1} (${s.title}) is not used`));
  for (const s of p.steps) {
    ok(s.diagrams.length, `${p.id}/${s.id}: no picture`);
    ok(!s.part || p.components.some((c) => c.id === s.part), `${p.id}/${s.id}: unknown part ${s.part}`);
    ok(s.stage !== "components" || s.part, `${p.id}/${s.id}: no part`);
    ok(!s.topic || topicById(s.topic), `${p.id}/${s.id}: topic`);
    ok(!s.source || h.steps[s.source - 1], `${p.id}/${s.id}: source ${s.source}`);
    for (const m of s.mistakes ?? []) ok(mistakes[m], `${p.id}/${s.id}: mistake ${m}`);
    for (const d of s.diagrams) {
      if (d.k === "symbol") ok(symbols[d.id], `${p.id}/${s.id}: symbol ${d.id}`);
      if (d.k === "frame") ok(h.steps[d.step - 1]?.frame !== undefined && existsSync(path.join(root, `public/${isNew(d.product) ? "new" : "handbook"}/steps/${d.product}-${h.steps[d.step - 1].frame}.webp`)), `${p.id}/${s.id}: frame ${d.step}`);
    }
  }
  const file = (src) => ok(existsSync(path.join(root, "public", src)), `${p.id}: missing picture ${src}`);
  file(p.hero.src);
  for (const v of h.views) for (const m of v.inner.matchAll(/href="([^"]+)"/g)) file(m[1]);
  if (isNew(p.id)) {
    file(p.origin.photo.src);
    ok(p.palettes?.length >= (p.exact ? 1 : 2), `${p.id}: colour sets`);
    for (const s of p.steps) {
      ok(s.status !== "reference" && s.status !== "tested" && s.status !== "actual", `${p.id}/${s.id}: label ${s.status}`);
      ok(!["components", "assembly"].includes(s.stage) || s.start || !s.needle, `${p.id}/${s.id}: no starting point`);
      for (const d of s.diagrams) if (d.product) ok(d.product === p.id, `${p.id}/${s.id}: picture of ${d.product}`);
    }
    const text = JSON.stringify(p) + JSON.stringify(h);
    ok(!/NaN|undefined|Infinity/.test(text), `${p.id}: broken number`);
  }
  for (const c of p.closeUps) ok(h.steps[c.step - 1]?.frame !== undefined, `${p.id}: close-up ${c.step}`);
  for (const c of p.components) ok(p.steps.some((s) => s.part === c.id), `${p.id}/${c.id}: no steps`);
  // Every base turn and wall row is covered once, in order and in the right colour.
  const cover = (steps, k, from, to, segs, tag) => {
    let n = from;
    for (const s of steps) {
      const d = s.diagrams.find((x) => x.k === k) ?? s.diagrams[0];
      if (d.k !== k || !s.needs?.[0]?.cord) continue;
      if (d.from !== n) { ok(false, `${tag}: expected ${n}, found ${d.from}`); return; }
      const g = segs.find((x) => d.from >= x.from && d.to <= x.to);
      ok(g && s.needs[0].cord === g.cord, `${tag}: colour at ${d.from}–${d.to}`);
      n = d.to + 1;
    }
    ok(n === to + 1, `${tag}: stops at ${n - 1} of ${to}`);
  };
  const row = (r) => h.cordTable.find((x) => r.test(x.part));
  if (isNew(p.id)) {
    for (const c of p.components.filter((x) => x.disc)) {
      cover(p.steps.filter((s) => s.id.startsWith(`${c.id}-grow`)), "coil", c.disc.shape === "oval" ? 2 : 4, c.disc.turns, c.disc.segs, `${p.id} ${c.id}`);
      const one = cordsOfBase(c.disc), n = c.count ? Number(c.count.replace(/[^০-৯]/g, "").replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d))) : 1;
      for (const x of c.cords) near(one[x.cord] * n, x.meters, 0.11, `${p.id} ${c.id} ${x.cord}`);
    }
    const parts = h.cordTable.filter((r) => !/^(যোগফল|১০%|মোট)/.test(r.part));
    near(parts.reduce((a, r) => a + r.total, 0), h.cordTable.find((r) => r.part === "যোগফল").total, 0.06, `${p.id} cord sum`);
  }
  if (p.walls.length && p.id !== "trio") {
    cover(p.steps.filter((s) => s.id.startsWith("base-grow")), "coil", p.base.shape === "oval" ? 2 : 4, p.base.turns, p.base.segs, `${p.id} base`);
    cover(p.steps.filter((s) => s.id.startsWith("wall-rows")), "wall", 3, p.walls[0].spec.rows, p.walls[0].spec.segs, `${p.id} wall`);
  }
  if (p.walls.length) {
    const base = cordsOfBase(p.base);
    if (p.id !== "trio") for (const c of CORDS) near(base[c] ?? 0, row(/^তলা|^ছাদ/)[c] ?? 0, 0.11, `${p.id} base ${c}`);
    const wall = Object.fromEntries(CORDS.map((c) => [c, 0]));
    for (const w of p.walls.filter((x) => !x.part)) for (const c of CORDS) wall[c] += cordsOfWall(w.spec)[c] ?? 0;
    for (const w of p.walls.filter((x) => x.part)) {
      cover(p.steps.filter((s) => s.id.startsWith(`${w.part}-rows`)), "wall", 3, w.spec.rows, w.spec.segs, `${p.id} ${w.part}`);
      const c = p.components.find((x) => x.id === w.part);
      for (const x of CORDS) near((cordsOfWall(w.spec)[x] ?? 0) * w.count, c.cords.find((y) => y.cord === x)?.meters ?? 0, 0.11, `${p.id} ${w.part} ${x}`);
    }
    for (const c of CORDS) near(wall[c], row(/দেয়াল/)[c] ?? 0, 0.25, `${p.id} wall ${c}`);
  }
  const t = h.rowTables.find((x) => x.kind === "base");
  for (const r of t.rows) {
    near(turnCm(r.n, cordStraight(p.base)), r.cm, 0.06, `${p.id} turn ${r.n}`);
    const g = p.base.segs.find((s) => r.n >= s.from && r.n <= s.to);
    ok(g.cord === (p.id === "trio" ? "sky" : r.cord), `${p.id} turn ${r.n}: colour`);
  }
  h.rowTables.filter((x) => x.kind === "wall").forEach((w, i) => {
    const spec = (p.walls.find((x) => w.title.startsWith(x.label)) ?? p.walls[i]).spec;
    for (const r of w.rows) {
      const g = spec.segs.find((s) => r.n >= s.from && r.n <= s.to);
      ok(g?.cord === r.cord, `${p.id} wall ${i} row ${r.n}: colour ${g?.cord} vs ${r.cord}`);
      near(r.height, heightAt(spec, r.n), 0.06, `${p.id} row ${r.n} height`);
      near(aroundAt(spec, r.n), r.around, 0.01, `${p.id} row ${r.n} around`);
    }
    ok(spec.rows === w.rows[w.rows.length - 1].n, `${p.id} wall ${i}: rows`);
  });
  near(p.cordM, h.cordTable.find((r) => r.part.startsWith("মোট")).total, 0.001, `${p.id} total cord`);
  for (const w of ["3.6", "3.8", "4.0", "4.2"]) {
    const a = adjust[p.id][w];
    near(Math.round((p.base.turns * 4) / +w), a.turns, 0, `${p.id} turns at ${w}`);
    if (a.rows) near(Math.round((p.walls[0].spec.rows * 4) / +w), a.rows, 0, `${p.id} rows at ${w}`);
  }
}
console.log(products.map((p) => `${p.id} ${p.steps.length} steps`).join(", "));
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log("All checks passed");
