import type { NewId } from "./types";

/** Products added from the owner's reference photos, not from the handbook. Safe to import in the browser. */
export const newIds: NewId[] = ["haven", "flourish", "paw", "ripple", "atelier", "dawn", "orb", "harvest", "gather"];
/** The later guides, which also show the estimate labels on their list of parts and quality page. */
const labelled: NewId[] = ["dawn", "orb", "harvest", "gather"];
export const showsLabels = (id: string) => (labelled as string[]).includes(id);
export const isNew = (id: string): id is NewId => (newIds as string[]).includes(id);
