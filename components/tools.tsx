"use client";
import { useState } from "react";
import { bn, bnr, CORD_HEX, CORD_NAME, COTTON, JUTE, metres, TO_BUY } from "@/lib/bn";
import type { Cord } from "@/content/types";
import { baseCm, ovalSize, roundDiameter } from "@/lib/geometry";
import { update, useReady, useStudio } from "@/lib/store";
import { scaled, TenRows } from "./progress";

export interface ToolProduct {
  id: string; name: string; turns: number;
  walls: { label: string; rows: number; segs: { name: string; to: number }[] }[];
  /** Rows of the handbook cord table, without the extra and total lines. */
  parts: ({ part: string } & Partial<Record<Cord, number>>)[];
  /** Made of jute cord, so jute weights and jute test results apply. */
  jute?: boolean; photoCords?: boolean;
}
const field = "h-13 w-full rounded-xl border border-ink/40 bg-paper px-4";
const Num = ({ label, value, set, min = 0, max = 9999, step = 1 }: { label: string; value: string; set: (v: string) => void; min?: number; max?: number; step?: number }) => (
  <label className="block">
    <span className="mb-1 block text-[15px]">{label}</span>
    <input type="number" inputMode="decimal" min={min} max={max} step={step} value={value} onChange={(e) => set(e.target.value)} className={field} />
  </label>
);
const val = (s: string, min: number, max: number) => {
  const v = parseFloat(s);
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : min;
};
const Pick = ({ items, value, set }: { items: ToolProduct[]; value: string; set: (v: string) => void }) => (
  <label className="block">
    <span className="mb-1 block text-[15px]">পণ্য</span>
    <select value={value} onChange={(e) => set(e.target.value)} className={field}>
      {items.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
    </select>
  </label>
);

export function CordCalculator({ items }: { items: ToolProduct[] }) {
  const [id, setId] = useState(items[0].id);
  const [qty, setQty] = useState("1");
  const [extra, setExtra] = useState("10");
  const s = useStudio();
  const ready = useReady();
  const p = items.find((x) => x.id === id)!;
  const grams10 = p.jute ? s.grams10Jute : s.grams10;
  const inParts = (c: Cord) => p.parts.some((r) => (r[c] ?? 0) > 0);
  const COLOURS: readonly Cord[] = p.jute ? JUTE.filter(inParts) : p.photoCords ? [...COTTON, ...TO_BUY].filter(inParts) : COTTON;
  const q = Math.round(val(qty, 1, 50));
  const e = val(extra, 0, 50);
  const sum = (c: Cord) => p.parts.reduce((t, r) => t + (r[c] ?? 0), 0) * q * (1 + e / 100);
  const all = COLOURS.reduce((t, c) => t + sum(c), 0);
  const w = grams10 ? [grams10 / 10, grams10 / 10] : p.jute ? [9, 12] : [7, 8];
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Pick items={items} value={id} set={setId} />
        <Num label="কয়টি বানাবেন" value={qty} set={setQty} min={1} max={50} />
        <Num label="বাড়তি কর্ড (%)" value={extra} set={setExtra} max={50} />
      </div>
      {p.jute && <p className="mt-4 font-medium">উপাদান: ৪ মিমি পাটের দড়ি (4mm Jute Cord)</p>}
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {COLOURS.filter((c) => sum(c) > 0).map((c) => (
          <li key={c} className="rounded-2xl border border-line p-4">
            <span className="flex items-center gap-2"><span className="h-4 w-4 rounded-full border border-ink/40" style={{ background: CORD_HEX[c] }} />{CORD_NAME[c]}</span>
            <span className="block font-head text-[28px] font-semibold leading-tight">{metres(sum(c))}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 divide-y divide-line border-y border-line">
        <div className="flex justify-between py-3"><dt>মোট কর্ড</dt><dd className="font-semibold" data-testid="cord-total">{metres(all)}</dd></div>
        <div className="flex justify-between py-3"><dt>কর্ডের ওজন</dt><dd>{grams10 ? `প্রায় ${bn(Math.round(all * w[0]))} গ্রাম` : `${bn(Math.round(all * w[0]))}–${bn(Math.round(all * w[1]))} গ্রাম`}</dd></div>
        <div className="flex justify-between py-3"><dt>সেলাই সুতা</dt><dd>প্রায় {bn(Math.ceil((all * (p.jute ? 9 : 7.5)) / 10) * 10)} মি</dd></div>
      </dl>
      <h3 className="mb-2 mt-6 text-lg">অংশ ধরে ({bn(q)}টির জন্য, বাড়তি ছাড়া)</h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[21rem] text-[15px]">
          <thead><tr className="border-b border-ink/40 text-left"><th className="py-2 font-medium">অংশ</th>{COLOURS.map((c) => <th key={c} className="py-2 text-right font-medium">{CORD_NAME[c]}</th>)}</tr></thead>
          <tbody>{p.parts.map((r) => <tr key={r.part} className="border-b border-line"><td className="py-2 pr-2">{r.part}</td>{COLOURS.map((c) => <td key={c} className="py-2 text-right">{r[c] ? bnr(r[c]! * q) : "০"}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-[15px] leading-snug text-soft">সূত্র: অংশগুলোর যোগফল × সংখ্যা × (১ + বাড়তি%)। মাপ মিটারে। {p.jute ? "গাইডের আনুমানিক মান" : "হ্যান্ডবুকের আনুমানিক মান"} থেকে হিসাব, তাই মোট ০.১ মিটার কমবেশি দেখাতে পারে। সুতা প্রতি মিটার কর্ডে {p.jute ? "৯" : "৭.৫"} মিটার ধরা।</p>
      <div className="mt-5 max-w-sm">
        <label className="block">
          <span className="mb-1 block text-[15px]">আপনার ১০ মিটার {p.jute ? "পাটের দড়ির" : "কর্ডের"} ওজন (গ্রাম), মাপলে লিখুন</span>
          <input type="number" inputMode="decimal" min={20} max={300} key={`${ready}${p.jute}`} defaultValue={grams10 ?? ""} onChange={(ev) => { const v = parseFloat(ev.target.value); const n = v >= 20 && v <= 300 ? v : null; update(() => (p.jute ? { grams10Jute: n } : { grams10: n })); }} className={field} />
        </label>
        <p className="mt-1 text-[14px] text-soft">{grams10 ? "ওজন এখন আপনার মাপা মান থেকে।" : `না মাপলে প্রতি মিটার ${p.jute ? "৯ থেকে ১২" : "৭ থেকে ৮"} গ্রাম ধরা হয়। এটি আন্দাজ।`}</p>
      </div>
    </div>
  );
}
const Result = ({ rows, formula }: { rows: [string, string][]; formula: string }) => (
  <div className="mt-5 rounded-2xl bg-sky-wash p-5" aria-live="polite">
    <dl className="space-y-2">{rows.map(([k, v]) => <div key={k} className="flex items-baseline justify-between gap-3"><dt>{k}</dt><dd className="font-head text-2xl font-semibold">{v}</dd></div>)}</dl>
    <p className="mt-3 border-t border-sky pt-3 text-[15px] leading-snug">{formula}</p>
  </div>
);
const TABS = [["round", "গোল"], ["oval", "ওভাল"], ["rows", "দেয়াল ও সারি"], ["u", "হ্যান্ডেল"]] as const;
export function MeasureCalculator() {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("round");
  const [turns, setTurns] = useState("14");
  const [len, setLen] = useState("35.2");
  const [wid, setWid] = useState("12");
  const [h, setH] = useState("24");
  const [span, setSpan] = useState("14");
  const [hh, setHh] = useState("24");
  const [rows, setRows] = useState("4");
  const mine = useStudio().tenRows;
  const row = (mine ?? 4) / 10;
  const r = bn(Number(row.toFixed(2)));
  const T = Math.round(val(turns, 1, 150));
  const W = val(wid, 0.8, 150);
  const L = Math.max(W, val(len, 1, 200));
  const n = Math.max(1, Math.round(W / (2 * row)));
  const straight = L - W;
  const size = ovalSize(straight, n, row);
  const H = val(h, 0.4, 100);
  const S = val(span, 2, 60);
  const HH = Math.max(S / 2, val(hh, 2, 80));
  const R = Math.round(val(rows, 1, 12));
  const lens = Array.from({ length: R }, (_, i) => 2 * (HH - S / 2) + Math.PI * (S / 2 + (i - (R - 1) / 2) * row));
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="হিসাবের ধরন">
        {TABS.map(([id, label]) => <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)} className={`min-h-11 rounded-full border px-4 ${tab === id ? "border-ink bg-ink text-paper" : "border-line bg-paper"}`}>{label}</button>)}
      </div>
      <p className="mt-4 text-[15px] text-soft">এক সারি {r} সেমি ধরা হয়েছে, {mine ? "আপনার মাপা মান থেকে।" : "হ্যান্ডবুকের মান, আপনার মেশিনে মাপা হয়নি।"}</p>
      <div className="mt-4">
        {tab === "round" && (
          <>
            <div className="max-w-xs"><Num label="কত পাক" value={turns} set={setTurns} min={1} max={150} /></div>
            <Result rows={[["ব্যাস", `${bnr(roundDiameter(T, row))} সেমি`], ["কর্ড", metres(baseCm(1, T, 0, row) / 100)]]} formula={`ব্যাস = ২ × ${r} × পাক। প্রতি পাকে দুই পাশে এক কর্ড করে বাড়ে, তাই দ্বিগুণ। কর্ডের হিসাব আনুমানিক।`} />
          </>
        )}
        {tab === "oval" && (
          <>
            <div className="grid max-w-md grid-cols-2 gap-4"><Num label="তলার লম্বা (সেমি)" value={len} set={setLen} step={0.1} /><Num label="তলার চওড়া (সেমি)" value={wid} set={setWid} step={0.1} /></div>
            <Result rows={[["প্রথম সোজা কর্ড", `${bnr(straight)} সেমি`], ["পাক", bn(n)], ["তৈরি মাপ", `${bnr(size.length)} × ${bnr(size.width)}`], ["কর্ড", metres(baseCm(1, n, straight, row) / 100)]]} formula={`প্রথম সোজা অংশ = লম্বা − চওড়া। পাক = চওড়া ÷ (২ × ${r}), কাছের পূর্ণ সংখ্যায়। তাই তৈরি মাপ একটু বদলাতে পারে।`} />
          </>
        )}
        {tab === "rows" && (
          <>
            <div className="max-w-xs"><Num label="উচ্চতা বা চওড়া (সেমি)" value={h} set={setH} step={0.1} /></div>
            <Result rows={[["সারি", bn(Math.round(H / row))], ["তৈরি মাপ", `${bnr(Math.round(H / row) * row)} সেমি`]]} formula={`সারি = মাপ ÷ ${r}। দেয়ালে ১ নম্বর সারি হলো তলার শেষ পাক, তাই নতুন সারি একটি কম। স্ট্র্যাপ ও হ্যান্ডেলের চওড়াও এভাবেই।`} />
          </>
        )}
        {tab === "u" && (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3"><Num label="দুই পায়ের দূরত্ব (সেমি)" value={span} set={setSpan} step={0.1} /><Num label="পুরো উচ্চতা (সেমি)" value={hh} set={setHh} step={0.1} /><Num label="কত সারি" value={rows} set={setRows} max={12} /></div>
            <Result rows={[["চওড়া", `${bnr(R * row)} সেমি`], ...lens.map((x, i): [string, string] => [`সারি ${bn(i + 1)}`, `${bnr(x)} সেমি`])]} formula={`সারির লম্বা = দুই পা × (উচ্চতা − দূরত্বের অর্ধেক) + ৩.১৪ × ওই সারির অর্ধেক দূরত্ব। বাইরের সারি তাই লম্বা হয়।`} />
          </>
        )}
      </div>
    </div>
  );
}
export function RowAdjust({ items }: { items: ToolProduct[] }) {
  return (
    <>
      <RowTable items={items.filter((p) => !p.jute)} />
      <h3 className="mb-3 mt-10 text-xl">পাটের দড়ির পণ্য</h3>
      <p className="mb-3 text-[15px] text-soft">পাট কটনের মতো নয়। ১০ সারির নমুনা পাটের দড়িতে আলাদা করে বানিয়ে মাপুন।</p>
      <RowTable items={items.filter((p) => p.jute)} jute />
    </>
  );
}
function RowTable({ items, jute }: { items: ToolProduct[]; jute?: boolean }) {
  const s = useStudio();
  const w = jute ? s.tenRowsJute : s.tenRows;
  return (
    <div>
      <TenRows jute={jute} />
      {w !== null && Math.abs(w - 4) >= 0.05 && (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[22rem] text-[15px]">
            <thead><tr className="border-b border-ink/40 text-left"><th className="py-2 font-medium">পণ্য</th><th className="py-2 font-medium">তলার পাক</th><th className="py-2 font-medium">দেয়ালের সারি</th></tr></thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id} className="border-b border-line align-top">
                  <td lang="en" className="py-2.5 pr-2">{p.name}</td>
                  <td className="py-2.5">{bn(scaled(p.turns, w))} <span className="text-soft">({bn(p.turns)})</span></td>
                  <td className="py-2.5">{p.walls.length ? p.walls.map((x) => <span key={x.label} className="block">{p.walls.length > 1 ? `${x.label}: ` : ""}{bn(scaled(x.rows, w))} <span className="text-soft">({bn(x.rows)})</span></span>) : "নেই"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[15px] text-soft">সূত্র: নতুন সংখ্যা = মূল সংখ্যা × ৪ ÷ আপনার মাপ। বন্ধনীতে {jute ? "গাইডের" : "হ্যান্ডবুকের"} সংখ্যা।</p>
        </div>
      )}
    </div>
  );
}
