"use client";
import { isJute, isNew } from "@/content/new-ids";
import type { Cord } from "@/content/types";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { bn, CORD_HEX, CORD_NAME, COTTON, JUTE, TO_BUY } from "@/lib/bn";
import { deletePhoto, getPhoto, putPhoto, shrink } from "@/lib/photos";
import { replaceAll, update, useReady, useStudio, type ProtoRecord } from "@/lib/store";

const field = "w-full rounded-xl border border-ink/40 bg-paper px-4 py-3";
const primary = "inline-flex min-h-13 items-center justify-center rounded-xl bg-ink px-6 font-medium text-paper";
const second = "inline-flex min-h-13 items-center justify-center rounded-xl border border-ink/30 bg-paper px-6";
const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
const edit = (id: string, f: (r: ProtoRecord) => Partial<ProtoRecord>) => update((s) => ({ records: s.records.map((r) => (r.id === id ? { ...r, ...f(r) } : r)) }));

export interface RecordGuide {
  id: string; name: string; cordM: Partial<Record<Cord, number>>; total: number; hours: string;
  measures: { id: string; label: string; value: string }[];
}

function Photo({ id, onDelete }: { id: string; onDelete?: () => void }) {
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    let on = true;
    getPhoto(id).then((x) => on && setSrc(x), () => {});
    return () => {
      on = false;
    };
  }, [id]);
  return (
    <li className="relative">
      {/* A photo from her own phone, kept as a data URL. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src ? <img src={src} alt="বানানো পণ্যের ছবি" className="aspect-square w-full rounded-xl object-cover" /> : <div className="aspect-square rounded-xl bg-sand" />}
      {onDelete && <button type="button" onClick={onDelete} aria-label="ছবি মুছুন" className="absolute right-1.5 top-1.5 grid h-10 w-10 place-items-center rounded-full border border-line bg-paper text-xl">×</button>}
    </li>
  );
}
const Field = ({ label, hint, ...p }: { label: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className="block">
    <span className="block leading-snug">{label}</span>
    {hint && <span className="block text-[14px] text-soft">{hint}</span>}
    <input {...p} className={`${field} mt-1`} />
  </label>
);
const Area = ({ label, value, set, hint }: { label: string; value: string; set: (v: string) => void; hint: string }) => (
  <label className="block">
    <span>{label}</span>
    <textarea value={value} onChange={(e) => set(e.target.value)} rows={3} placeholder={hint} className={`${field} mt-1`} />
  </label>
);
function asText(r: ProtoRecord, g: RecordGuide) {
  const line = (k: string, v?: string) => (v ? `${k}: ${v}` : "");
  return [
    `${g.name}, ${r.date}`, "আসল ফল (হাতে মাপা)",
    ...[...COTTON, ...JUTE, ...TO_BUY].map((c) => line(`${CORD_NAME[c]} কর্ড, মিটার`, r.cord[c])),
    line("সময়, মিনিট", r.minutes), ...g.measures.map((m) => line(m.label, r.dims[m.id])),
    line("জিগজ্যাগ চওড়া", r.machine.zigzag), line("সেলাইয়ের ঘর", r.machine.stitch), line("সুচ", r.machine.needle), line("সুতা", r.machine.thread), line("১০ সারির চওড়া", r.machine.tenRows),
    line("সমস্যা", r.problems), line("কীভাবে ঠিক হলো", r.fixes), line("অন্য কথা", r.notes),
  ].filter(Boolean).join("\n");
}

function Editor({ r, g, n }: { r: ProtoRecord; g: RecordGuide; n: number }) {
  const [msg, setMsg] = useState("");
  const set = (f: Partial<ProtoRecord>) => edit(r.id, () => f);
  const mach = (k: keyof ProtoRecord["machine"], v: string) => edit(r.id, (x) => ({ machine: { ...x.machine, [k]: v } }));
  const add = async (files: FileList | null) => {
    if (!files) return;
    setMsg("");
    for (const f of files) {
      try {
        const id = newId();
        await putPhoto(id, await shrink(f));
        edit(r.id, (x) => ({ photos: [...x.photos, id] }));
      } catch {
        setMsg("একটি ছবি জমা হয়নি। অন্য ছবি দিয়ে দেখুন, অথবা ফোনে জায়গা খালি করুন।");
      }
    }
  };
  return (
    <details open={n === 0} className="rounded-3xl border border-line bg-paper">
      <summary className="flex min-h-16 list-none items-center justify-between gap-3 px-5 py-3">
        <span className="font-head text-lg font-semibold">নমুনা, {bn(r.date)}</span>
        <span className="rounded-lg bg-ink px-2.5 py-1 text-[13px] leading-snug text-paper">আপনার আসল ফল <span lang="en">Actual Prototype Result</span></span>
      </summary>
      <div className="space-y-9 px-5 pb-7 pt-2">
        <div className="max-w-xs"><Field label="তারিখ" type="date" value={r.date} onChange={(e) => set({ date: e.target.value })} /></div>
        <section>
          <h3 className="mb-3 text-xl">কত কর্ড লাগল (মিটার)</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {[...COTTON, ...JUTE, ...TO_BUY].filter((c) => (g.cordM[c] ?? 0) > 0).map((c) => (
              <div key={c} className="border-t-4 pt-3" style={{ borderColor: CORD_HEX[c] }}>
                <Field label={CORD_NAME[c]} hint={`${isNew(g.id) ? "গাইডের" : "হ্যান্ডবুকের"} আন্দাজ ${bn(g.cordM[c]!)} মি`} inputMode="decimal" value={r.cord[c] ?? ""} onChange={(e) => edit(r.id, (x) => ({ cord: { ...x.cord, [c]: e.target.value } }))} />
              </div>
            ))}
          </div>
        </section>
        <div className="max-w-xs"><Field label="মোট সময় (মিনিট)" hint={`${isNew(g.id) ? "গাইডের" : "হ্যান্ডবুকের"} আন্দাজ ${g.hours}`} inputMode="numeric" value={r.minutes} onChange={(e) => set({ minutes: e.target.value })} /></div>
        <section>
          <h3 className="mb-3 text-xl">তৈরি পণ্যের আসল মাপ (সেমি)</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {g.measures.map((m) => <Field key={m.id} label={m.label} hint={`নকশায় ${m.value}`} inputMode="decimal" value={r.dims[m.id] ?? ""} onChange={(e) => edit(r.id, (x) => ({ dims: { ...x.dims, [m.id]: e.target.value } }))} />)}
          </div>
        </section>
        <section>
          <h3 className="mb-1 text-xl">যে সেটিং হাতে পরীক্ষা করেছেন</h3>
          <p className="mb-3 text-[15px] text-soft">শুধু যা নমুনায় কাজ করেছে তা লিখুন।</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="জিগজ্যাগ চওড়া" value={r.machine.zigzag} onChange={(e) => mach("zigzag", e.target.value)} />
            <Field label="সেলাইয়ের ঘর" value={r.machine.stitch} onChange={(e) => mach("stitch", e.target.value)} />
            <Field label="সুচের নম্বর ও ধরন" value={r.machine.needle} onChange={(e) => mach("needle", e.target.value)} />
            <Field label="সুতা" value={r.machine.thread} onChange={(e) => mach("thread", e.target.value)} />
            <Field label="১০ সারির চওড়া (সেমি)" inputMode="decimal" value={r.machine.tenRows} onChange={(e) => mach("tenRows", e.target.value)} />
          </div>
        </section>
        <section className="space-y-4">
          <h3 className="text-xl">যা শিখলেন</h3>
          <Area label="কী সমস্যা হয়েছে" hint="যেমন: ৩০ নম্বর সারিতে দেয়াল বাইরে ছড়িয়েছে" value={r.problems} set={(v) => set({ problems: v })} />
          <Area label="কীভাবে ঠিক করেছেন" hint="যেমন: তলা আরও খাড়া ধরেছি" value={r.fixes} set={(v) => set({ fixes: v })} />
          <Area label="পরের বারের জন্য" hint="যা মনে রাখতে চান" value={r.notes} set={(v) => set({ notes: v })} />
        </section>
        <section>
          <h3 className="mb-3 text-xl">ছবি</h3>
          {r.photos.length > 0 && (
            <ul className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {r.photos.map((id) => <Photo key={id} id={id} onDelete={() => { if (confirm("এই ছবি মুছবেন? আর ফেরত আসবে না।")) { edit(r.id, (x) => ({ photos: x.photos.filter((y) => y !== id) })); void deletePhoto(id).catch(() => {}); } }} />)}
            </ul>
          )}
          <label className={`${second} cursor-pointer focus-within:outline focus-within:outline-3 focus-within:outline-sky-deep`}>
            ছবি যোগ করুন
            <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { void add(e.target.files).then(() => { e.target.value = ""; }); }} />
          </label>
        </section>
        {msg && <p role="status" className="rounded-xl bg-mustard-wash px-4 py-3">{msg}</p>}
        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
          <button type="button" className={second} onClick={() => { const t = asText(r, g); if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => setMsg("লেখা কপি হয়েছে।"), () => setMsg("কপি হয়নি।")); else setMsg("এই ব্রাউজারে কপি করা যায় না।"); }}>লেখা কপি করুন</button>
          <button type="button" className="min-h-12 px-2 text-[15px] text-soft underline underline-offset-4" onClick={() => { if (confirm("এই নমুনার সব লেখা ও ছবি মুছবেন? আর ফেরত আসবে না।")) { r.photos.forEach((p) => void deletePhoto(p).catch(() => {})); update((s) => ({ records: s.records.filter((x) => x.id !== r.id) })); } }}>এই নমুনা মুছুন</button>
        </div>
        <p className="text-[15px] text-soft">লেখা সাথে সাথে এই ফোনে জমা হয়।</p>
      </div>
    </details>
  );
}
export function ProductRecords({ g }: { g: RecordGuide }) {
  const s = useStudio();
  const ready = useReady();
  const list = s.records.filter((r) => r.product === g.id);
  const add = () =>
    update((x) => ({
      records: [{ id: newId(), product: g.id, date: new Date().toLocaleDateString("en-CA"), cord: {}, minutes: "", dims: {}, machine: { zigzag: "", stitch: "", needle: "", thread: "", tenRows: String((isJute(g.id) ? x.tenRowsJute : x.tenRows) || "") }, problems: "", fixes: "", notes: "", photos: [] }, ...x.records],
    }));
  if (!ready) return null;
  return (
    <div className="space-y-4">
      <button type="button" onClick={add} className={`${primary} w-full sm:w-auto`}>{list.length ? "আরেকটি নমুনার রেকর্ড" : "নমুনার রেকর্ড শুরু করুন"}</button>
      {list.map((r, i) => <Editor key={r.id} r={r} g={g} n={i} />)}
    </div>
  );
}
export function RecordList({ items }: { items: { id: string; name: string }[] }) {
  const s = useStudio();
  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-paper">
      {items.map((p) => {
        const n = s.records.filter((r) => r.product === p.id);
        const photo = n.flatMap((r) => r.photos)[0];
        return (
          <li key={p.id}>
            <Link href={`/records/${p.id}`} className="flex min-h-18 items-center gap-4 px-4 py-3 hover:bg-ground">
              <span className="min-w-0 flex-1">
                <span lang="en" className="block font-head text-lg font-semibold leading-tight">{p.name}</span>
                <span className="text-[15px] text-soft">{n.length ? `${bn(n.length)}টি নমুনা, শেষটি ${bn(n[0].date)}` : "এখনো কোনো রেকর্ড নেই"}</span>
                {s.completed[p.id] && <span className="block text-[15px]">পণ্য শেষ: {bn(s.completed[p.id])}</span>}
              </span>
              {photo && <ul className="w-14"><Photo id={photo} /></ul>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
export function Backup() {
  const [msg, setMsg] = useState("");
  const file = useRef<HTMLInputElement>(null);
  const s = useStudio();
  const save = async () => {
    try {
      const photos: Record<string, string> = {};
      for (const id of s.records.flatMap((r) => r.photos)) {
        const d = await getPhoto(id);
        if (d) photos[id] = d;
      }
      const url = URL.createObjectURL(new Blob([JSON.stringify({ app: "cottoncraft", state: s, photos })], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `cottoncraft-${new Date().toLocaleDateString("en-CA")}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setMsg("ফাইল তৈরি হয়েছে। এটি অন্য জায়গায়ও রেখে দিন।");
    } catch {
      setMsg("ফাইল তৈরি হয়নি। আবার চেষ্টা করুন।");
    }
  };
  const load = async (f?: File) => {
    if (!f) return;
    try {
      const x = JSON.parse(await f.text());
      if (x?.app !== "cottoncraft" || !Array.isArray(x.state?.records)) throw 0;
      if (!confirm("এই ফোনের সব টিক ও রেকর্ড ফাইলের লেখা দিয়ে বদলে যাবে। চালাবেন?")) return;
      for (const [id, d] of Object.entries((x.photos ?? {}) as Record<string, unknown>)) if (typeof d === "string" && d.startsWith("data:image/")) await putPhoto(id, d);
      replaceAll(x.state);
      setMsg("সব ফিরে এসেছে।");
    } catch {
      setMsg("এই ফাইল পড়া গেল না। CottonCraft থেকে নামানো ফাইল দিন।");
    }
  };
  return (
    <div>
      <p className="leading-snug">সব রেকর্ড শুধু এই ফোনের এই ব্রাউজারে থাকে। ব্রাউজারের ডেটা মুছলে হারিয়ে যাবে, তাই মাঝে মাঝে ফাইল নামিয়ে রাখুন।</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={save} className={second}>ফাইল নামান</button>
        <button type="button" onClick={() => file.current?.click()} className={second}>ফাইল থেকে ফেরত আনুন</button>
        <input ref={file} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => { void load(e.target.files?.[0]).then(() => { e.target.value = ""; }); }} />
      </div>
      {msg && <p role="status" className="mt-3 rounded-xl bg-mustard-wash px-4 py-3">{msg}</p>}
    </div>
  );
}
