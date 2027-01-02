import type { CardData } from "@/components/library";
import type { ToolProduct } from "@/components/tools";
import { handbook } from "@/content/handbook";
import { products } from "@/content/products";
import type { Cord, Product } from "@/content/types";
import { CORD_HEX, CORD_NAME, COTTON, JUTE, mustBuy, TO_BUY } from "./bn";
import { addedOn } from "./added";
import { shapeOf } from "./shape";

const used = (p: Product, c: Cord) => (handbook[p.id].cordTable.at(-1)![c] ?? 0) > 0;
/** The cord colours a product uses, or all three for the earlier cotton ones. */
export function colourList(p: Product): readonly Cord[] {
  return p.material === "jute" ? JUTE.filter((c) => used(p, c)) : p.plan ? [...COTTON, ...TO_BUY].filter((c) => used(p, c)) : COTTON;
}
/** Card data without step titles, to keep list pages light. */
export const cards: CardData[] = products.map((p, place) => {
  const shape = shapeOf(p);
  return { id: p.id, name: p.name, kind: p.kind, short: p.short, size: p.size, difficulty: p.difficulty, cordM: p.cordM, hours: p.hours, added: addedOn(p.id), place, photo: p.exact, cords: p.plan && colourList(p).map((c) => ({ name: CORD_NAME[c], hex: CORD_HEX[c], buy: mustBuy(c) })), palettes: p.palettes?.map((x) => [...COTTON, ...JUTE, ...TO_BUY].filter((c) => (x.cords[c] ?? 0) > 0).sort((a, b) => x.cords[b]! - x.cords[a]!).map((c) => CORD_HEX[c])), hero: p.hero, jute: p.material === "jute" || undefined, tags: [...p.groups, ...p.levels, p.material ?? "cotton"], shape: { ...shape, steps: shape.steps.map((s) => ({ ...s, title: "" })) } };
});
export const cordRows = (p: Product) => handbook[p.id].cordTable.filter((r) => r.total > 0);
export const cordTotal = (p: Product) => handbook[p.id].cordTable.find((r) => r.part.startsWith("মোট"))!;
export const wallsOf = (p: Product) => p.walls.map((w) => ({ label: w.label, rows: w.spec.rows, segs: w.spec.segs.map((s) => ({ name: CORD_NAME[s.cord], to: s.to })) }));
export const toolProducts: ToolProduct[] = products.map((p) => ({ id: p.id, name: p.name, turns: p.base!.turns, walls: wallsOf(p), parts: cordRows(p).filter((r) => !/^(যোগফল|১০%|মোট)/.test(r.part)).map(({ total: _total, ...r }) => r), jute: p.material === "jute" || undefined, photoCords: p.plan && true }));
