import type { HandbookProduct } from "../handbook";
import arrows from "../generated/new-arrows.json";
import type { NewId } from "../types";
import { atelier, atelierAdjust } from "./atelier";
import { flourish, flourishAdjust } from "./flourish";
import { paw, pawAdjust } from "./paw";
import { ripple, rippleAdjust } from "./ripple";
import { haven, havenAdjust } from "./haven";

/** Products made from the owner's reference photos, in the same form as the handbook data. */
const all: Record<NewId, HandbookProduct> = { haven, flourish, paw, ripple, atelier };
const drawn = arrows as Record<string, string>;
for (const [id, p] of Object.entries(all)) for (const s of p.steps) s.overlay = drawn[`${id}-${s.frame}`];
export const newData = all;
export const newAdjust = { haven: havenAdjust, flourish: flourishAdjust, paw: pawAdjust, ripple: rippleAdjust, atelier: atelierAdjust };
