import { bn, cm, CORD_NAME, COTTON, mustBuy, TO_BUY } from "@/lib/bn";
import { aroundAt, baseSize, heightAt } from "@/lib/geometry";
import { asPart, attachHandleSteps, frame, handleSteps, ovalBase, rimSteps, roundBase, scene, sym, wallSteps, type BaseOpts } from "../builders";
import type { HandbookProduct } from "../handbook";
import type { Amount, BaseSpec, Component, Cord, Diagram, Drawing, JuteCord, Measure, NewId, Product, Step, WallSpec } from "../types";
import { fresh } from "./adapt";
import { archCord, archHigh, archOf, archPlan, archRowCm, archRows, archWide, handShape, handWide, strapPlan, type Arch, type Hand, type Strap } from "./cot";
import { draw } from "./draw";
import { CLOCK, rowOf, upTo, words } from "./exact";
import { discEnd } from "./jute-guide";
import { S, stripSteps } from "./jute";
import { hoursOf, totalOf, weightOf } from "./spec";

/** Step and page pieces for the cotton products of January 2027. */
export { CLOCK, S };
type Raw = Parameters<typeof asPart>[1][number];
type P = { product: NewId; part: string; what: string };
/** Some shared pieces were first written for jute. In a cotton guide the word is "কর্ড". */
const inCotton = words([["পাটের দড়ি", "কর্ড"], ["পাটের ", ""], ["দড়িতে", "কর্ডে"], ["দড়ির", "কর্ডের"], ["দড়িই", "কর্ডই"], ["দড়ি", "কর্ড"], [", আঁশ খোলে না", ", মাথা খোলে না"]]);
/** A colour that is not in the house is named as one to buy in the cord step. */
const toSource = (s: Step): Step => (s.id.startsWith("cord-measure-") && mustBuy(s.id.slice(13)) ? { ...s, needs: s.needs!.map((n, i) => (i ? n : { ...n, text: `${n.text}, কিনতে হবে` })), action: [...s.action, "কেনার সময় মূল ছবি পাশে রেখে রঙ মিলান। সব কর্ড একবারে কিনুন, পরে একই রঙ নাও মিলতে পারে।"] } : s);
const STARTS: [RegExp, string][] = [[/-rest$/, "আগের সারির শেষ মাথা থেকে।"], [/^attach-box$/, "ঘরের নিচের এক কোণা থেকে।"], [/^attach-cross$/, "ঘরের এক কোণা থেকে।"], [/^attach-dense$/, "পায়ের নিচের মাথার এক পাশ থেকে।"]];
export const cottonSteps = (steps: Step[]): Step[] => fresh(steps.map((s) => ({ ...s, start: s.start ?? STARTS.find(([r]) => r.test(s.id))?.[1] }))).map(inCotton).map(toSource);
/** Width and height of the owner's photos. They are shown whole and unchanged. */
const PHOTOS: Record<string, [number, number]> = { solstice: [736, 1104], trove: [736, 1104], lofty: [736, 1104], tidal: [1200, 1500], tandem: [842, 1188], hearth: [691, 691], serene: [736, 981], cadence: [736, 1104], carousel: [1024, 1024], reverie: [1024, 1536], halcyon: [736, 736], riviera: [900, 1200], gateway: [736, 1104], meridian: [1200, 1200], arcadia: [1086, 1448], fanfare: [512, 640] };
export const photo = (id: NewId) => { const [w, h] = PHOTOS[id]; return { src: `/originals/${id}.jpg`, w, h }; };
/** The photo is the main picture and the guide keeps its colours. */
export const facts = (id: NewId, h: HandbookProduct, joining: [number, number], art: Drawing) => ({ id, exact: true as const, hours: hoursOf(h.cordTable, joining), weight: weightOf(h.cordTable), cordM: totalOf(h.cordTable), threadM: h.threadM, hero: photo(id), tools: [{ id: "match-thread", title: "কর্ডের রঙের সাথে মেলানো সেলাই সুতা", detail: "গাঢ় কর্ডে সাদা সুতা চোখে পড়ে" }], palettes: [{ name: "মূল ছবির রঙ", note: "ছবির রঙ যেমন, তেমনই।", draw: art, cords: totalAmount(h) }] });
const totalAmount = (h: HandbookProduct) => { const { part: _p, total: _t, ...c } = h.cordTable.at(-1)!; return c as Amount; };
export const cordsOf = (h: HandbookProduct, r: RegExp) => { const t = rowOf(h, r); return [...COTTON, ...TO_BUY].filter((c) => (t[c] ?? 0) > 0).map((c) => ({ cord: c as Cord, meters: t[c] as number })); };
/** What every cord sum in these guides takes for granted. */
export const sumsNote = (extra: string[] = []) => ["সেলাই করা ১ সারি ০.৪ সেমি চওড়া ধরা। ১০ সারি মেপে নিলে হিসাব আরও ঠিক হবে।", "কাটা ও জোড়ার জন্য \"ফিনিশিং ও জোড়া\" সারিতে আলাদা কর্ড ধরা আছে।", "তার ওপর ১০% বাড়তি, নষ্ট হওয়া ও ভুলের জন্য।", "ওজন প্রতি মিটার ৭ থেকে ৮ গ্রাম ধরে। নিজের ১০ মিটার কর্ড মেপে মিলিয়ে নিন।", ...extra];
export const plan = (order: number, tests: NonNullable<Product["plan"]>["tests"], purpose: string, testText: string, orderWhy: string, extra: string[] = []): NonNullable<Product["plan"]> => ({ purpose, tests, order, of: 16, orderWhy, testText, assumptions: sumsNote(extra) });
/** Adds the reason to each size, by its id. */
export const because = (list: Measure[], why: Record<string, string>): Measure[] => list.map((m) => { if (!why[m.id]) throw new Error(`no reason for ${m.id}`); return { ...m, why: why[m.id] }; });
export const gauge = (id: string, label: string, value: string, what: string, where: string, tool: string, mark: string, check: string) => ({ id, label, value, what, where, tool, mark, check });
export const sizeOf = (b: BaseSpec, n = b.turns) => { const o = baseSize(b, n); return b.straight ? `${cm(o.length)} × ${cm(o.width)}` : `ব্যাস ${cm(o.length)}`; };

/* ------------------------------------------------------------------ parts */
/** A coil that is not the bottom of the piece: the shared steps then use the name of the part. */
export const coil = (o: BaseOpts & { name?: string }): Step[] => {
  const list = o.base.straight ? ovalBase(o) : roundBase(o), n = o.name;
  return n ? list.map(words([["তলা শেষ", `${n} শেষ`], ["তলার ", `${n}-এর `], ["তলা ", `${n} `]])) : list;
};
export const edgeEnd = (p: P, cord: Cord, source: number, edge: string, extra?: Diagram) => asPart(p, rimSteps(cord, source, "full", edge, "আগের পাকের", extra));
export const closeDisc = (p: P, o: { cord: Cord; source: number; size: string; done: string; copies?: number; each?: number }) => discEnd(p, { ...o, cord: o.cord as JuteCord });
export const strip = (p: P, o: { cord: Cord; len: number; rows: number; source: number; frame?: boolean; copies?: number; ends?: string; prefix?: string }) => stripSteps(p, { ...o, cord: o.cord as JuteCord });
/** Two U handles, then the four legs on the wall. */
export const handles = (product: NewId, h: Hand, o: { make: number; join: number; place: string; mark: string; test: string; what?: string }): { make: Step[]; join: Step[] } => ({
  make: handleSteps({ product, part: "handle", what: o.what ?? "হ্যান্ডেল", u: handShape(h), source: o.make, frameIdx: true }),
  join: attachHandleSteps({ product, what: "", place: o.place, markText: o.mark, span: h.span, depth: h.depth, width: handWide(h), cord: h.cord, source: o.join, testText: o.test }),
});
/** The same part again, in another size. Only the steps with new numbers stay. */
export const again = (steps: Step[], first: Step) => [first, ...steps.filter((s) => /-(grow-|rows-|colour-\d|rim$)/.test(s.id))];
export const assemblySteps = (product: NewId, making: string, list: Parameters<typeof asPart>[1]): Step[] => asPart({ product, part: "attach", what: making }, list).map((s) => ({ ...s, stage: "assembly" as const, part: undefined }));
export { asPart, draw, frame, wallSteps };

/* ------------------------------------------------------------------ cards */
const spread = (n: number, parts = 4) => [...new Set(Array.from({ length: parts }, (_, i) => Math.round((n * (i + 1)) / parts)))].filter((x) => x > 1);
export const coilCard = (h: HandbookProduct, o: { id: string; name: string; nameBn: string; base: BaseSpec; row: RegExp; disc?: boolean; count?: string; start?: string; position?: string; inspect: string[]; note?: string }): Component => ({
  id: o.id, name: o.name, nameBn: o.nameBn, ...(o.count ? { count: o.count } : {}), ...(o.disc ? { disc: o.base } : {}), preview: { k: "coil", base: o.base, from: 1, to: o.base.turns }, dims: [sizeOf(o.base), `${bn(o.base.turns)} পাক`, ...(o.base.straight && !o.base.open ? [`প্রথম সোজা অংশ ${cm(o.base.straight)}`] : [])], cords: cordsOf(h, o.row), ...(o.note ? { cordNote: o.note } : {}),
  start: o.start ?? (o.base.straight ? `মাঝখানের ${cm(o.base.straight)} সোজা কর্ড থেকে।` : "ঠিক মাঝখান থেকে।"), position: o.position ?? "প্রতিটি পাক আগের পাকের গায়ে, টেবিলের ওপর সমতল।", direction: CLOCK,
  checkpoints: spread(o.base.turns).map((n) => `${bn(n)} পাক: ${sizeOf(o.base, n)}`), mistakes: o.base.straight ? ["ends", "bowl", "wave", "gap"] : ["center", "bowl", "wave", "notround"], inspect: o.inspect,
});
export const wallCard = (h: HandbookProduct, o: { id?: string; product: NewId; index: number; name?: string; nameBn: string; wall: WallSpec; row: RegExp; inspect: string[]; position?: string; start?: string; note?: string }): Component => ({
  id: o.id ?? "wall", name: o.name ?? "Wall", nameBn: o.nameBn, preview: { k: "part", product: o.product, index: o.index }, dims: [`উচ্চতা ${cm(heightAt(o.wall, o.wall.rows))}`, `${bn(o.wall.rows)} সারি, এর মধ্যে নতুন ${bn(o.wall.rows - 1)}`, `মুখের চারপাশ ${cm(aroundAt(o.wall, o.wall.rows))}`], cords: cordsOf(h, o.row), ...(o.note ? { cordNote: o.note } : {}),
  start: o.start ?? "তলার শেষ পাকের পেছনের মাঝখান থেকে, কর্ড না কেটে।", position: o.position ?? "নতুন সারি ঠিক আগের সারির ওপরে।", direction: "তলার মতোই একই দিকে।",
  checkpoints: spread(o.wall.rows).map((n) => `সারি ${bn(n)}: উচ্চতা ${cm(heightAt(o.wall, n))}, চারপাশ ${cm(aroundAt(o.wall, n))}`), mistakes: ["fold", "leanin", "leanout", "oneside", "rimstep"], inspect: o.inspect,
});
export const handCard = (h: HandbookProduct, o: { product: NewId; index: number; hand: Hand; row: RegExp; nameBn?: string }): Component => {
  const u = handShape(o.hand), c = CORD_NAME[o.hand.cord];
  return { id: "handle", name: "Cord handles", nameBn: o.nameBn ?? `${c} হ্যান্ডেল`, count: "২টি", preview: { k: "part", product: o.product, index: o.index }, dims: [`দুই পা ${cm(o.hand.span)} দূরে`, `পুরো উচ্চতা ${cm(u.height)}`, `চওড়া ${cm(handWide(o.hand))}, ${bn(o.hand.rows)} সারি`], cords: cordsOf(h, o.row), start: "এক পায়ের নিচের মাথা থেকে।", position: "প্রতি সারি আগের সারির বাইরের গায়ে।", direction: "একবার যাওয়া, একবার ফেরা।", checkpoints: u.lens.map((l, i) => `সারি ${bn(i + 1)}: ${cm(l)}`), mistakes: ["twist", "handles", "gap"], inspect: ["দুটি একটির ওপর আরেকটি রাখলে মেলে", "পাক খায় না, সমতল"] };
};

/* ------------------------------------------------------------------ lids, straps and arch panels */
/** A wall that is the edge of a lid: the shared steps then speak of the lid. */
export const lidWords = words([["তলা ও দেয়াল", "ঢাকনার ওপর ও কিনারা"], ["তলার", "ঢাকনার"], ["তলা ", "ঢাকনা "], ["দেয়াল", "কিনারা"]]);
export const strapJoin = (o: { id: string; lid: BaseSpec; strap: Strap; what: string; source: number; picture: number; product: NewId }): Raw[] => {
  const s = o.strap, a = archOf(s), c = CORD_NAME[s.cord], more = { source: o.source, topic: "handles" as const };
  return [
    S(`${o.id}-mark`, `${o.what}র মাঝখানে ফিতার জায়গা দাগ দিন`, "ঢাকনার ঠিক মাঝখান থেকে।", ["ঢাকনা সোজা রেখে লম্বায় ও আড়াআড়ি মাঝের দাগ টানুন।", `মাঝখান থেকে দুই দিকে ${cm(s.gap / 2)} মেপে দুটি দাগ দিন।`, `ফিতার দুই মাথার ${cm(s.foot)} করে অংশ দাগের বাইরে বসবে।`], "দুই দাগ মাঝখান থেকে সমান দূরে কি না।", "দুই মাথার জন্য দুটি পরিষ্কার জায়গা।", [draw(strapPlan(o.lid, s, 0, "ফিতার দুই মাথার জায়গা"))], { ...more, needs: [{ text: "স্কেল, চক" }], dims: [`দুই মাথার মাঝে ${cm(s.gap)}`, `প্রতি মাথা ${cm(s.foot)}`], mistakes: ["handles"] }),
    S(`${o.id}-sew`, "ঢাকনার ভেতর দিক থেকে দুই মাথা সেলাই করুন", "এক মাথার কোণা থেকে।", [`${c} ফিতার দুই মাথা ঢাকনার ওপর পিঠে পিন দিন, মাঝখান ধনুকের মতো উঠে থাকবে।`, "ঢাকনা উল্টান। ফুট এখন ঢাকনার ভেতরে, ফিতা নিচে।", "প্রতি মাথায় চারকোনা ঘর ও ভেতরে ক্রস সেলাই দিন।"], "সেলাই ফিতার কিনারার ভেতরে পড়েছে কি না, ওপর পিঠে দেখুন।", `ফিতা মাঝখানে প্রায় ${cm(a.high)} উঁচু হয়ে থাকে।`, [draw(strapPlan(o.lid, s, 2, "দুই মাথায় ঘর ও ক্রস")), frame(o.product, o.picture)], { ...more, needs: [{ text: `একটি ${c} ফিতা, ৪টি পিন` }], dims: [`ঘর ${cm(s.foot - 0.6)} × ${cm(s.rows * 0.4 - 0.4)}`, `ফিতার উচ্চতা প্রায় ${cm(a.high)}`], needle: "ঢাকনা ও ফিতা, দুই স্তরের ভেতর দিয়ে।", direction: "ঘরের চার পাশ ঘুরে, তারপর কোনাকুনি দুবার।", hold: "ফিতার মাঝের অংশ সুচের নিচ থেকে সরিয়ে রাখুন।", count: "২টি মাথা", warning: "দুই স্তরে সুচ আটকালে জোর করবেন না। মোটা সুচে হাতে একই ঘর সেলাই করুন।", mistakes: ["weak", "foot"] }),
  ];
};
/** Cords nested as one U inside another, sewn there and back. */
export const archSteps = (p: P, a: Arch, o: { source: number; picture?: number; copies?: number; what: string }): Step[] => {
  const N = archRows(a), L = cm(a.leg), more = { source: o.source, topic: "curves" as const }, name = (k: number) => CORD_NAME[archCord(a, k)];
  const plan = (k: number, t: string) => draw(archPlan(a, t, k));
  const list: Raw[] = [
    S("fold", `${name(1)} কর্ড ${L} মেপে ভাঁজ করুন`, "কর্ডের টেপ দেওয়া মাথা থেকে।", [`মাথা থেকে ${L} মেপে দাগ দিন।`, "দাগে কর্ড ঘুরিয়ে নিজের গায়ে ফিরিয়ে আনুন।", "ভাঁজের মাথা ওপরে, দুই পা নিচে। কর্ড কাটবেন না।"], "দুই পা সোজা ও সমান কি না।", "সরু একটি উল্টো U।", [plan(1, "প্রথম U")], { ...more, needs: [{ cord: archCord(a, 1), text: `${name(1)} কর্ড` }, { text: "স্কেল, কলম" }], dims: [`সোজা পা ${L}`], cord: "টেবিলে সমতল।", hold: "টেনে লম্বা করবেন না।", mistakes: ["ends"] }),
    S("first", "মাঝের খাঁজ ধরে প্রথম জিগজ্যাগ দিন", "পায়ের নিচের মাথা থেকে।", ["দুই পায়ের মাঝের খাঁজে জিগজ্যাগ দিয়ে ভাঁজ পর্যন্ত যান।", "ভাঁজের আগে থামুন, ২ সেলাই পেছনে দিন।", `কর্ডের লম্বা মাথা পায়ের নিচে ঘুরিয়ে দ্বিতীয় U শুরু করুন।`], "দুই পা সেলাইয়ে ধরা পড়েছে কি না।", "দুই পা গায়ে গায়ে আটকানো।", [plan(1, "মাঝের খাঁজে সেলাই"), sym("cords")], { ...more, needs: [{ text: "একই কর্ড" }], needle: "দুই পায়ের মাঝের খাঁজে।", direction: "নিচ থেকে ওপরে।", count: "১টি U", mistakes: ["miss"] }),
    S("turn", "প্রতি U শেষে কাজ উল্টে দিন", "পায়ের নিচের মাথায়, সুচ তুলে।", ["এক পা থেকে মাথা ঘুরে অন্য পায়ের নিচে এসে থামুন।", "কর্ড ঘুরিয়ে বাইরের গায়ে আনুন।", "কাজ বইয়ের পাতার মতো উল্টান। নতুন কর্ড আবার ফুটের ডানে আসবে।"], "নতুন কর্ড বাঁ পাশে পড়ে যায়নি।", "এক U ডান দিকে, পরেরটি বাঁ দিকে চলে।", [scene("flipWork", { cord: archCord(a, 2) }), plan(2, "দ্বিতীয় U")], { ...more, count: "প্রতি U শেষে একবার", hold: "গোল মাথায় সুচ নিচে রেখে একটু একটু ঘোরান।", mistakes: ["twist"] }),
  ];
  a.segs.forEach((g, i) => {
    if (i) list.push(S(`colour-${i}`, `${CORD_NAME[a.segs[i - 1].cord]} কেটে ${CORD_NAME[g.cord]} জোড়া দিন`, "পায়ের একদম নিচের মাথায়।", [`${bn(g.from - 1)} নম্বর U শেষ হলে কর্ড পায়ের নিচে কাটুন।`, `${CORD_NAME[g.cord]} কর্ডের মাথা একই জায়গায় বাইরের গায়ে রাখুন।`, "প্রথম ২ সেমি সামনে, পেছনে, আবার সামনে সেলাই করুন।"], "জোড়া পায়ের নিচে আছে কি না, গোল মাথায় নয়।", "রঙ বদল নিচের কিনারায়, চোখে পড়ে না।", [plan(g.from, `${bn(g.from)} নম্বর U থেকে ${CORD_NAME[g.cord]}`), sym("join" as never)], { ...more, topic: "colour", needs: [{ cord: g.cord, text: `${CORD_NAME[g.cord]} কর্ড` }, { text: "কাঁচি" }], needle: "পুরোনো ও নতুন কর্ডের মাঝের খাঁজে।", direction: "সামনে, পেছনে, আবার সামনে।", mistakes: ["bulky"] }));
    for (let f = Math.max(2, g.from); f <= g.to; ) {
      const t = g.to - f < 7 ? g.to : f + 4, from = f;
      list.push(S(`nest-${t}`, `${CORD_NAME[g.cord]} কর্ডে ${bn(from)} থেকে ${bn(t)} নম্বর U দিন`.replace(`${bn(t)} থেকে ${bn(t)}`, bn(t)), "পায়ের নিচের মাথা থেকে।", ["প্রতিটি U আগেরটির বাইরের গায়ে বসান।", "সোজা পায়ে সোজা চলুন, গোল মাথায় ধীরে ঘোরান।", `শেষে মাপুন: চওড়া ${cm(archWide(a, t))}, উঁচু ${cm(archHigh(a, t))}।`], "নিচের মাথাগুলো এক লাইনে কি না।", `${bn(t)}টি U, চওড়া ${cm(archWide(a, t))}, সমতল।`, [plan(t, `${bn(t)} নম্বর U পর্যন্ত`), sym("curve")], { ...more, needs: [{ cord: g.cord, text: `${CORD_NAME[g.cord]} কর্ড, এই ধাপে ${upTo(Array.from({ length: t - from + 1 }, (_, j) => archRowCm(a, from + j) + 0.6).reduce((x, y) => x + y, 0) / 100)}` }, { text: "স্কেল" }], dims: [`চওড়া ${cm(archWide(a, t))}`, `উঁচু ${cm(archHigh(a, t))}`, `শেষ U ${cm(archRowCm(a, t))}`], cord: "সবচেয়ে বাইরের U-এর গায়ে।", needle: "শেষ দুই U-এর মাঝের খাঁজে।", direction: "একবার ডান দিকে, একবার বাঁ দিকে।", hold: "গোল মাথায় কর্ড ঢিলা ছাড়ুন, না হলে মাঝখান বাটির মতো হবে।", count: `${bn(t - from + 1)}টি, মোট ${bn(N)}টির মধ্যে`, mistakes: ["bowl", "wave", "gap", "count"] }));
      f = t + 1;
    }
  });
  list.push(S("feet", "নিচের মাথাগুলো এক লাইনে আটকান", "এক কোণা থেকে।", ["স্কেল ধরে নিচের কিনারা সোজা করুন।", "কিনারা থেকে ০.৫ সেমি ওপরে আড়াআড়ি জিগজ্যাগ দিন, দুবার।", "বেরিয়ে থাকা সুতা কাটুন।"], "কোনো কর্ডের মাথা বেরিয়ে আছে কি না।", `${o.what} ${cm(archWide(a))} চওড়া, ${cm(archHigh(a))} উঁচু।`, [draw(archPlan(a, "নিচে আড়াআড়ি সেলাই", N, `<path d="M${-archWide(a) / 2 + 0.2} -0.5H${archWide(a) / 2 - 0.2}" stroke="#a02c2c" stroke-width="0.3"/>`)), ...(o.picture ? [frame(p.product, o.picture)] : [])], { ...more, topic: "edges", needs: [{ text: "স্কেল, সেলাই সুতা" }], needle: "সব পায়ের ওপর দিয়ে আড়াআড়ি।", direction: "এক পাশ থেকে অন্য পাশ, আবার ফেরা।", mistakes: ["weak"] }));
  if ((o.copies ?? 1) > 1) list.push(S("copy", `একই মাপে মোট ${bn(o.copies!)}টি বানান`, "আবার প্রথম ভাঁজ থেকে।", ["একই মাপে পরেরটি বানান।", "একটির ওপর একটি রেখে মিলান।"], "গোল মাথা ও নিচের কিনারা মেলে কি না।", "সবগুলো একই মাপের।", [scene("compare", { cord: archCord(a, N), w: archWide(a), h: archHigh(a) })], { ...more, dims: [`প্রতিটি ${cm(archWide(a))} × ${cm(archHigh(a))}`], count: `মোট ${bn(o.copies!)}টি`, mistakes: ["count"] }));
  return asPart(p, list);
};
export const archCard = (h: HandbookProduct, o: { id: string; name: string; nameBn: string; arch: Arch; row: RegExp; index: number; product: NewId; count?: string; inspect: string[] }): Component => ({
  id: o.id, name: o.name, nameBn: o.nameBn, ...(o.count ? { count: o.count } : {}), preview: { k: "part", product: o.product, index: o.index }, dims: [`${cm(archWide(o.arch))} × ${cm(archHigh(o.arch))}`, `${bn(archRows(o.arch))}টি U`, `সোজা পা ${cm(o.arch.leg)}`], cords: cordsOf(h, o.row), start: `মাঝের U থেকে, ${cm(o.arch.leg)} সোজা পা।`, position: "একটি U-এর বাইরে আরেকটি, সমতল।", direction: "একবার ডানে, একবার বাঁয়ে। প্রতি U শেষে কাজ উল্টান।",
  checkpoints: spread(archRows(o.arch)).map((n) => `${bn(n)}টি U: ${cm(archWide(o.arch, n))} × ${cm(archHigh(o.arch, n))}`), mistakes: ["twist", "bowl", "wave", "gap"], inspect: o.inspect,
});
export const stripCard = (h: HandbookProduct, o: { id: string; name: string; nameBn: string; len: number; rows: number; row: RegExp; index: number; product: NewId; count?: string; inspect: string[] }): Component => ({ id: o.id, name: o.name, nameBn: o.nameBn, ...(o.count ? { count: o.count } : {}), preview: { k: "part", product: o.product, index: o.index }, dims: [`${cm(o.len)} × ${cm(o.rows * 0.4)}`, `${bn(o.rows)} সারি`], cords: cordsOf(h, o.row), start: "কর্ডের বাঁধা মাথা থেকে।", position: "সোজা সারি পাশাপাশি।", direction: "একবার যাওয়া, একবার ফেরা।", checkpoints: [`প্রতি সারি ${cm(o.len)}`, `${bn(o.rows)} সারি: চওড়া ${cm(o.rows * 0.4)}`], mistakes: ["twist", "gap"], inspect: o.inspect });
/** Stop a little way up a one-colour wall and measure before going on. */
export const earlyCheck = (product: NewId, wall: WallSpec, n: number, source: number, shape: string): Raw => S("early", "এখানে থেমে দেয়ালের কোণ যাচাই করুন", "পেছনের মাঝখানের দাগ থেকে।", ["কাজ টেবিলে দাঁড় করান।", `ফিতা এক পাক ঘুরিয়ে মাপুন: ${cm(aroundAt(wall, n))} হওয়ার কথা।`, "বেশি হলে তলা একটু বেশি খাড়া ধরুন, কম হলে একটু কম।"], shape, "কোণ ঠিক, এখন একই হাতে বাকি সারি তোলা যায়।", [{ k: "wall", wall, from: 1, to: n }, frame(product, source)], { source, topic: "walls", dims: [`সারি ${bn(n)}-এ চারপাশ ${cm(aroundAt(wall, n))}`], needs: [{ text: "ফিতা" }], mistakes: ["leanout", "leanin"] });

/* ------------------------------------------------------------------ a second piece made like the first */
/** The second coil of a set: how to begin, then only the steps whose numbers are new. */
export const nextCoil = (o: BaseOpts & { name: string; like: string }): Step[] => {
  const b = o.base, c = CORD_NAME[b.segs[0].cord], more = { source: o.src.start, topic: b.straight ? "oval" as const : "round" as const, mistakes: b.straight ? ["ends" as const] : ["center" as const] };
  const [first] = asPart(o, [b.straight
    ? S("begin", `${cm(b.straight)} সোজা কর্ড দিয়ে ${o.name} শুরু করুন`, "কর্ডের তেরছা কাটা মাথা থেকে।", [`${o.like}-এর নিয়মই, শুধু মাপ আলাদা।`, `${c} কর্ড ${cm(b.straight)} সোজা বিছিয়ে মাথা ঘুরিয়ে ফিরিয়ে আনুন।`, "মাঝের খাঁজে জিগজ্যাগ দিন।"], "সোজা অংশ ঠিক মাপে আছে কি না।", "সরু দুই সারি, দুই মাথা গোল।", [{ k: "coil", base: b, from: 1, to: 2 }], { ...more, needs: [{ text: `${c} কর্ড, স্কেল` }], dims: [`সোজা অংশ ${cm(b.straight)}`], needle: "দুই কর্ডের মাঝের খাঁজে।", direction: CLOCK })
    : S("begin", `${o.name}-এর মাঝখানে ৩ পাক পেঁচিয়ে নিন`, "কর্ডের তেরছা কাটা মাথা থেকে।", [`${o.like}-এর নিয়মই, শুধু পাকের সংখ্যা আলাদা।`, `${c} কর্ডের মাথা ঘুরিয়ে ৩ পাক আঁট করে পেঁচান।`, "পিন দিয়ে ধরে মাঝখান থেকে জিগজ্যাগ দিন।"], "মাঝখানে ফুটো আছে কি না।", "৩ পাকের ছোট গোল, সমতল।", [{ k: "coil", base: b, from: 1, to: 3 }], { ...more, needs: [{ text: `${c} কর্ড, পিন` }], dims: [sizeOf(b, 3)], needle: "পাকের মাঝের খাঁজে।", direction: CLOCK })]);
  return again(coil(o), first);
};
/** The second wall of a set. `o.wall` starts on its own coil. */
export const nextWall = (o: Parameters<typeof wallSteps>[0] & { like: string; on: string; how?: string }): Step[] => {
  const c = CORD_NAME[o.wall.segs[0].cord], [first] = asPart(o, [S("begin", `${o.on} কাত করে সারি ২ তুলুন`, "পেছনের মাঝখানের দাগ থেকে।", [o.how ?? `${o.like}-এর মতোই ${o.angleText} ধরুন।`, "প্রথম ১০ সেমিতে কর্ড ধীরে কিনারার ওপরে তুলুন।", "এক পাক ঘুরে দাগে থামুন। টেবিলে বসিয়ে দেখুন।"], "ভাঁজ পড়েছে কি না।", `নিচু কিনারা দাঁড়িয়েছে, চারপাশ ${cm(aroundAt(o.wall, 2))}।`, [scene("tilt", { angle: o.angle }), { k: "wall", wall: o.wall, from: 1, to: 2 }], { source: o.src.rise, topic: "walls", needs: [{ text: `একই ${c} কর্ড` }], dims: [`চারপাশ ${cm(aroundAt(o.wall, 2))}`], needle: "দুই কর্ডের মাঝের খাঁজে।", direction: "একই দিকে।", hold: `বাঁ হাতে ${o.angleText}।`, count: "১ পাক", mistakes: ["fold"] })]);
  return again(wallSteps(o), first);
};
