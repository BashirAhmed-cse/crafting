const D = "০১২৩৪৫৬৭৮৯";
/** Number or text with Bengali digits. */
export const bn = (v: number | string) => String(v).replace(/[0-9]/g, (d) => D[Number(d)]);
/** Rounded number with Bengali digits, without a trailing .0 */
export const bnr = (v: number, places = 1) => bn(Number(v.toFixed(places)));
export const cm = (v: number) => `${bnr(v)} সেমি`;
export const metres = (v: number) => `${bn(v.toFixed(1))} মি`;

export const CORD_NAME: Record<string, string> = { ivory: "সাদা", mustard: "মাস্টার্ড", sky: "নীল" };
export const CORD_FULL: Record<string, string> = { ivory: "Natural Ivory (অফ-হোয়াইট)", mustard: "Mustard Yellow (মাস্টার্ড)", sky: "Sky Blue (আকাশি নীল)" };
export const CORD_HEX: Record<string, string> = { ivory: "#f0e8d6", mustard: "#d9a312", sky: "#6fb2dc" };
