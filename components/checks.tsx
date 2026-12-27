"use client";
import Link from "next/link";
import { bn } from "@/lib/bn";
import { progressOf, setCheck, update, useReady, useStudio, type Shape } from "@/lib/store";

export function Checklist({ product, items }: { product: string; items: { id: string; title: string; detail?: string }[] }) {
  const on = new Set(useStudio().checks[product]);
  const n = items.filter((i) => on.has(i.id)).length;
  return (
    <div>
      <p className="mb-3 text-[15px] text-soft" aria-live="polite">{bn(items.length)}টির মধ্যে {bn(n)}টি হয়েছে</p>
      <ul className="divide-y divide-line rounded-2xl border border-line bg-paper">
        {items.map((i) => (
          <li key={i.id}>
            <label className="flex min-h-15 items-start gap-4 px-4 py-3.5">
              <input type="checkbox" checked={on.has(i.id)} onChange={(e) => setCheck(product, i.id, e.target.checked)} className="mt-0.5 h-6 w-6 shrink-0 accent-[#1d3340]" />
              <span className="leading-snug">
                <span className="font-medium">{i.title}</span>
                {i.detail && <span className="block text-[15px] text-soft">{i.detail}</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
export function Finish({ shape }: { shape: Shape }) {
  const s = useStudio();
  const ready = useReady();
  const p = progressOf(s, shape);
  if (!ready) return null;
  if (!p.allChecks) return <p className="mt-5 leading-snug text-soft">সব ঘরে টিক পড়লে এখানে শেষ করার বোতাম আসবে। কোনোটি না মিললে টিক দেবেন না, আগে ঠিক করুন।</p>;
  const left = shape.steps.length - p.steps;
  return (
    <section aria-live="polite" className="mt-8 rounded-3xl border-2 border-mustard bg-mustard-wash p-6 text-center">
      <h2 className="text-[27px]">আপনার পণ্য তৈরি!</h2>
      <p lang="en" className="font-head text-lg">Your Product Is Complete!</p>
      <p className="mx-auto mt-3 max-w-md leading-snug">এবার আসল মাপ, কর্ড ও সময় লিখে রাখুন, আর ছবি তুলুন। পরের বার এই ফলই সবচেয়ে কাজে লাগবে।</p>
      {left > 0 && <p className="mt-3 text-[15px]">{bn(left)}টি ধাপে এখনো টিক নেই। কাজ হয়ে থাকলে চিন্তা নেই।</p>}
      <Link
        href={`/records/${shape.id}`}
        onClick={() => update((x) => ({ completed: { ...x.completed, [shape.id]: x.completed[shape.id] ?? new Date().toISOString().slice(0, 10) } }))}
        className="mt-5 inline-flex min-h-13 w-full max-w-sm items-center justify-center rounded-xl bg-ink px-6 font-medium text-paper"
      >
        রেকর্ড ও ছবি জমা রাখুন
      </Link>
    </section>
  );
}
