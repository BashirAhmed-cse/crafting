import type { ProductId } from "@/content/types";

/** The day each product joined the catalogue. New products need a line here, or they count as part of the first set. */
const ADDED: Partial<Record<ProductId, string>> = {
  bloom: "2026-12-28", soleil: "2026-12-28", swirl: "2026-12-28", rosette: "2026-12-28", whisker: "2026-12-28",
  burrow: "2026-12-30", lattice: "2026-12-30", meander: "2026-12-30", meadow: "2026-12-30", eclipse: "2026-12-30", orbit: "2026-12-30", cradle: "2026-12-30", filigree: "2026-12-30", keepsake: "2026-12-30",
};
export const addedOn = (id: ProductId) => ADDED[id] ?? "2026-12-27";
