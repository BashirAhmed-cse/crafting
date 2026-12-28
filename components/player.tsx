"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { bn } from "@/lib/bn";
import { progressOf, setDone, useStudio, visit, type Shape } from "@/lib/store";
import { Check } from "./progress";
import { Stitch } from "./stitch";

export function PlayerTop({ shape, step, index, stage }: { shape: Shape; step: string; index: number; stage: string }) {
  const s = useStudio();
  const p = progressOf(s, shape);
  useEffect(() => {
    visit(shape.id, step);
    // Keep the phone awake beside the machine, where the browser allows it.
    let lock: WakeLockSentinel | undefined;
    let gone = false;
    const ask = async () => {
      try {
        if (document.visibilityState !== "visible" || !("wakeLock" in navigator)) return;
        const l = await navigator.wakeLock.request("screen");
        if (gone) void l.release();
        else lock = l;
      } catch {}
    };
    void ask();
    document.addEventListener("visibilitychange", ask);
    return () => {
      gone = true;
      document.removeEventListener("visibilitychange", ask);
      void lock?.release();
    };
  }, [shape.id, step]);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground px-4 pb-2.5 pt-[max(0.4rem,env(safe-area-inset-top))] lg:px-10">
      <div className="mx-auto flex max-w-5xl items-center gap-2">
        <Link href={`/products/${shape.id}`} aria-label="পণ্যের পাতায় ফিরুন" className="-ml-2 grid h-12 w-12 shrink-0 place-items-center rounded-xl hover:bg-sand">
          <svg viewBox="0 0 20 20" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 4l-6 6 6 6" /></svg>
        </Link>
        <p className="min-w-0 flex-1 leading-tight">
          <span lang="en" className="block truncate font-head font-semibold">{shape.name}</span>
          <span className="block truncate text-[14px] text-soft">{stage}</span>
        </p>
        <p className="shrink-0 text-right leading-tight">
          <span className="block font-medium">{bn(index + 1)}/{bn(shape.steps.length)}</span>
          <span className="block text-[13px] text-soft">মোট {bn(p.pct)}%</span>
        </p>
      </div>
      <div className="mx-auto mt-1.5 max-w-5xl"><Stitch pct={p.pct} label="পুরো কাজের অগ্রগতি" /></div>
    </header>
  );
}
export function PlayerBar({ product, step, prev, next }: { product: string; step: string; prev: string; next: string }) {
  const done = !!useStudio().done[product]?.includes(step);
  const router = useRouter();
  const arrow = (d: string) => <svg viewBox="0 0 20 20" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:left-60">
      <div className="mx-auto grid max-w-3xl grid-cols-[4.6rem_1fr_4.6rem] gap-2">
        <Link href={prev} className="flex h-15 flex-col items-center justify-center rounded-xl border border-line text-[13px] leading-tight">{arrow("M12 4l-6 6 6 6")}আগের</Link>
        <button
          type="button"
          onClick={() => {
            if (!done) setDone(product, step, true);
            router.push(next);
          }}
          className="flex h-15 items-center justify-center gap-2 rounded-xl bg-ink px-2 text-[17px] font-medium leading-tight text-paper"
        >
          <Check s={22} />
          {done ? "হয়েছে, পরে যান" : "হয়েছে, পরের ধাপ"}
        </button>
        <Link href={next} prefetch className="flex h-15 flex-col items-center justify-center rounded-xl border border-line text-[13px] leading-tight">{arrow("M8 4l6 6-6 6")}পরের</Link>
      </div>
    </div>
  );
}
export function DoneMark({ product, step }: { product: string; step: string }) {
  const done = !!useStudio().done[product]?.includes(step);
  return (
    <label className={`inline-flex min-h-11 items-center gap-2.5 rounded-xl border px-3.5 text-[15px] ${done ? "border-ink bg-sand" : "border-line bg-paper"}`}>
      <input type="checkbox" checked={done} onChange={(e) => setDone(product, step, e.target.checked)} className="h-5 w-5 accent-[#1d3340]" />
      এই ধাপ হয়েছে
    </label>
  );
}
/** One picture at a time, with numbered buttons for the rest. */
export function Pictures({ children, id }: { children: ReactNode[]; id?: string }) {
  const [i, setI] = useState(0);
  return (
    <div id={id} className="scroll-mt-28">
      {children.map((c, n) => <div key={n} hidden={n !== i}>{c}</div>)}
      {children.length > 1 && (
        <div className="mt-3 flex gap-2" role="group" aria-label="ছবি বদলান">
          {children.map((_, n) => (
            <button key={n} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-11 rounded-xl border px-4 text-[15px] ${n === i ? "border-ink bg-ink text-paper" : "border-line bg-paper"}`}>
              ছবি {bn(n + 1)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export function Sheet({ label, title, children }: { label: ReactNode; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    return () => d?.close();
  }, []);
  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="min-h-13 rounded-xl border border-ink/25 bg-paper px-4 py-2 leading-tight">{label}</button>
      <dialog ref={ref} aria-label={title} onClick={(e) => e.target === ref.current && ref.current?.close()} className="m-0 mt-auto max-h-[88dvh] w-full max-w-none rounded-t-3xl bg-paper p-0 lg:m-auto lg:max-w-2xl lg:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-paper px-5 py-3">
          <h2 className="text-xl">{title}</h2>
          <button type="button" onClick={() => ref.current?.close()} className="min-h-11 rounded-xl bg-ink px-4 text-paper">বন্ধ করুন</button>
        </div>
        <div className="px-5 pb-10 pt-5">{children}</div>
      </dialog>
    </>
  );
}
export const ViewDiagram = () => (
  <button type="button" onClick={() => document.querySelector<HTMLElement>("#diagram > div:not([hidden]) button[aria-label^='বড় করে']")?.click()} className="min-h-13 rounded-xl border border-ink/25 bg-paper px-4 py-2 leading-tight">ছবি বড় করে দেখুন</button>
);
