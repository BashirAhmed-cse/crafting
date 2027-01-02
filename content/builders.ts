import { bn, bnr, cm, CORD_NAME, metres } from "@/lib/bn";
import { aroundAt, baseCm, baseSize, cordStraight, heightAt, roundDiameter, ROW, wallCm } from "@/lib/geometry";
import type { BaseSpec, Cord, Diagram, ProductId, Seg, Step, SymbolId, UShape, WallSpec } from "./types";

export const sym = (id: SymbolId, crop?: [number, number, number, number]): Diagram => ({ k: "symbol", id, crop });
export const scene = (id: Extract<Diagram, { k: "scene" }>["id"], v?: Record<string, number | string>): Diagram => ({ k: "scene", id, v });
export const frame = (product: ProductId, step: number): Diagram => ({ k: "frame", product, step });

/** Panels of the three-part handbook drawings. */
const JOIN = [0, 1, 2].map((i) => sym("join", [i * 200, 0, 200, 220]));
const END = [0, 1, 2].map((i) => sym("end", [i * 200, 0, 200, 220]));
const RISE = [0, 1, 2].map((i) => sym("rise", [i * 200, 0, 200, 220]));
const ROUND = [0, 1, 2].map((i) => sym("round", [i * 200, 0, 200, 225]));
const OVAL = [
  sym("ovalstart", [0, 0, 300, 210]),
  sym("ovalstart", [300, 0, 300, 210]),
  sym("ovalstart", [0, 210, 300, 210]),
  sym("ovalstart", [300, 210, 300, 210]),
];

const N = CORD_NAME;
const rangeText = (from: number, to: number, unit: string) => (from === to ? `${bn(from)} নম্বর ${unit}` : `${unit} ${bn(from)} থেকে ${bn(to)}`);
const mean = "আনুমানিক";

type Part = { product: ProductId; part: string; what: string };
type Raw = Omit<Step, "stage" | "part" | "making" | "id"> & { id: string; making?: string; stage?: Step["stage"] };
const wrap = (p: Part, list: Raw[]): Step[] => list.map((s) => ({ stage: "components", part: p.part, making: p.what, ...s, id: `${p.part}-${s.id}` }));

/* ------------------------------------------------------------------ colour change */
function colourSteps(o: { id: string; from: Cord; to: Cord; where: string; full: boolean; source?: number; frame?: Diagram; note?: string; back: boolean }): Raw[] {
  const place = o.back ? "পণ্যের পেছনের মাঝখানে, যেখানে সুতার দাগ দিয়েছেন" : "যেখানে আগের পাক শেষ হয়েছে, শুরু থেকে কিনারা পর্যন্ত টানা দাগের ওপর";
  const base = { source: o.source, topic: "colour" as const, status: "reference" as const, warning: o.note };
  if (!o.full)
    return [
      {
        ...base,
        id: `${o.id}`,
        title: `${N[o.from]} থেকে ${N[o.to]} রঙে যান`,
        action: [`${o.where} শেষ হলে ${N[o.from]} কর্ড সোজা কাটুন।`, `${N[o.to]} কর্ডের মাথা মুখোমুখি রেখে দুই পাশে ১ সেমি করে সুতা পেঁচান।`, "জোড়ার ওপর ২ সেমি সামনে, পেছনে, আবার সামনে সেলাই করুন।"],
        needs: [{ cord: o.to, text: `${N[o.to]} কর্ড` }, { text: "কাঁচি, সেলাই সুতা" }],
        cord: `দুই মাথা মুখোমুখি। জোড়া ${place}।`,
        needle: "আগের মতোই, আগের সারি আর জোড়ার মাঝের খাঁজে।",
        direction: "একই দিকে।",
        hold: "সুচ নিচে রেখে কাজ ধরে রাখুন, যেন কোণ না বদলায়।",
        look: "জোড়া যেন উঁচু না হয়।",
        result: "রঙ বদলেছে, আঙুল বুলালে জোড়া টের পাওয়া যায় না।",
        mistakes: ["bulky", "count"],
        diagrams: [sym("join"), ...(o.frame ? [o.frame] : [])],
      },
    ];
  return [
    {
      ...base,
      id: `${o.id}-cut`,
      title: `${N[o.from]} কর্ড কেটে ${N[o.to]} কর্ড মুখোমুখি রাখুন`,
      action: [`${o.where} শেষ হলে থামুন, সুচ নিচে রাখুন।`, `${N[o.from]} কর্ডের মাথা সোজা কাটুন।`, `${N[o.to]} কর্ডের সোজা কাটা মাথা তার সামনে ঠেকিয়ে রাখুন।`],
      needs: [{ cord: o.to, text: `${N[o.to]} কর্ড` }, { text: "ধারালো কাঁচি" }],
      cord: `জোড়া হবে ${place}।`,
      look: "দুই মাথা ঠেকে আছে, একটির ওপর আরেকটি ওঠেনি।",
      result: "দুই কর্ড এক লাইনে, মাঝে ফাঁক নেই।",
      mistakes: ["bulky", "count"],
      diagrams: [JOIN[0], ...(o.frame ? [o.frame] : [])],
    },
    {
      ...base,
      id: `${o.id}-wrap`,
      title: "জোড়ার ওপর সুতা পেঁচিয়ে ধরুন",
      action: ["একই রঙের সেলাই সুতা নিন।", "জোড়ার দুই পাশে ১ সেমি করে সুতা পেঁচিয়ে ধরুন, যেন মাথা দুটি না সরে।"],
      needs: [{ text: "সেলাই সুতা" }],
      dims: ["দুই পাশে ১ সেমি করে"],
      cord: "মাথা দুটি মুখোমুখিই থাকবে।",
      hold: "বাঁ হাতে জোড়া চেপে ধরুন, ডান হাতে সুতা পেঁচান।",
      look: "সুতা এক স্তরে, গিঁট নেই।",
      result: "আলতো টানলে মাথা দুটি আলাদা হয় না।",
      warning: "সুতা মোটা করে পেঁচাবেন না, জায়গাটি উঁচু হয়ে যাবে।",
      mistakes: ["bulky"],
      diagrams: [JOIN[1]],
    },
    {
      ...base,
      id: `${o.id}-sew`,
      title: "জোড়ার ওপর দিয়ে সেলাই করুন",
      action: ["জোড়া ফুটের নিচে আনুন।", "২ সেমি সামনে, ২ সেমি পেছনে, আবার সামনে জিগজ্যাগ দিন।", "তারপর একই দিকে সেলাই চালিয়ে যান।"],
      dims: ["জোড়ার ওপর ২ সেমি, তিনবার"],
      cord: "নতুন কর্ড আগের সারির গায়ে লেগে থাকবে।",
      needle: "সুচ দুই সারির মাঝের খাঁজে।",
      direction: "আগে যেদিকে যাচ্ছিল সেদিকেই।",
      hold: "জোড়ার জায়গায় হাতের চাকা ঘুরিয়ে ধীরে সেলাই করুন।",
      look: "জোড়ার দুই মাথাই সেলাইয়ে ধরা পড়েছে।",
      result: "জোড়া উঁচু নয়, টানলে খোলে না।",
      mistakes: ["bulky", "miss"],
      diagrams: [JOIN[2]],
    },
  ];
}

/* ------------------------------------------------------------------ growing a base */
function chunks(seg: Seg, start: number, size: number, stops: number[] = []) {
  const out: [number, number][] = [];
  let f = Math.max(seg.from, start);
  while (f <= seg.to) {
    let t = Math.min(seg.to, f + size - 1);
    if (seg.to - t < 2) t = seg.to;
    const s = stops.find((x) => x >= f && x < t);
    if (s) t = s;
    out.push([f, t]);
    f = t + 1;
  }
  return out;
}
const sizeText = (b: BaseSpec, n: number) => {
  if (b.shape === "round") return `ব্যাস ${cm(roundDiameter(n))}`;
  const o = baseSize(b, n);
  return `${bnr(o.length)} × ${cm(o.width)}`;
};

export function growSteps(o: {
  base: BaseSpec;
  startAt: number;
  size: number;
  source: number;
  colourSource?: number;
  /** Handbook step for the second and later colour changes. */
  laterSource?: number;
  frame?: Diagram;
  colourFrame?: Diagram;
  stops?: Record<number, string>;
  fullFirst: boolean;
  noteFor?: (from: number, to: number) => string | undefined;
}): Raw[] {
  const { base } = o;
  const round = base.shape === "round";
  const out: Raw[] = [];
  base.segs.forEach((seg, i) => {
    if (i > 0)
      out.push(
        ...colourSteps({
          id: `colour-${i}`,
          from: base.segs[i - 1].cord,
          to: seg.cord,
          where: `${bn(seg.from - 1)} নম্বর পাক (${sizeText(base, seg.from - 1)})`,
          full: o.fullFirst && i === 1,
          source: (i > 1 ? o.laterSource : undefined) ?? o.colourSource ?? o.source,
          frame: i === 1 ? o.colourFrame : undefined,
          back: false,
          note: i > 1 && o.laterSource ? "এই জোড়া আগের জোড়া থেকে অন্তত ৩ সেমি দূরে রাখুন। কাছে পড়লে কর্ড একটু কেটে জোড়ার জায়গা সরান।" : i > 1 && seg.from - base.segs[i - 1].from < 4 ? "নতুন জোড়া আগের জোড়ার পাশে পড়লে জায়গা মোটা লাগে। কর্ড সমান রেখে ধীরে সেলাই করুন।" : undefined,
        }),
      );
    for (const [from, to] of chunks(seg, o.startAt, o.size, Object.keys(o.stops ?? {}).map(Number))) {
      const tight = round && from <= 4;
      const stop = o.stops?.[to];
      const last = to === base.turns;
      out.push({
        id: `grow-${to}`,
        title: `${N[seg.cord]} কর্ডে ${rangeText(from, to, "পাক")} সেলাই করুন`,
        action: [
          `${N[seg.cord]} কর্ডে ${bn(to - from + 1)} পাক দিন, মোট ${bn(to)} পাক পর্যন্ত।`,
          tight ? "প্রতি ২ সেলাই পর থামুন। সুচ নিচে রেখে ফুট তুলে একটু ঘোরান।" : round ? "সুচ এক জায়গায় থাকবে। বাঁ হাতে কাজটি ধীরে ঘোরান।" : "সোজা অংশে সোজা চালান। দুই মাথায় এসে ধীরে ঘোরান।",
          stop ?? `শেষে টেবিলে রেখে মাপুন: ${sizeText(base, to)}।`,
        ],
        needs: [{ cord: seg.cord, text: `${N[seg.cord]} কর্ড, এই ধাপে ${mean} ${metres(baseCm(from, to, cordStraight(base)) / 100)}` }],
        dims: [`${bn(to)} পাক শেষে ${sizeText(base, to)}`],
        cord: "নতুন কর্ড আগের পাকের গায়ে হালকা ছুঁয়ে থাকবে। টানবেন না, ঠেলবেন না।",
        needle: "দুই কর্ডের মাঝের খাঁজে, একবার বাঁ কর্ডে, একবার ডান কর্ডে।",
        direction: round ? "উপর থেকে দেখলে কর্ড ঘড়ির কাঁটার দিকে বাইরে যায়।" : "সব সময় একই দিকে, ঘড়ির কাঁটার দিকে বাইরে।",
        hold: round ? "বাঁ হাত কাজের ওপর চ্যাপ্টা রেখে ঘড়ির কাঁটার উল্টো দিকে ঘোরান।" : "সোজা অংশে শুধু ধরে রাখুন। মাথায় এলে কাজটি ঘড়ির কাঁটার উল্টো দিকে ঘোরান।",
        count: `${bn(to - from + 1)} পাক (${bn(from)}–${bn(to)}), মোট ${bn(base.turns)} পাকের মধ্যে`,
        look: round ? "প্রতি ৩ পাক পর টেবিলে রেখে দেখুন, কিনারা যেন না ওঠে।" : "প্রতি ৩ পাক পর দুই মাথার মাপ মিলান, আর টেবিলে রেখে দেখুন।",
        result: last ? `তলা শেষ, ${sizeText(base, to)}। টেবিলে সব দিক লেগে থাকে।` : `${sizeText(base, to)}, টেবিলে সমতল।`,
        warning: o.noteFor?.(from, to),
        mistakes: round ? (tight ? ["center", "miss", "gap"] : ["bowl", "wave", "notround", "gap"]) : ["bowl", "wave", "ends", "gap"],
        diagrams: [{ k: "coil", base, from, to }, ...(tight ? [sym("curve"), sym("turn")] : last && o.frame ? [o.frame] : [])],
        source: o.source,
        topic: round ? "round" : "oval",
        status: "reference",
      });
    }
  });
  return out;
}

export interface BaseOpts extends Part {
  base: BaseSpec;
  size?: number;
  /** Turns wound by hand before the first stitch. */
  windTurns?: number;
  src: { start: number; first: number; grow: number; colour?: number; later?: number };
  frames?: boolean;
  stops?: Record<number, string>;
  fullFirst?: boolean;
  windNote?: string;
  noteFor?: (from: number, to: number) => string | undefined;
}

export function roundBase(o: BaseOpts): Step[] {
  const c = o.base.segs[0].cord;
  const wind = o.windTurns ?? 3;
  const showFrames = o.frames !== false;
  const list: Raw[] = [
    {
      id: "slant",
      title: `${N[c]} কর্ডের মাথা তেরছা কাটুন`,
      action: [`${N[c]} কর্ড নিন।`, "কাঁচি তেরছা ধরে মাথাটি কাটুন, যেন মাথা সরু হয়।"],
      needs: [{ cord: c, text: `${N[c]} কর্ড` }, { text: "ধারালো কাঁচি" }],
      cord: "মাথা আপনার হাতে, বাকি কর্ড মেশিনের ডান পাশে ঢিলা।",
      look: "কাটা মাথা যেন ছড়িয়ে না যায়।",
      result: "সরু, তেরছা মাথা। এতে মাঝখানে ফুটো কম হয়।",
      mistakes: ["center", "tangle"],
      diagrams: [scene("slantCut", { cord: c })],
      source: o.src.start,
      topic: "round",
      status: "reference",
    },
    {
      id: "wind",
      title: `শক্ত করে ${bn(wind)} পাক পেঁচান`,
      action: [`তেরছা মাথা মাঝে রেখে হাতে ${bn(wind)} পাক পেঁচান।`, "প্রতিটি পাক আগের পাকের গায়ে থাকবে, ওপরে উঠবে না।"],
      needs: [{ cord: c, text: `${N[c]} কর্ড` }],
      dims: [`ব্যাস প্রায় ${cm(roundDiameter(wind))}`],
      cord: "প্রতিটি পাক আগের পাকের পাশে, টেবিলের ওপর সমতল।",
      direction: "উপর থেকে দেখলে ঘড়ির কাঁটার দিকে বাইরে।",
      hold: "বাঁ হাতে কয়েল চেপে ধরুন, ডান হাতে কর্ড পেঁচান।",
      count: `${bn(wind)} পাক`,
      look: "মাঝখানে ফুটো আছে কি না দেখুন।",
      result: `ছোট শক্ত গোল, ব্যাস প্রায় ${cm(roundDiameter(wind))}, মাঝে ফুটো নেই।`,
      warning: o.windNote,
      mistakes: ["center"],
      diagrams: [ROUND[1], ...(showFrames ? [frame(o.product, o.src.start)] : [])],
      source: o.src.start,
      topic: "round",
      status: o.windNote ? "prototype" : "reference",
    },
    {
      id: "pins",
      title: "আড়াআড়ি দুটি পিন দিন",
      action: ["কয়েলের এক পাশ থেকে অন্য পাশে একটি পিন ঢোকান।", "দ্বিতীয় পিনটি প্রথমটির আড়াআড়ি ঢোকান।"],
      needs: [{ text: "২টি পিন" }],
      cord: "পিন সব পাকের ভেতর দিয়ে যাবে।",
      hold: "কয়েল টেবিলে চেপে রেখে পিন ঢোকান।",
      look: "কয়েল তুললে পাক খুলে যায় কি না দেখুন।",
      result: "কয়েল হাতে তুললেও খোলে না।",
      warning: "পিন সুচের নিচে যাওয়ার আগে খুলে নিতে হবে। সুচ পিনে লাগলে ভেঙে যেতে পারে।",
      mistakes: ["center"],
      diagrams: [scene("pins", { cord: c })],
      source: o.src.start,
      topic: "safety",
      status: "reference",
    },
    {
      id: "lock",
      title: "মাঝখান আড়াআড়ি সেলাই করে আটকান",
      action: ["কয়েলের ওপর দিয়ে একবার আড়াআড়ি জিগজ্যাগ দিন।", "কাজ ঘুরিয়ে একবার লম্বালম্বি দিন।", "সুচ পৌঁছানোর আগে পিন খুলে নিন।"],
      needs: [{ text: "সেলাই সুতা, মেশিন" }],
      needle: "ঠিক মাঝখানের ওপর দিয়ে, এক কিনারা থেকে অন্য কিনারা।",
      direction: "প্রথমে এক দিকে, তারপর তার আড়াআড়ি।",
      hold: "হাতের চাকা ঘুরিয়ে ধীরে করুন। আঙুল সুচ থেকে ৩ সেমি দূরে।",
      count: "২ বার: একবার আড়াআড়ি, একবার লম্বালম্বি",
      look: "মাঝের তেরছা মাথাটি সেলাইয়ে ধরা পড়েছে কি না।",
      result: "মাঝখান নড়ে না।",
      warning: "সুচ মাঝের প্রথম ২ পাকে ঠিক ধরবে কি না, তা আপনার ফুটের মাপের ওপর নির্ভর করে। আগে নমুনায় দেখুন।",
      mistakes: ["center"],
      diagrams: [scene("crossLock", { cord: c })],
      source: o.src.first,
      topic: "round",
      status: "prototype",
    },
    {
      id: "groove",
      title: "খাঁজে জিগজ্যাগ শুরু করুন",
      action: ["দুই কর্ডের মাঝের খাঁজ ফুটের ঠিক মাঝে রাখুন।", "সেলাই করা অংশ বাঁয়ে, নতুন কর্ড ডানে।", "ধীরে জিগজ্যাগ শুরু করুন।"],
      needs: [{ cord: c, text: `${N[c]} কর্ড` }],
      cord: "খাঁজ ফুটের মাঝে। নতুন কর্ড ডান দিক থেকে ঢোকে।",
      needle: "একবার বাঁ কর্ডে, একবার ডান কর্ডে।",
      direction: "মেশিন কাজটিকে আপনার থেকে দূরে টেনে নেয়। আপনি ঠেলবেন না।",
      hold: "প্রতি ২ সেলাই পরপর সুচ নিচে রেখে ফুট তুলে একটু ঘোরান।",
      look: "প্রতিটি ঘর দুই কর্ডই ধরছে কি না।",
      result: `হাতে পেঁচানো ${bn(wind)} পাক জোড়া লেগেছে। টানলে কর্ড আলাদা হয় না।`,
      mistakes: ["miss", "gap", "skip"],
      diagrams: [sym("cords"), sym("curve"), ...(showFrames ? [frame(o.product, o.src.first)] : [])],
      source: o.src.first,
      topic: "position",
      status: "reference",
    },
    ...growSteps({
      base: o.base,
      startAt: wind + 1,
      size: o.size ?? 6,
      source: o.src.grow,
      colourSource: o.src.colour,
      laterSource: o.src.later,
      frame: showFrames ? frame(o.product, o.src.grow) : undefined,
      colourFrame: showFrames && o.src.colour ? frame(o.product, o.src.colour) : undefined,
      stops: o.stops,
      fullFirst: o.fullFirst !== false,
      noteFor: o.noteFor,
    }),
    {
      id: "round-check",
      title: "তিন দিকে মেপে গোল ও সমতল মিলান",
      action: ["ফিতা বা স্কেল মাঝখান দিয়ে তিন দিকে ধরে ব্যাস মাপুন।", `তিনটি মাপই ${cm(roundDiameter(o.base.turns))}-এর কাছে হবে।`, "টেবিলে রেখে কিনারায় আঙুলে চাপ দিন।"],
      needs: [{ text: "স্কেল বা ফিতা" }],
      dims: [`ব্যাস ${cm(roundDiameter(o.base.turns))}`, "তিন মাপের পার্থক্য ০.৫ সেমির কম"],
      look: "কোনো দিক চাপা কি না, কিনারা ওঠে কি না।",
      result: "তিন দিকে প্রায় সমান, টেবিলে টলে না।",
      mistakes: ["notround", "bowl", "wave"],
      diagrams: [sym("dia"), sym("flat")],
      source: o.src.grow,
      topic: "round",
      status: "reference",
    },
  ];
  return wrap(o, list);
}

export function ovalBase(o: BaseOpts): Step[] {
  const b = o.base;
  const c = b.segs[0].cord;
  const L = cm(b.straight);
  const list: Raw[] = [
    {
      id: "mark",
      title: `কর্ডে ${L} মেপে দাগ দিন`,
      action: [`${N[c]} কর্ডের মাথা থেকে ${L} মাপুন।`, "সেখানে কলমে হালকা দাগ দিন।"],
      needs: [{ cord: c, text: `${N[c]} কর্ড` }, { text: "স্কেল, কলম" }],
      dims: [`প্রথম সোজা অংশ ${L}`, `হিসাব: তলার লম্বা − তলার চওড়া`],
      cord: "কর্ড টেবিলে সোজা, টান ছাড়া।",
      look: "মাপার সময় কর্ড টেনে লম্বা করবেন না।",
      result: `মাথা থেকে দাগ পর্যন্ত ঠিক ${L}।`,
      mistakes: ["ends"],
      diagrams: [scene("markStraight", { cm: b.straight, cord: c })],
      source: o.src.start,
      topic: "oval",
      status: "reference",
    },
    {
      id: "fold",
      title: "দাগে কর্ড ঘুরিয়ে পাশে লাগান",
      action: ["দাগে এসে কর্ড গোল করে ঘোরান, ভাঁজ করবেন না।", "ফিরতি কর্ড প্রথম অংশের গায়ে লাগান।"],
      needs: [{ cord: c, text: `${N[c]} কর্ড` }],
      dims: ["চওড়া ০.৮ সেমি (দুই কর্ড)"],
      cord: "দুটি কর্ড পাশাপাশি, গায়ে গায়ে।",
      direction: "প্রথম সারি আপনার থেকে দূরে, দ্বিতীয় সারি আপনার দিকে ফেরে।",
      hold: "ঘোরানো মাথাটি আঙুলে চেপে ধরুন।",
      look: "মাথায় কোনাকুনি ভাঁজ পড়েনি।",
      result: `দুটি কর্ড পাশাপাশি, লম্বা প্রায় ${L}, চওড়া ০.৮ সেমি।`,
      mistakes: ["ends", "gap"],
      diagrams: [OVAL[1], frame(o.product, o.src.start)],
      source: o.src.start,
      topic: "oval",
      status: "reference",
    },
    {
      id: "pins",
      title: "দুটি পিন দিয়ে ধরে রাখুন",
      action: ["দুই কর্ডের ভেতর দিয়ে আড়াআড়ি দুটি পিন দিন, দুই মাথার কাছে।"],
      needs: [{ text: "২টি পিন" }],
      cord: "দুই কর্ড যেন একটির ওপর আরেকটি না ওঠে।",
      look: "তুললে কর্ড সরে যায় কি না।",
      result: "দুই কর্ড এক জোড়া হয়ে থাকে।",
      warning: "সুচ পৌঁছানোর আগে পিন খুলে নিন।",
      mistakes: ["gap"],
      diagrams: [scene("ovalPins", { cord: c })],
      source: o.src.start,
      topic: "safety",
      status: "reference",
    },
    {
      id: "groove",
      title: "সোজা খাঁজে প্রথম জিগজ্যাগ দিন",
      action: ["এক মাথা থেকে শুরু করুন।", "১ সেমি সামনে, ১ সেমি পেছনে সেলাই দিয়ে আটকান।", "তারপর খাঁজ ধরে সোজা চালান।"],
      dims: [`সোজা সেলাই ${L}`],
      cord: "খাঁজ ফুটের ঠিক মাঝে। সেলাই করা অংশ বাঁয়ে, নতুন কর্ড ডানে।",
      needle: "একবার বাঁ কর্ডে, একবার ডান কর্ডে।",
      direction: "মেশিন কাজটিকে আপনার থেকে দূরে টেনে নেয়। আপনি ঠেলবেন না।",
      hold: "সোজা অংশে শুধু ধরে রাখুন।",
      look: "সুচ খাঁজের মাঝখান ধরে চলছে কি না।",
      result: "দুই কর্ড জোড়া লেগেছে। টানলে আলাদা হয় না।",
      mistakes: ["miss", "gap", "skip"],
      diagrams: [sym("cords"), sym("straight"), frame(o.product, o.src.first)],
      source: o.src.first,
      topic: "position",
      status: "reference",
    },
    {
      id: "turn",
      title: "মাথার বাঁকে সুচ নিচে রেখে ঘোরান",
      action: ["মাথায় এলে ২ থেকে ৩ সেলাই পর থামুন।", "সুচ ডান কর্ডে নামিয়ে রাখুন, ফুট তুলুন।", "কাজ একটু ঘোরান, ফুট নামান, আবার ২ থেকে ৩ সেলাই দিন।"],
      cord: "নতুন কর্ড গোল মাথার গায়ে লেগে ঘুরবে।",
      needle: "থামার সময় সুচ সব সময় ডানের (বাইরের) কর্ডে নামানো।",
      direction: "কর্ড ঘড়ির কাঁটার দিকে যায়, কাজ উল্টো দিকে ঘোরে।",
      hold: "বাঁ হাতে কাজ ধরে ঘড়ির কাঁটার উল্টো দিকে ঘোরান।",
      look: "বাঁক গোল, কোনা নেই।",
      result: "প্রথম মাথা গোল হয়ে জোড়া লেগেছে।",
      mistakes: ["ends", "gap", "miss"],
      diagrams: [sym("curve"), OVAL[2]],
      source: o.src.first,
      topic: "curves",
      status: "reference",
    },
    {
      id: "marks",
      title: "ক ও খ দাগ দিন",
      action: ["যেখানে সোজা অংশ শেষ আর বাঁক শুরু, সেখানে কলমে দাগ দিন।", "এক মাথায় ক, অন্য মাথায় খ। প্রতি পাকে বাঁক এই দাগেই শুরু হবে।"],
      needs: [{ text: "কলম, স্কেল" }],
      dims: [`ক থেকে খ: ${L}`, `শেষে ক থেকে বাঁ মাথা আর খ থেকে ডান মাথা: ${cm(ROW * b.turns)} করে`],
      look: "দাগ দুটি সোজা অংশের ঠিক দুই মাথায়।",
      result: "দুটি পরিষ্কার দাগ, যা পরের প্রতি পাকে কাজে লাগবে।",
      mistakes: ["ends"],
      diagrams: [sym("ovalends")],
      source: o.src.grow,
      topic: "oval",
      status: "reference",
    },
    ...growSteps({ base: b, startAt: 2, size: o.size ?? 3, source: o.src.grow, frame: frame(o.product, o.src.grow), stops: o.stops, fullFirst: true, noteFor: o.noteFor }),
    {
      id: "oval-check",
      title: "তলার লম্বা, চওড়া ও দুই মাথা মিলান",
      action: [`লম্বা ও চওড়া মাপুন: ${sizeText(b, b.turns)}।`, `ক থেকে বাঁ মাথা আর খ থেকে ডান মাথা মাপুন, দুটিই ${cm(ROW * b.turns)}।`, "টেবিলে রেখে চার দিকে আঙুলে চাপ দিন।"],
      needs: [{ text: "স্কেল বা ফিতা" }],
      dims: [sizeText(b, b.turns), `প্রতি মাথার বাঁক ${cm(ROW * b.turns)}`],
      look: "এক মাথা সরু কি না, কোনো দিক ওঠে কি না।",
      result: "মাপ মিলেছে, তলা টেবিলে সমান বসে।",
      mistakes: ["ends", "bowl", "wave"],
      diagrams: [sym("ovalends"), sym("flat")],
      source: o.src.grow,
      topic: "oval",
      status: "reference",
    },
  ];
  return wrap(o, list);
}

/* ------------------------------------------------------------------ walls */
export interface WallOpts extends Part {
  wall: WallSpec;
  shape: "round" | "oval";
  /** Holding angle as the handbook words it. */
  angle: number;
  angleText: string;
  src: { rise: number; colour?: number; grow?: number; rim: number };
  frames?: boolean;
  fullFirst?: boolean;
  stops?: Record<number, string>;
  growAngle?: (from: number, to: number) => string;
  joinStep?: Raw;
  rim?: "full" | "short";
  /** Rows per step come in whole groups of this many. 5 unless given. */
  chunk?: number;
}
function wallChunks(seg: Seg, start: number, c = 5) {
  const out: [number, number][] = [];
  let f = Math.max(seg.from, start);
  while (f <= seg.to) {
    let t = Math.floor((f + 2 * c - 1) / c) * c;
    if (t >= seg.to || seg.to - t < 3) t = seg.to;
    out.push([f, t]);
    f = t + 1;
  }
  return out;
}

export function wallSteps(o: WallOpts): Step[] {
  const w = o.wall;
  const first = w.segs[0].cord;
  const showFrames = o.frames !== false;
  const around = (n: number) => cm(aroundAt(w, n));
  const list: Raw[] = [
    {
      id: "back",
      title: "কর্ড না কেটে পেছনের মাঝখানে দাগ দিন",
      action: ["তলার শেষ পাক শেষ হলে সেলাই চালিয়ে পেছনের মাঝখান পর্যন্ত আনুন।", "সেখানে সুতা দিয়ে একটি দাগ দিন।", "কর্ড কাটবেন না। একই কর্ডে দেয়াল উঠবে।"],
      needs: [{ text: "অন্য রঙের একটু সেলাই সুতা" }],
      cord: "কর্ড তলার সাথে লেগেই আছে।",
      look: "দাগটি এক পাশের ঠিক মাঝখানে। এই পাশটিই পণ্যের পেছন।",
      result: "পেছনের মাঝখান চেনা যায়। সব রঙ বদল ও শেষ মাথা এখানেই হবে।",
      mistakes: ["count"],
      diagrams: [scene("backMark", { shape: o.shape, cord: first })],
      source: o.src.rise,
      topic: "walls",
      status: "reference",
    },
    {
      id: "tilt",
      title: `তলা বাঁ হাতে তুলে ${o.angleText} ধরুন`,
      action: ["সুচ নিচে রেখে থামুন।", "বাঁ হাতে তলার বাঁ কিনারা তুলে মেশিনের বাঁ পাশে ধরুন।", `ধীরে ধীরে ${o.angleText} পর্যন্ত আনবেন, একবারে নয়।`],
      dims: [`কোণ ${o.angleText}`],
      cord: "নতুন কর্ড ডান দিক থেকেই আসবে।",
      needle: "সুচ নামানো থাকবে, যেন কাজ না সরে।",
      hold: "বাঁ হাতে তলা, ডান হাতে কর্ড।",
      look: "তলা যেন মেশিনের গায়ে চেপে না যায়।",
      result: "তলা কাত হয়ে আছে, সুচ খাঁজেই আছে।",
      warning: "কোণ চোখের আন্দাজ। আসল নিয়ন্ত্রণ ফিতার মাপ।",
      mistakes: ["fold"],
      diagrams: [scene("tilt", { angle: o.angle }), RISE[1]],
      source: o.src.rise,
      topic: "walls",
      status: "prototype",
    },
    {
      id: "climb",
      title: "প্রথম ১০ সেমিতে কর্ড ধীরে ওপরে তুলুন",
      action: ["নতুন কর্ড এবার কিনারার পাশে নয়, কিনারার ওপরে বসবে।", "১০ সেমি জুড়ে একটু একটু করে ওপরে তুলুন।"],
      dims: ["ওঠার জায়গা প্রায় ১০ সেমি"],
      cord: "তলার শেষ কর্ডের পাশ থেকে ধীরে ওপরে।",
      needle: "তলার শেষ কর্ড আর নতুন কর্ডের মাঝের খাঁজে।",
      direction: "সেলাই একই দিকে চলে।",
      hold: "কাত একটু একটু করে বাড়ান।",
      look: "ভাঁজ পড়ছে কি না।",
      result: "কর্ড মসৃণভাবে ওপরে উঠেছে, হঠাৎ ধাপ নেই।",
      warning: "একবারে খাড়া করলে ভাঁজ পড়ে।",
      mistakes: ["fold", "miss"],
      diagrams: [sym("climb"), ...(showFrames ? [frame(o.product, o.src.rise)] : [])],
      source: o.src.rise,
      topic: "walls",
      status: "reference",
    },
    {
      id: "row2",
      title: "একই কোণে এক পাক পুরো করুন (সারি ২)",
      action: ["একই কোণ ধরে পুরো এক পাক সেলাই করুন।", "পেছনের দাগে এসে থামুন। এটি ২ নম্বর সারি।"],
      needs: [{ cord: first, text: `${N[first]} কর্ড` }],
      dims: [`সারি ২ শেষে চারপাশ ${around(2)}`],
      cord: "ঠিক আগের কর্ডের ওপরে।",
      needle: "দুই কর্ডের মাঝের খাঁজে।",
      direction: "একই দিকে। কাজটি চাকার মতো ঘোরে।",
      hold: `বাঁ হাতে ${o.angleText}, পুরো পাকে একই রকম।`,
      count: "১ পাক। তলার শেষ পাক ১ নম্বর সারি, তাই এটি ২ নম্বর।",
      look: "বাঁক সব জায়গায় একই রকম কি না।",
      result: "তলার চারপাশে একটি নিচু কিনারা দাঁড়িয়েছে।",
      mistakes: ["fold", "count", "miss"],
      diagrams: [sym("seat"), RISE[2]],
      source: o.src.rise,
      topic: "walls",
      status: "reference",
    },
    {
      id: "sit",
      title: "টেবিলে বসিয়ে দেখুন টলে কি না",
      action: ["কাজটি টেবিলে বসান।", "না টললে এগিয়ে যান। টললে ২ নম্বর সারি খুলে আবার করুন।"],
      look: "তলার সব দিক টেবিলে লেগে আছে কি না।",
      result: "তলা সমান, কিনারা চারদিকে সমান উঁচু।",
      warning: "এই এক সারি ঠিক হলে বাকি দেয়াল সহজ। তাড়াহুড়া করবেন না।",
      mistakes: ["fold", "bowl"],
      diagrams: [{ k: "wall", wall: w, from: 1, to: 2 }],
      source: o.src.rise,
      topic: "walls",
      status: "reference",
    },
  ];

  let joined = false;
  w.segs.forEach((seg, i) => {
    if (i > 0)
      list.push(
        ...colourSteps({
          id: `colour-${i}`,
          from: w.segs[i - 1].cord,
          to: seg.cord,
          where: `${bn(seg.from - 1)} নম্বর সারি (উচ্চতা ${cm(heightAt(w, seg.from - 1))})`,
          full: i === 1 && o.fullFirst !== false,
          source: o.src.colour ?? o.src.grow,
          frame: i === 1 && showFrames && o.src.colour ? frame(o.product, o.src.colour) : undefined,
          back: true,
        }),
      );
    for (const [from, to] of wallChunks(seg, 3, o.chunk)) {
      const last = to === w.rows;
      const stop = o.stops && Object.entries(o.stops).find(([n]) => Number(n) >= from && Number(n) <= to)?.[1];
      const hold = o.growAngle?.(from, to) ?? o.angleText;
      list.push({
        id: `rows-${to}`,
        title: `${N[seg.cord]} কর্ডে ${rangeText(from, to, "সারি")} তুলুন`,
        action: [
          `${N[seg.cord]} কর্ডে ${bn(to - from + 1)} সারি দিন, ${bn(to)} নম্বর সারি পর্যন্ত।`,
          `বাঁ হাতে তলা ${hold} ধরে রাখুন।`,
          `শেষে মাপুন: উচ্চতা ${cm(heightAt(w, to))}, চারপাশ ${around(to)}।`,
        ],
        needs: [{ cord: seg.cord, text: `${N[seg.cord]} কর্ড, এই ধাপে ${mean} ${metres(wallCm(w, from, to) / 100)}` }, { text: "ফিতা" }],
        dims: [`উচ্চতা ${cm(heightAt(w, to))}`, `চারপাশ (বাইরে) ${around(to)}`],
        cord: w.curve ? "নতুন সারি আগের সারির ওপরে। এই ধাপের কোণ ঠিক রাখলে কর্ড নিজেই একটু বাইরে বা ভেতরে বসবে।" : "প্রতিটি নতুন সারি ঠিক আগের সারির ওপরে, ভেতরে বা বাইরে নয়।",
        needle: "দুই সারির মাঝের খাঁজে।",
        direction: "একই দিকে। নিচের অংশ আপনার থেকে দূরে যায়, ওপরের অংশ আপনার দিকে আসে।",
        hold: `বাঁ হাতে তলা ${hold}, ডান হাতে কর্ড ঢিলা ছাড়ুন। দেয়াল টেবিলে শোয়ানো।`,
        count: `${bn(to - from + 1)} সারি (${bn(from)}–${bn(to)}), মোট ${bn(w.rows)} সারির মধ্যে`,
        look: "ফিতা ঘুরিয়ে চারপাশ মাপুন, উচ্চতা চার জায়গায় মাপুন।",
        result: last ? `দেয়াল শেষ: উচ্চতা ${cm(heightAt(w, to))}, উপরের চারপাশ প্রায় ${around(to)}।` : `উচ্চতা ${cm(heightAt(w, to))}, চারপাশ ${around(to)}, দেয়াল সব দিকে সমান।`,
        warning: stop,
        mistakes: ["leanout", "leanin", "oneside", "gap", "count"],
        diagrams: [{ k: "wall", wall: w, from, to }, from <= 12 ? sym("seat") : sym("tape"), ...(last && showFrames && o.src.grow ? [frame(o.product, o.src.grow)] : [])],
        source: o.src.grow ?? o.src.rim,
        topic: "walls",
        status: stop ? "prototype" : "reference",
      });
      if (!joined && o.joinStep) {
        list.push(o.joinStep);
        joined = true;
      }
    }
  });
  list.push(...rimSteps(w.segs[w.segs.length - 1].cord, o.src.rim, o.rim ?? "full", "মুখের", "নিচের সারির"));
  return wrap(o, list);
}

/** Closing the last cord end, on a rim or on the edge of a flat piece. */
export function rimSteps(cord: Cord, source: number, mode: "full" | "short", edge: string, below: string, extra?: Diagram): Raw[] {
  const common = { source, topic: "edges" as const, status: "reference" as const };
  if (mode === "short")
    return [
      {
        ...common,
        id: "rim",
        title: `${edge} কিনারা শেষ করুন`,
        action: ["শেষ ৩ সেমি তেরছা কাটুন।", `মাথা ${below} গায়ে মিশিয়ে দিন।`, "শেষ ৪ সেমি সামনে, পেছনে, আবার সামনে সেলাই করুন।"],
        needs: [{ cord, text: `${N[cord]} কর্ড` }, { text: "কাঁচি" }],
        dims: ["তেরছা কাটা ৩ সেমি", "সেলাই ৪ সেমি, তিনবার"],
        cord: "তেরছা মাথা আগের সারির গায়ে।",
        hold: "হাতের চাকা ঘুরিয়ে ধীরে।",
        look: "ফাঁক বা ধাপ আছে কি না।",
        result: "কিনারায় ধাপ নেই।",
        mistakes: ["rimstep"],
        diagrams: [sym("end"), ...(extra ? [extra] : [])],
      },
    ];
  return [
    {
      ...common,
      id: "rim-cut",
      title: "শেষ মাথা ৩ সেমি তেরছা কাটুন",
      action: ["যেখানে শেষ করবেন সেখানে থামুন, সুচ নিচে রাখুন।", "কর্ডের শেষ ৩ সেমি মেপে তেরছা করে কাটুন।"],
      needs: [{ cord, text: `${N[cord]} কর্ড` }, { text: "স্কেল, ধারালো কাঁচি" }],
      dims: ["তেরছা কাটা ৩ সেমি"],
      cord: `মাথা ${below} ওপর।`,
      look: "কাটা যেন লম্বা ও ঢালু হয়, খাড়া নয়।",
      result: "মাথা ধীরে সরু হয়ে গেছে।",
      mistakes: ["rimstep"],
      diagrams: [END[0], ...(extra ? [extra] : [])],
    },
    {
      ...common,
      id: "rim-blend",
      title: `মাথা ${below} গায়ে মিশিয়ে দিন`,
      action: [`তেরছা মাথাটি ${below} গায়ে শুইয়ে দিন।`, "আঙুলে চেপে ধরুন, যেন ফাঁক বা ধাপ না থাকে।"],
      cord: `${below} ওপর মিশে যাবে।`,
      hold: "আঙুল সুচ থেকে ৩ সেমি দূরে রাখুন।",
      look: "সিঁড়ির মতো ধাপ আছে কি না।",
      result: `${edge} কিনারা একটানা ঢালু।`,
      mistakes: ["rimstep"],
      diagrams: [END[1]],
    },
    {
      ...common,
      id: "rim-sew",
      title: "শেষ ৪ সেমি তিনবার সেলাই করুন",
      action: ["শেষ ৪ সেমি সামনে, পেছনে, আবার সামনে সেলাই করুন।", "হাতের চাকা ঘুরিয়ে ধীরে করুন।", "সুতার মাথা ভেতরের দিকে নিয়ে ১ সেমি রেখে কাটুন।"],
      dims: ["৪ সেমি, তিনবার", "সুতার মাথা ১ সেমি"],
      needle: "শেষ কর্ড আর আগের সারির মাঝের খাঁজে।",
      direction: "সামনে, পেছনে, আবার সামনে।",
      hold: "ডান হাতে চাকা, বাঁ হাতে কাজ।",
      look: "মাথাটি পুরো সেলাইয়ে ধরা পড়েছে কি না।",
      result: "মাথা টানলে ওঠে না।",
      mistakes: ["rimstep", "miss"],
      diagrams: [END[2]],
    },
    {
      ...common,
      id: "rim-check",
      title: `${edge} কিনারা মিলিয়ে দেখুন`,
      action: edge === "মুখের" ? ["চার জায়গায় উচ্চতা মাপুন।", "পার্থক্য ০.৫ সেমির কম হবে।"] : ["কিনারার ওপর আঙুল ঘুরিয়ে আনুন।", "ধাপ না থাকলে ঠিক আছে।"],
      needs: [{ text: "স্কেল" }],
      dims: edge === "মুখের" ? ["চার মাপের পার্থক্য ০.৫ সেমির কম"] : undefined,
      look: "কোথাও নিচু বা উঁচু কি না।",
      result: "কিনারা চারপাশে সমান।",
      mistakes: ["oneside", "rimstep"],
      diagrams: edge === "মুখের" ? [scene("fourHeights")] : [sym("dia")],
    },
  ];
}
export const asPart = wrap;

/* ------------------------------------------------------------------ handles */
export function handleSteps(o: Part & { u: UShape; source: number; frameIdx: boolean }): Step[] {
  const { u } = o;
  const rows = u.lens.length;
  const width = cm(rows * ROW);
  const nm = N[u.cord];
  const rest = u.lens.slice(2);
  return wrap(o, [
    {
      id: "paper",
      title: "কাগজে উল্টো U আঁকুন",
      action: [`মাঝখান থেকে মাঝখান ${cm(u.span)} চওড়া দাগ দিন।`, `উচ্চতা ${cm(u.height)} নিন।`, "ওপরের মাথা গোল করে উল্টো U আঁকুন। এটি আপনার ছাঁচ।"],
      needs: [{ text: "বড় কাগজ, কলম, স্কেল" }],
      dims: [`মাঝখান থেকে মাঝখান ${cm(u.span)}`, `উচ্চতা ${cm(u.height)}`, `হ্যান্ডেল চওড়া ${width}`],
      look: "দুই পা সমান লম্বা ও সমান্তরাল কি না।",
      result: "একটি পরিষ্কার ছাঁচ। দুই হ্যান্ডেল একই ছাঁচে হবে।",
      mistakes: ["handles"],
      diagrams: [{ k: "u", u, upTo: 0 }],
      source: o.source,
      topic: "handles",
      status: "reference",
    },
    {
      id: "row1",
      title: `প্রথম সারি ছাঁচে বসান: ${cm(u.lens[0])}`,
      action: [`${nm} কর্ড থেকে সবচেয়ে ভেতরের সারি শুরু করুন।`, `এক পায়ের মাথা থেকে অন্য পায়ের মাথা পর্যন্ত ${cm(u.lens[0])}।`, "কর্ড কাটবেন না, মাথায় ঘুরিয়ে ফিরবেন।"],
      needs: [{ cord: u.cord, text: `${nm} কর্ড, এক হ্যান্ডেলে ${mean} ${metres(u.lens.reduce((a, b) => a + b, 0) / 100)}` }, { text: "ছাঁচ, পিন" }],
      dims: [`সারি ১: ${cm(u.lens[0])}`],
      cord: "ছাঁচের ভেতরের দাগ বরাবর।",
      direction: "এক পায়ের মাথা থেকে অন্য পায়ের মাথা।",
      hold: "বাঁকে কর্ড গোল করে শুইয়ে দিন, টানবেন না।",
      look: "দুই পায়ের মাথা এক লাইনে কি না।",
      result: "ছাঁচের ওপর একটি কর্ডের উল্টো U।",
      mistakes: ["handles"],
      diagrams: [{ k: "u", u, upTo: 1 }],
      source: o.source,
      topic: "handles",
      status: "reference",
    },
    {
      id: "row2",
      title: `কর্ড ঘুরিয়ে দ্বিতীয় সারি জোড়া দিন: ${cm(u.lens[1])}`,
      action: ["পায়ের মাথায় কর্ড ঘুরিয়ে প্রথম সারির বাইরের গায়ে লাগান।", "দুই সারির খাঁজে জিগজ্যাগ দিয়ে অন্য পায়ের মাথা পর্যন্ত যান।"],
      dims: [`সারি ২: ${cm(u.lens[1])}`],
      cord: "নতুন কর্ড আগের সারির বাইরের গায়ে, ফুটের ডান পাশে।",
      needle: "দুই সারির মাঝের খাঁজে।",
      direction: "যেদিক থেকে এসেছেন তার উল্টো দিকে ফেরা।",
      hold: "ওপরের বাঁকে সুচ নিচে রেখে একটু একটু করে ঘোরান।",
      count: `২ সারি, মোট ${bn(rows)} সারির মধ্যে`,
      look: "ছাঁচের সাথে আকার মিলছে কি না।",
      result: "দুই সারির হ্যান্ডেল, চওড়া ০.৮ সেমি।",
      mistakes: ["twist", "miss"],
      diagrams: [{ k: "u", u, upTo: 2 }, sym("handle")],
      source: o.source,
      topic: "handles",
      status: "reference",
    },
    {
      id: "flip",
      title: "সারি শেষে কাজ উল্টে দিন",
      action: ["সারি শেষে সুচ ও ফুট তুলুন।", "কাজটি উল্টে দিন, নিচের পিঠ ওপরে আসবে।", "এতে নতুন কর্ড আবার ডান পাশে পড়ে।"],
      cord: "নতুন কর্ড আবার ফুটের ডান পাশে।",
      hold: "দুই হাতে ধরে বইয়ের পাতার মতো উল্টান।",
      count: "প্রতি সারি শেষে একবার",
      look: "নতুন কর্ড বাঁ পাশে পড়ে গেলে উল্টানো হয়নি।",
      result: "সেলাই করা অংশ বাঁয়ে, নতুন কর্ড ডানে।",
      warning: "এই ধাপ বাদ দিলে নতুন কর্ড বাঁ পাশে পড়ে যায় এবং সেলাই করা যায় না।",
      mistakes: ["twist"],
      diagrams: [scene("flipWork", { cord: u.cord }), sym("handle")],
      source: o.source,
      topic: "handles",
      status: "reference",
    },
    {
      id: "rest",
      title: `সারি ৩ থেকে ${bn(rows)} যোগ করুন`,
      action: ["প্রতি সারি আগেরটির বাইরের গায়ে লাগান।", "প্রতি সারি শেষে কর্ড ঘোরান, কাজ উল্টান।", `মোট ${bn(rows)} সারি হলে থামুন।`],
      needs: [{ cord: u.cord, text: `${nm} কর্ড` }],
      dims: rest.map((l, i) => `সারি ${bn(i + 3)}: ${cm(l)}`),
      cord: "সবচেয়ে বাইরের সারির গায়ে।",
      needle: "শেষ দুই সারির মাঝের খাঁজে।",
      direction: "একবার যাওয়া, একবার ফেরা।",
      hold: "সব সারিতে টান সমান রাখুন।",
      count: `${bn(rows - 2)} সারি`,
      look: "প্রতি সারি শেষে ছাঁচে রেখে মিলান।",
      result: `চওড়া ${width}, ছাঁচের সাথে মেলে।`,
      mistakes: ["twist", "handles", "gap"],
      diagrams: [{ k: "u", u, upTo: rows }, ...(o.frameIdx ? [frame(o.product, o.source)] : [])],
      source: o.source,
      topic: "handles",
      status: "reference",
    },
    {
      id: "second",
      title: "দ্বিতীয় হ্যান্ডেল বানিয়ে মিলান",
      action: ["একই ছাঁচে একই মাপে দ্বিতীয়টি বানান।", "দুটি একটির ওপর একটি রেখে দেখুন।"],
      needs: [{ cord: u.cord, text: `${nm} কর্ড` }],
      dims: [`সারি: ${u.lens.map((l) => bnr(l)).join(", ")} সেমি`],
      look: "দুই পা, ওপরের বাঁক ও চওড়া মেলে কি না।",
      result: "দুটি হ্যান্ডেল একটির ওপর আরেকটি রাখলে মিলে যায়।",
      mistakes: ["handles"],
      diagrams: [scene("compare", { cord: u.cord, w: u.span, h: u.height })],
      source: o.source,
      topic: "handles",
      status: "reference",
    },
  ]);
}

export function attachHandleSteps(o: { product: ProductId; what: string; place: string; markText: string; span: number; depth: number; width: number; cord: Cord; source: number; testText: string }): Step[] {
  const p: Part = { product: o.product, part: "attach", what: "হ্যান্ডেল ও বডির জোড়া" };
  const v = { span: o.span, depth: o.depth, cord: o.cord };
  const base = { stage: "assembly" as const, source: o.source, topic: "handles" as const };
  const list: Raw[] = [
    {
      ...base,
      id: "mark",
      title: "হ্যান্ডেল বসার জায়গায় দাগ দিন",
      action: [o.markText, `দুই পায়ের মাঝখান থেকে মাঝখান ${cm(o.span)}।`, `মুখের কিনারা থেকে ${cm(o.depth)} নিচে আরেকটি দাগ দিন।`],
      needs: [{ text: "ফিতা, কলম বা রঙিন সুতা" }],
      dims: [`দুই পায়ের দূরত্ব ${cm(o.span)}`, `মুখ থেকে নিচে ${cm(o.depth)}`],
      look: "দুই পাশের দাগ মাঝখান থেকে সমান দূরে কি না।",
      result: `${o.place} চারটি পায়ের জন্য চারটি পরিষ্কার জায়গা।`,
      mistakes: ["handles"],
      diagrams: [scene("attachMark", v)],
      status: "reference",
    },
    {
      ...base,
      id: "pin",
      title: "পিন দিয়ে আটকে তুলে দেখুন",
      action: ["হ্যান্ডেলের পা দেয়ালের বাইরে বসান।", `কাটা মাথা নিচে, ${cm(o.depth)} দাগ পর্যন্ত।`, "পিন দিয়ে আটকে তুলুন, সোজা ঝোলে কি না দেখুন।"],
      needs: [{ text: "পিন" }],
      cord: "পা দেয়ালের বাইরে, কর্ডের মাথা নিচে।",
      look: "পণ্য এক দিকে হেলে যায় কি না।",
      result: "তুললে সোজা থাকে, দুই হ্যান্ডেল সমান উঁচু।",
      warning: "পিন সুচের নিচে যাওয়ার আগে খুলে নিন।",
      mistakes: ["handles"],
      diagrams: [scene("attachMark", { ...v, legs: 1 })],
      status: "reference",
    },
    {
      ...base,
      id: "lay",
      title: "দেয়াল টেবিলে শুইয়ে ফুটের নিচে আনুন",
      action: ["মুখ মেশিনের দিকে রেখে দেয়াল টেবিলে শুইয়ে দিন।", "ভেতরে হাত ঢুকিয়ে দেখুন, বিপরীত দেয়াল নিচে পড়েনি।", "হাতের চাকা এক পাক ঘুরিয়ে দেখুন সুচ ঠিকমতো নামে কি না।"],
      dims: ["দুই স্তর কর্ড, উচ্চতা প্রায় ০.৮ সেমি"],
      hold: "ভেতরের হাতে বিপরীত দেয়াল সরিয়ে রাখুন।",
      look: "ফুট দুই স্তরের ওপর নামে কি না।",
      result: "ফুটের নিচে শুধু এক দেয়াল আর হ্যান্ডেলের পা।",
      warning: "না ঢুকলে জোর করবেন না। এই জোড়া আপনার মেশিনে হবে কি না, পরীক্ষা ছাড়া বলা যায় না।",
      mistakes: ["foot"],
      diagrams: [scene("layFlat"), scene("footGap", { two: 1 })],
      status: "prototype",
    },
    {
      ...base,
      id: "box",
      title: "চারকোনা ঘর সেলাই করুন",
      action: [`${cm(o.width)} চওড়া চারকোনা ঘর সেলাই করুন।`, "প্রতি কোণায় সুচ নিচে রেখে ফুট তুলে ঘোরান।"],
      dims: [`ঘরের চওড়া ${cm(o.width)}`],
      needle: "হ্যান্ডেল ও দেয়াল, দুই স্তরের ভেতর দিয়ে।",
      direction: "এক কোণা থেকে শুরু করে চার পাশ ঘুরে আবার সেই কোণায়।",
      hold: "হাতের চাকা ঘুরিয়ে ধীরে সেলাই করুন।",
      look: "উল্টো পিঠে সেলাই এসেছে কি না।",
      result: "পা চার দিক থেকে আটকানো।",
      mistakes: ["weak", "foot"],
      diagrams: [scene("attachSew", { ...v, upto: 1 }), sym("box")],
      status: "reference",
    },
    {
      ...base,
      id: "cross",
      title: "ঘরের ভেতরে ক্রস দিন",
      action: ["এক কোণা থেকে কোনাকুনি উল্টো কোণা পর্যন্ত সেলাই করুন।", "তারপর অন্য দুই কোণা জোড়া দিন।"],
      needle: "চারকোনা ঘরের ভেতরে কোনাকুনি।",
      direction: "দুটি কোনাকুনি সেলাই, X-এর মতো।",
      look: "দুই দাগ মাঝখানে মিলেছে কি না।",
      result: "ঘরের ভেতরে একটি পরিষ্কার X।",
      mistakes: ["weak"],
      diagrams: [scene("attachSew", { ...v, upto: 2 }), sym("box")],
      status: "reference",
    },
    {
      ...base,
      id: "dense",
      title: "নিচের কাটা মাথা ঘন জিগজ্যাগে ঢাকুন",
      action: ["পায়ের একদম নিচে আসুন।", "কর্ডের খোলা মাথার ওপর ঘন জিগজ্যাগ দিন।"],
      cord: "কাটা মাথাগুলো সব সেলাইয়ের নিচে।",
      needle: "মাথা ও দেয়াল, দুটিই ধরবে।",
      direction: "এক পাশ থেকে অন্য পাশ, আড়াআড়ি।",
      look: "কোনো কর্ডের মাথা বেরিয়ে আছে কি না।",
      result: "খোলা মাথা ঢাকা, পা নড়ে না।",
      mistakes: ["weak"],
      diagrams: [scene("attachSew", { ...v, upto: 3 }), sym("box")],
      status: "reference",
    },
    {
      ...base,
      id: "others",
      title: "বাকি তিনটি পা একইভাবে জোড়া দিন",
      action: ["একই হ্যান্ডেলের দ্বিতীয় পা আগে শেষ করুন।", "তারপর অন্য পাশের হ্যান্ডেল বসান।", "প্রতিবার ঘর, ক্রস, ঘন সেলাই, এই তিনটিই দিন।"],
      count: "মোট ৪টি পা",
      look: "প্রতিবার ভেতরে হাত দিয়ে দেখুন, বিপরীত দেয়াল আটকে যায়নি।",
      result: "চার পা শক্ত, দুই হ্যান্ডেল সমান উঁচু।",
      mistakes: ["handles", "weak"],
      diagrams: [frame(o.product, o.source)],
      status: "reference",
    },
    {
      ...base,
      id: "test",
      title: "৩ কেজি ঝুলিয়ে ১০ মিনিট রাখুন",
      action: [o.testText, "১০ মিনিট পর জোড়ার সেলাই দেখুন।"],
      needs: [{ text: "৩ কেজি ওজনের জিনিস, ঘড়ি" }],
      dims: ["৩ কেজি", "১০ মিনিট"],
      look: "পা সরে যায় কি না, সুতা ছিঁড়ে কি না।",
      result: "জোড়া নড়েনি।",
      warning: "এটি পরীক্ষার মান, বহন ক্ষমতার নিশ্চয়তা নয়। নিচে নরম কিছু রাখুন, পা সরিয়ে রাখুন।",
      mistakes: ["weak"],
      diagrams: [scene("hang")],
      status: "prototype",
    },
  ];
  return wrap(p, list).map((s) => ({ ...s, part: undefined }));
}
