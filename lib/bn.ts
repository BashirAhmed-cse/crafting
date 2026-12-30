const D = "০১২৩৪৫৬৭৮৯";
/** Number or text with Bengali digits. */
export const bn = (v: number | string) => String(v).replace(/[0-9]/g, (d) => D[Number(d)]);
/** Rounded number with Bengali digits, without a trailing .0 */
export const bnr = (v: number, places = 1) => bn(Number(v.toFixed(places)));
export const cm = (v: number) => `${bnr(v)} সেমি`;
export const metres = (v: number) => `${bn(v.toFixed(1))} মি`;

export const CORD_NAME: Record<string, string> = { ivory: "সাদা", mustard: "মাস্টার্ড", sky: "নীল", olive: "জলপাই সবুজ", sage: "সেজ সবুজ", jute: "পাটরঙা", brown: "বাদামি", cream: "আইভরি", pale: "হালকা পাটরঙা" };
export const CORD_FULL: Record<string, string> = { ivory: "Natural Ivory (অফ-হোয়াইট)", mustard: "Mustard Yellow (মাস্টার্ড)", sky: "Sky Blue (আকাশি নীল)", olive: "Olive Green (জলপাই সবুজ পাট)", sage: "Sage Green (সেজ সবুজ পাট)", jute: "Natural Jute (পাটের নিজের সোনালি রঙ)", brown: "Natural Brown (বাদামি পাট)", cream: "Natural Ivory (আইভরি পাট)", pale: "Light Natural Jute (হালকা পাট)" };
export const CORD_HEX: Record<string, string> = { ivory: "#f0e8d6", mustard: "#d9a312", sky: "#6fb2dc", olive: "#6f7d33", sage: "#93b59c", jute: "#cfa566", brown: "#b17c40", cream: "#f1e9d8", pale: "#dfd1b5" };

/** The colours of each material, in the order they are listed. */
export const COTTON = ["ivory", "mustard", "sky"] as const;
export const JUTE = ["olive", "sage", "brown", "jute", "pale", "cream"] as const;
/** What a jute product is made of, in the owner's words. */
export const JUTE_NAME = "৪ মিমি পাটের দড়ি (4mm Jute Cord)";
/** Our guess for 4mm jute, in grams per metre. Shops list anything from about 9 to 12. */
export const JUTE_GRAMS = [9, 12] as const;
