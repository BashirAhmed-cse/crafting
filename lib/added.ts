import type { ProductId } from "@/content/types";

/** The day each product joined the catalogue. New products need a line here, or they count as part of the first set. */
const ADDED: Partial<Record<ProductId, string>> = {
  bloom: "2026-12-28", soleil: "2026-12-28", swirl: "2026-12-28", rosette: "2026-12-28", whisker: "2026-12-28",
};
export const addedOn = (id: ProductId) => ADDED[id] ?? "2026-12-27";
