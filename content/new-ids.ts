import type { NewId } from "./types";

/** Products added from the owner's reference photos, not from the handbook. Safe to import in the browser. */
export const newIds: NewId[] = ["haven", "flourish", "paw", "ripple", "atelier", "dawn", "orb", "harvest", "gather"];
/** Guides that show the estimate labels on their list of parts and quality page. */
export const showsLabels = (id: string) => isNew(id);
/** The first five added guides, which also name every size and amount on part and step pages as proposed or estimated. */
const everywhere: NewId[] = ["haven", "flourish", "paw", "ripple", "atelier"];
export const labelsAll = (id: string) => (everywhere as string[]).includes(id);
export const isNew = (id: string): id is NewId => (newIds as string[]).includes(id);
