"use client";
import Link from "next/link";
import { useEffect } from "react";
import { isJute } from "@/content/new-ids";
import { bn } from "@/lib/bn";
import { progressOf, restart, setMark, update, useReady, useSaveFailed, useStudio, visit, type Shape } from "@/lib/store";
import { Stitch } from "./stitch";

const primary = "inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-ink px-6 text-center font-medium text-paper transition-colors hover:bg-[#2b4757]";

export function ProgressBar({ shape }: { shape: Shape }) {
  const p = progressOf(useStudio(), shape);
  const ready = useReady();
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-[15px]">
        <span className="text-soft">অগ্রগতি</span>
        <span className="font-medium">{ready ? `${bn(p.pct)}%` : ""}</span>
      </div>
      <Stitch pct={p.pct} label={`${shape.name} অগ্রগতি`} />
    </div>
  );
}
export function StartButton({ shape }: { shape: Shape }) {
  const s = useStudio();
  const ready = useReady();
  const p = progressOf(s, shape);
  useEffect(() => visit(shape.id), [shape.id]);
  const finished = p.n === p.total;
  return (
    <div>
      <Link href={p.next} prefetch={ready || "auto"} className={`${primary} w-full text-lg`}>
        {finished ? "শেষ হয়েছে, আবার দেখুন" : p.started ? "যেখানে ছিলেন, সেখান থেকে চালান" : "বানানো শুরু করুন"}
      </Link>
      {p.started && p.open && !finished && <p className="mt-2 text-center text-[15px] text-soft">পরের ধাপ: {p.open.title}</p>}
    </div>
  );
}
export function Timeline({ shape, stages }: { shape: Shape; stages: { id: string; title: string; hint: string; en: string }[] }) {
  const p = progressOf(useStudio(), shape);
  const first = stages.findIndex((s) => {
    const x = p.stage(s.id);
    return x.done < x.total;
  });
  return (
    <ol className="relative">
      <span aria-hidden className="absolute bottom-10 left-[1.32rem] top-8 w-[3px] rounded bg-sand" />
      {stages.map((s, i) => {
        const x = p.stage(s.id);
        const full = x.done >= x.total;
        const now = i === first;
        return (
          <li key={s.id} className="relative">
            <Link href={`/products/${shape.id}/${s.id}`} className={`flex items-start gap-4 rounded-2xl py-3 pr-3 ${now ? "bg-paper outline outline-1 outline-line" : "hover:bg-paper/70"}`}>
              <span className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 font-head text-lg font-semibold ${full ? "border-ink bg-ink text-paper" : now ? "border-mustard bg-mustard-wash" : "border-line bg-ground text-soft"}`}>
                {full ? <Check /> : bn(i + 1)}
              </span>
              <span className="min-w-0 flex-1 pt-0.5">
                <span className="block font-head text-[19px] font-semibold leading-snug">{s.title}</span>
                <span className="block text-[15px] leading-snug text-soft">{s.hint}</span>
                <span className="mt-1 block text-[14px]">
                  {full ? "শেষ হয়েছে" : s.id === "final" || s.id === "size" ? "" : `${bn(x.total)}টির মধ্যে ${bn(x.done)}টি হয়েছে`}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
export const Check = ({ s = 20 }: { s?: number }) => (
  <svg viewBox="0 0 20 20" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 10.500l4 4 8-9" /></svg>
);
/** Tick marks beside the steps of one stage. */
export function StepList({ product, steps }: { product: string; steps: { id: string; title: string }[] }) {
  const s = useStudio();
  const ready = useReady();
  const done = new Set(s.done[product]);
  const next = steps.find((x) => !done.has(x.id)) ?? steps[0];
  if (!next) return null;
  return (
    <div>
      <Link href={`/products/${product}/steps/${next.id}`} prefetch={ready || "auto"} className={`${primary} mb-5 w-full`}>
        {steps.every((x) => done.has(x.id)) ? "ধাপগুলো আবার দেখুন" : steps.some((x) => done.has(x.id)) ? "পরের ধাপ থেকে চালান" : "ধাপে ধাপে শুরু করুন"}
      </Link>
      <ol className="divide-y divide-line rounded-2xl border border-line bg-paper">
        {steps.map((x, i) => (
          <li key={x.id}>
            <Link href={`/products/${product}/steps/${x.id}`} className="flex min-h-14 items-center gap-3 px-4 py-2.5 hover:bg-ground">
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[15px] ${done.has(x.id) ? "bg-ink text-paper" : "bg-sand"}`}>{done.has(x.id) ? <Check s={16} /> : bn(i + 1)}</span>
              <span className="leading-snug">{x.title}</span>
              {done.has(x.id) && <span className="sr-only">(হয়েছে)</span>}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
export function MarkNext({ product, stage, href, children }: { product: string; stage: string; href: string; children: string }) {
  return (
    <Link href={href} onClick={() => setMark(product, stage, true)} className={`${primary} w-full text-lg`}>
      {children}
    </Link>
  );
}
export function Restart({ product, name }: { product: string; name: string }) {
  const s = useStudio();
  if (!(s.done[product]?.length || s.marks[product]?.length || s.checks[product]?.length)) return null;
  return (
    <button type="button" onClick={() => confirm(`${name}-এর সব টিক মুছে নতুন করে শুরু করবেন? রেকর্ড ও ছবি থাকবে।`) && restart(product)} className="min-h-12 text-[15px] text-soft underline underline-offset-4">
      আরেকটি বানাবেন? টিক মুছে নতুন করে শুরু করুন
    </button>
  );
}
/** Takes her from the library back to the step she left. */
export function ReturnToStep({ names }: { names: Record<string, string> }) {
  const s = useStudio();
  const p = s.recent.find((x) => s.last[x]);
  if (!p) return null;
  return (
    <Link href={`/products/${p}/steps/${s.last[p]}`} className="mb-6 flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-mustard bg-mustard-wash px-5 py-3">
      <span>
        <span className="block text-[14px] text-mustard-deep">{names[p]}</span>
        <span className="font-medium">আপনার ধাপে ফিরে যান</span>
      </span>
      <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M8 4l6 6-6 6" /></svg>
    </Link>
  );
}
export function SaveWarning() {
  return useSaveFailed() ? (
    <p role="alert" className="mb-4 rounded-xl border border-mustard bg-mustard-wash px-4 py-3">এই ফোনে জমা রাখা যাচ্ছে না। জায়গা খালি করুন, অথবা প্রাইভেট ট্যাব থেকে বেরিয়ে আসুন।</p>
  ) : null;
}

/** Measured width of ten rows, and what it changes. */
export function TenRows({ jute }: { jute?: boolean }) {
  const s = useStudio();
  const ready = useReady();
  const key = jute ? "tenRowsJute" : "tenRows";
  const w = s[key];
  return (
    <div className="rounded-2xl border border-sky bg-sky-wash p-5">
      <label htmlFor={key} className="font-medium">{jute ? "পাটের দড়িতে আপনার ১০ সারির" : "আপনার ১০ সারির"} চওড়া (সেমি)</label>
      <input
        id={key}
        key={ready ? "ready" : "loading"}
        type="number"
        inputMode="decimal"
        step="0.1"
        min="3"
        max="5"
        defaultValue={w ?? ""}
        onChange={(e) => {
          const v = parseFloat(e.target.value);
          const n = v >= 3 && v <= 5 ? v : null;
          update(() => (jute ? { tenRowsJute: n } : { tenRows: n }));
        }}
        placeholder="যেমন 4.0"
        className="mt-2 block h-13 w-36 rounded-xl border border-ink/40 bg-paper px-4 text-xl"
      />
      <p className="mt-3 leading-snug" aria-live="polite">
        {w === null ? "৩ থেকে ৫-এর মধ্যে সংখ্যা লিখুন।" : Math.abs(w - 4) < 0.05 ? "ঠিক আছে। এই গাইডের পাক ও সারি বদলাতে হবে না।" : `${bn(w)} সেমি। পাক ও সারির সংখ্যা বদলাবে, প্রতিটি পণ্যে নতুন সংখ্যা দেখানো হবে।`}
      </p>
    </div>
  );
}
/** Same rule as the handbook table: keep the size, change the count. */
export const scaled = (n: number, width: number) => Math.round((n * 4) / width);
export function TenRowsNote({ product, turns, walls, base }: { product: string; base?: string; turns?: number; walls: { label: string; rows: number; segs: { name: string; to: number }[] }[] }) {
  const s = useStudio();
  const jute = isJute(product);
  const w = jute ? s.tenRowsJute : s.tenRows;
  if (w === null)
    return (
      <Link href={`/products/${product}/steps/machine-ten`} className="block rounded-2xl border border-mustard bg-mustard-wash px-5 py-4 leading-snug">
        <span className="font-medium">আগে {jute ? "পাটের দড়িতে " : ""}১০ সারির মাপ নিন।</span> সব পাক ও সারি ১০ সারি = ৪.০ সেমি ধরে লেখা। আপনার মেশিনে এটি এখনো মাপা হয়নি।{jute ? " কটন কর্ডের মাপ এখানে চলবে না।" : ""}
      </Link>
    );
  if (Math.abs(w - 4) < 0.05) return null;
  return (
    <div className="rounded-2xl border border-mustard bg-mustard-wash px-5 py-4 leading-snug">
      <p className="font-medium">আপনার ১০ সারি {bn(w)} সেমি। তৈরি মাপ ঠিক রাখতে সংখ্যা বদলান:</p>
      <ul className="mt-2 space-y-1">
        {turns && <li>{base ?? (product === "dawn" ? "ছাদ" : "তলা")}: {bn(turns)} পাকের বদলে {bn(scaled(turns, w))} পাক</li>}
        {walls.map((x) => (
          <li key={x.label}>
            {x.label}: {bn(x.rows)} সারির বদলে {bn(scaled(x.rows, w))} সারি
            {x.segs.length > 1 && <span className="block text-[14px]">রঙ শেষ হবে: {x.segs.map((g) => `${g.name} ${bn(scaled(g.to, w))}`).join(", ")}</span>}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[14px]">নিচের ধাপের লেখায় মূল সংখ্যা আছে। মাপ দেখে থামুন, সংখ্যা দেখে নয়। এই হিসাব আনুমানিক।</p>
    </div>
  );
}
