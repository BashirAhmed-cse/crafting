import { handbook } from "@/content/handbook";
import type { Product } from "@/content/types";
import type { Shape } from "./store";

export const qualityOf = (p: Product) => [...handbook[p.id].quality.map((q, i) => ({ id: `q:${i}`, ...q })), ...p.extraChecks.map((c) => ({ ...c, id: `q:${c.id}` }))];
export const shapeOf = (p: Product): Shape => ({ id: p.id, name: p.name, steps: p.steps.map(({ id, stage, title, part }) => ({ id, stage, title, part })), checks: qualityOf(p).map((q) => q.id) });
