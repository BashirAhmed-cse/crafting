"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { bn, JUTE_NAME, metres } from "@/lib/bn";
import { progressOf, useReady, useStudio, type Shape } from "@/lib/store";
import { Stitch } from "./stitch";

export interface CardData {
  id: string; name: string; kind: string; short: string; size: string; difficulty: string; cordM: number; hours: string;
  /** Day it joined the catalogue, and its place in it. */
  added: string; place: number;
  /** The picture is the owner's own photo. Tall ones are framed on the card only. */
  photo?: boolean;
  /** The whole photo is shown, never cut, and these are the cords of the guide. */
  cords?: { name: string; hex: string; buy: boolean }[]; jute?: boolean; palettes?: string[][]; hero: { src: string; w: number; h: number }; tags: string[]; shape: Shape;
}
export function ProductCard({ p, eager, first }: { p: CardData; eager?: boolean; first?: boolean }) {
  const s = useStudio();
  const ready = useReady();
  const g = progressOf(s, p.shape);
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-line bg-paper">
      <Link href={`/products/${p.id}`} className="block" aria-label={`${p.name}, ${p.kind}`}>
        <Image src={p.hero.src} alt="" width={p.hero.w} height={p.hero.h} sizes="(min-width: 1280px) 340px, (min-width: 640px) 45vw, 92vw" loading={eager ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} className={`${p.cords ? "max-h-[28rem] object-contain" : p.photo && p.hero.h > p.hero.w * 1.34 ? "aspect-[4/5] object-cover" : "h-auto"} w-full bg-sand`} />
      </Link>
      {p.cords && (
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line bg-mustard-wash px-5 py-2.5 text-[15px] leading-snug">
          <span>কর্ডের রঙ:</span>
          {p.cords.map((c) => <span key={c.name} className="inline-flex items-center gap-1.5"><span aria-hidden className="h-4 w-4 rounded-full border border-ink/40" style={{ background: c.hex }} />{c.name}</span>)}
          {p.cords.some((c) => c.buy) && <span className="w-full text-[14px] text-mustard-deep">{p.cords.filter((c) => c.buy).map((c) => c.name).join(", ")}: কিনতে হবে</span>}
        </p>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[15px] text-soft">{p.kind}</p>
        <h3 className="text-[22px]" lang="en"><Link href={`/products/${p.id}`}>{p.name}</Link></h3>
        <p className="mt-1.5 leading-snug">{p.short}</p>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[15px] leading-snug">
          {p.jute && <><dt className="text-soft">উপাদান</dt><dd className="font-medium">{JUTE_NAME}</dd></>}
          <dt className="text-soft">নকশার মাপ</dt><dd>{p.size}</dd>
          <dt className="text-soft">কঠিনতা</dt><dd>{p.difficulty}</dd>
          <dt className="text-soft">কর্ড</dt><dd>আনুমানিক {metres(p.cordM)}</dd>
          <dt className="text-soft">সময়</dt><dd>আনুমানিক {p.hours}</dd>
          {p.palettes && <><dt className="text-soft">রঙের সাজ</dt><dd className="flex flex-wrap items-center gap-x-3 gap-y-1">{p.palettes.map((c) => <span key={c.join()} className="flex overflow-hidden rounded-full border border-ink/40">{c.map((x) => <span key={x} className="h-4 w-4" style={{ background: x }} />)}</span>)}</dd></>}
          <dt className="text-soft">পর্ব</dt><dd>৯টি পর্ব, {bn(p.shape.steps.length)}টি ছোট ধাপ</dd>
        </dl>
        <div className="mt-auto pt-5">
          {ready && g.started && (
            <div className="mb-4">
              <p className="mb-1 text-[14px] text-soft">{g.n === g.total ? "শেষ হয়েছে" : `${bn(g.pct)}% হয়েছে`}</p>
              <Stitch pct={g.pct} label={`${p.name} অগ্রগতি`} />
            </div>
          )}
          <Link href={`/products/${p.id}`} className="flex min-h-13 items-center justify-center rounded-xl bg-ink px-5 font-medium text-paper hover:bg-[#2b4757]">
            {ready && g.started ? "চালিয়ে যান" : "বানানো শুরু করুন"}
          </Link>
        </div>
      </div>
    </article>
  );
}
const FILTERS = [["all", "সব"], ["bags", "ব্যাগ"], ["decor", "ঘর সাজানো"], ["dining", "খাবার টেবিল"], ["storage", "জিনিস রাখা"], ["beginner", "সহজ"], ["intermediate", "মাঝারি"], ["advanced", "কঠিন"], ["jute", "পাটের দড়ি"], ["cotton", "কটন কর্ড"]] as const;

/** Her choice of order, kept apart from her progress and records. */
type Order = "new" | "old";
const ORDER_KEY = "cottoncraft:sort";
const ORDERS: [Order, string][] = [["new", "নতুন আগে"], ["old", "পুরোনো আগে"]];
const orderSubs = new Set<() => void>();
let picked: Order | null = null;
const readOrder = (): Order => {
  if (picked) return picked;
  try {
    picked = localStorage.getItem(ORDER_KEY) === "old" ? "old" : "new";
  } catch {
    picked = "new";
  }
  return picked;
};
const setOrder = (o: Order) => {
  picked = o;
  try {
    localStorage.setItem(ORDER_KEY, o);
  } catch {
    // Private window: the choice lasts until the page is closed.
  }
  orderSubs.forEach((f) => f());
};
const subscribeOrder = (f: () => void) => { orderSubs.add(f); return () => { orderSubs.delete(f); }; };
/** By the day a product was added. Products of the same day keep their place in the catalogue. */
const byAge = (a: CardData, b: CardData) => a.added.localeCompare(b.added) || a.place - b.place;

export function Library({ items }: { items: CardData[] }) {
  const [f, setF] = useState<string>("all");
  const [q, setQ] = useState("");
  const t = q.trim().toLowerCase();
  const order = useSyncExternalStore(subscribeOrder, readOrder, () => "new" as const);
  const list = items.filter((p) => (f === "all" || p.tags.includes(f)) && (!t || `${p.name} ${p.kind} ${p.short}`.toLowerCase().includes(t))).sort((a, b) => (order === "new" ? byAge(b, a) : byAge(a, b)));
  return (
    <>
      <label className="block">
        <span className="sr-only">পণ্য খুঁজুন</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="নাম লিখে খুঁজুন, যেমন Tote বা ব্যাগ" className="h-13 w-full max-w-md rounded-xl border border-ink/25 bg-paper px-4" />
      </label>
      <div className="-mx-5 my-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-wrap lg:px-0" role="group" aria-label="ধরন বাছুন">
        {FILTERS.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={f === id} onClick={() => setF(id)} className={`min-h-11 shrink-0 rounded-full border px-4 ${f === id ? "border-ink bg-ink text-paper" : "border-line bg-paper"}`}>
            {label}
          </button>
        ))}
      </div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[15px] text-soft" aria-live="polite">{bn(list.length)}টি পণ্য</p>
        <div className="flex rounded-full border border-line bg-paper p-1" role="group" aria-label="পণ্যের ক্রম">
          {ORDERS.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={order === id} onClick={() => setOrder(id)} className={`min-h-11 rounded-full px-4 text-[15px] ${order === id ? "bg-ink text-paper" : ""}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {list.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{list.map((p, i) => <ProductCard key={p.id} p={p} eager={i < 2} first={i === 0} />)}</div>
      ) : (
        <p className="rounded-2xl border border-line bg-paper p-6">
          এই নামে কিছু নেই।{" "}
          <button type="button" className="underline underline-offset-4" onClick={() => { setQ(""); setF("all"); }}>সব পণ্য দেখান</button>
        </p>
      )}
    </>
  );
}
/** Products she has started, newest first. */
export function Ongoing({ items, empty }: { items: CardData[]; empty?: string }) {
  const s = useStudio();
  const ready = useReady();
  const list = items.map((p) => ({ p, g: progressOf(s, p.shape) })).filter((x) => x.g.started && x.g.n < x.g.total).sort((a, b) => s.recent.indexOf(a.p.id) - s.recent.indexOf(b.p.id));
  if (!list.length) return empty && ready ? <p className="rounded-2xl border border-line bg-paper p-6">{empty} <Link href="/products" className="underline underline-offset-4">একটি পণ্য বাছুন</Link></p> : null;
  return (
    <ul className="space-y-3">
      {list.map(({ p, g }) => (
        <li key={p.id}>
          <Link href={g.next} className="flex items-center gap-4 rounded-2xl border border-line bg-paper p-3 pr-5">
            <Image src={p.hero.src} alt="" width={84} height={84} className={`h-21 w-21 shrink-0 rounded-xl ${p.cords ? "bg-sand object-contain" : "object-cover"}`} />
            <span className="min-w-0 flex-1">
              <span lang="en" className="block font-head text-lg font-semibold leading-tight">{p.name}</span>
              <span className="mb-1.5 block text-[15px] text-soft">{bn(g.pct)}% হয়েছে, চালিয়ে যান</span>
              <Stitch pct={g.pct} label={`${p.name} অগ্রগতি`} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
export function Recent({ items }: { items: CardData[] }) {
  const s = useStudio();
  const list = s.recent.map((id) => items.find((p) => p.id === id)).filter((x): x is CardData => !!x).slice(0, 4);
  if (!list.length) return null;
  return (
    <section>
      <h2 className="mb-4 mt-12 text-[23px]">সম্প্রতি দেখেছেন</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {list.map((p) => (
          <li key={p.id}>
            <Link href={`/products/${p.id}`} className="block">
              <Image src={p.hero.src} alt="" width={220} height={176} className={`aspect-[5/4] w-full rounded-2xl ${p.cords ? "bg-sand object-contain" : "object-cover"}`} />
              <span lang="en" className="mt-2 block text-[15px] leading-tight">{p.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
