import type { NewId } from "./types";

/** Products added from the owner's reference photos, not from the handbook. Safe to import in the browser. */
export const newIds: NewId[] = ["haven", "flourish", "paw", "ripple", "atelier", "dawn", "orb", "harvest", "gather", "bloom", "soleil", "swirl", "rosette", "whisker"];
export const isNew = (id: string): id is NewId => (newIds as string[]).includes(id);
