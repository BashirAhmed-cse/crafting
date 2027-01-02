import type { ProductId } from "@/content/types";

/** The day each product joined the catalogue. New products need a line here, or they count as part of the first set. */
const ADDED: Partial<Record<ProductId, string>> = {
  bloom: "2026-12-28", soleil: "2026-12-28", swirl: "2026-12-28", rosette: "2026-12-28", whisker: "2026-12-28",
  burrow: "2026-12-30", lattice: "2026-12-30", meander: "2026-12-30", meadow: "2026-12-30", eclipse: "2026-12-30", orbit: "2026-12-30", cradle: "2026-12-30", filigree: "2026-12-30", keepsake: "2026-12-30",
  solstice: "2027-01-02", trove: "2027-01-02", tandem: "2027-01-02", lofty: "2027-01-02", tidal: "2027-01-02", carousel: "2027-01-02", hearth: "2027-01-02", reverie: "2027-01-02", serene: "2027-01-02", cadence: "2027-01-02", halcyon: "2027-01-02", riviera: "2027-01-02", gateway: "2027-01-02", meridian: "2027-01-02", arcadia: "2027-01-02", fanfare: "2027-01-02",
};
export const addedOn = (id: ProductId) => ADDED[id] ?? "2026-12-27";
