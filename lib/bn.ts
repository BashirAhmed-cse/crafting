const D = "০১২৩৪৫৬৭৮৯";
/** Number or text with Bengali digits. */
export const bn = (v: number | string) => String(v).replace(/[0-9]/g, (d) => D[Number(d)]);
/** Rounded number with Bengali digits, without a trailing .0 */
export const bnr = (v: number, places = 1) => bn(Number(v.toFixed(places)));
export const cm = (v: number) => `${bnr(v)} সেমি`;
export const metres = (v: number) => `${bn(v.toFixed(1))} মি`;

export const CORD_NAME: Record<string, string> = { ivory: "সাদা", mustard: "মাস্টার্ড", sky: "নীল", olive: "জলপাই সবুজ", sage: "সেজ সবুজ", jute: "পাটরঙা", brown: "বাদামি", cream: "আইভরি", pale: "হালকা পাটরঙা", tan: "বালি-বাদামি", stone: "ধূসর-বেইজ", mauve: "ধূসর-মভ", straw: "খড়রঙা", khaki: "ধূসর-খাকি", caramel: "ক্যারামেল বাদামি", coffee: "কফি বাদামি", black: "কালো", white: "ধবধবে সাদা", denim: "ডেনিম নীল", rust: "পোড়া কমলা", forest: "গাঢ় সবুজ", mint: "মিন্ট সবুজ" };
export const CORD_FULL: Record<string, string> = { ivory: "Natural Ivory (অফ-হোয়াইট)", mustard: "Mustard Yellow (মাস্টার্ড)", sky: "Sky Blue (আকাশি নীল)", olive: "Olive Green (জলপাই সবুজ পাট)", sage: "Sage Green (সেজ সবুজ পাট)", jute: "Natural Jute (পাটের নিজের সোনালি রঙ)", brown: "Natural Brown (বাদামি পাট)", cream: "Natural Ivory (আইভরি পাট)", pale: "Light Natural Jute (হালকা পাট)", tan: "Sand Tan (বালি-বাদামি)", stone: "Stone Beige (ধূসর-বেইজ)", mauve: "Mauve Taupe (ধূসর-মভ)", straw: "Pale Straw (খড়রঙা)", khaki: "Khaki Grey (ধূসর-খাকি)", caramel: "Caramel Brown (ক্যারামেল বাদামি)", coffee: "Dark Coffee (কফি বাদামি)", black: "Black (কালো)", white: "Bright White (ধবধবে সাদা)", denim: "Denim Blue (ডেনিম নীল)", rust: "Burnt Orange (পোড়া কমলা)", forest: "Forest Green (গাঢ় সবুজ)", mint: "Mint Green (মিন্ট সবুজ)" };
export const CORD_HEX: Record<string, string> = { ivory: "#f0e8d6", mustard: "#d9a312", sky: "#6fb2dc", olive: "#6f7d33", sage: "#93b59c", jute: "#cfa566", brown: "#b17c40", cream: "#f1e9d8", pale: "#dfd1b5", tan: "#c19a6b", stone: "#b8a792", mauve: "#a08b82", straw: "#ddd0a8", khaki: "#a0947a", caramel: "#ac7440", coffee: "#6a4632", black: "#4a4745", white: "#f8f7f3", denim: "#4f7590", rust: "#cb5c31", forest: "#33594a", mint: "#9fcbb6" };

/** The colours of each material, in the order they are listed. */
export const COTTON = ["ivory", "mustard", "sky"] as const;
export const JUTE = ["olive", "sage", "brown", "jute", "pale", "cream"] as const;
/** 4mm cotton cord in the other colours of the photos of January 2027. The owner does not have these yet, so they have to be bought. */
export const TO_BUY = ["tan", "stone", "mauve", "straw", "khaki", "caramel", "coffee", "black", "white", "denim", "rust", "forest", "mint"] as const;
export const mustBuy = (c: string) => (TO_BUY as readonly string[]).includes(c);
/** What a jute product is made of, in the owner's words. */
export const JUTE_NAME = "৪ মিমি পাটের দড়ি (4mm Jute Cord)";
/** Our guess for 4mm jute, in grams per metre. Shops list anything from about 9 to 12. */
export const JUTE_GRAMS = [9, 12] as const;
