import type { JuteId, NewId } from "./types";

/** Products added from the owner's reference photos, not from the handbook. Safe to import in the browser. */
export const newIds: NewId[] = ["haven", "flourish", "paw", "ripple", "atelier", "dawn", "orb", "harvest", "gather", "bloom", "soleil", "swirl", "rosette", "whisker", "burrow", "lattice", "meander", "meadow", "eclipse", "orbit", "cradle", "filigree", "keepsake", "solstice", "trove", "tandem", "lofty", "tidal", "carousel", "hearth", "reverie", "serene", "cadence", "halcyon", "riviera", "gateway", "meridian", "arcadia", "fanfare"];
export const isNew = (id: string): id is NewId => (newIds as string[]).includes(id);
/** The products made of 4mm jute cord. Everything else is cotton. */
export const juteIds: JuteId[] = ["burrow", "lattice", "meander", "meadow", "eclipse", "orbit", "cradle", "filigree", "keepsake"];
export const isJute = (id: string): id is JuteId => (juteIds as string[]).includes(id);
