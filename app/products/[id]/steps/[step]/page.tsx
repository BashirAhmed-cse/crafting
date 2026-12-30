import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Checklist } from "@/components/checks";
import { MistakeBody } from "@/components/mistake";
import { DoneMark, Pictures, PlayerBar, PlayerTop, Sheet, ViewDiagram } from "@/components/player";
import { TenRows, TenRowsNote } from "@/components/progress";
import { Dot, Figure, Rows, Tag } from "@/components/ui";
import { mistakes } from "@/content/mistakes";
import { topicById } from "@/content/knowledge";
import { productById, products, stageIndex, stages } from "@/content/products";
import { bn, JUTE_NAME } from "@/lib/bn";
import { wallsOf } from "@/lib/cards";
import { shapeOf } from "@/lib/shape";

export const generateStaticParams = () => products.flatMap((p) => p.steps.map((s) => ({ id: p.id, step: s.id })));
export async function generateMetadata({ params }: PageProps<"/products/[id]/steps/[step]">): Promise<Metadata> {
  const { id, step } = await params;
  const p = productById(id);
  return { title: `${p?.steps.find((s) => s.id === step)?.title ?? ""}, ${p?.name ?? ""}` };
}
export default async function StepPage({ params }: PageProps<"/products/[id]/steps/[step]">) {
  const { id, step } = await params;
  const p = productById(id);
  const i = p?.steps.findIndex((s) => s.id === step) ?? -1;
  if (!p || i < 0) notFound();
  const s = p.steps[i];
  const part = p.components.find((c) => c.id === s.part);
  const stage = stages[stageIndex(s.stage)];
  const prev = i ? `/products/${p.id}/steps/${p.steps[i - 1].id}` : `/products/${p.id}/size`;
  const next = i + 1 < p.steps.length ? `/products/${p.id}/steps/${p.steps[i + 1].id}` : `/products/${p.id}/quality`;
  const topic = s.topic && topicById(s.topic);
  const shape = shapeOf(p);
  // Colour-change steps give the size inside the instruction instead of in the list below.
  const sized = !!s.dims?.length || (!["machine", "technique"].includes(s.stage) && [s.title, ...s.action, s.result].some((x) => /[০-৯]\s*সেমি/.test(x)));
  const labels = [...(sized ? ["proposed" as const] : []), ...(s.needs?.some((x) => x.cord) ? ["estimated" as const] : [])];
  const counted = s.part && /grow-|rows-/.test(s.id) && p.id + s.part !== "skyflap";
  return (
    <>
      <PlayerTop shape={{ ...shape, steps: shape.steps.map((x) => ({ ...x, title: "" })) }} step={s.id} index={i} stage={part ? `${stage.title}: ${part.nameBn}` : stage.title} />
      <main data-cord={p.material} className="mx-auto grid max-w-5xl gap-6 px-5 pb-36 pt-5 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:pt-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-medium text-mustard-deep">ধাপ {bn(i + 1)}</p>
          <h1 className="mb-4 text-[27px]">{s.title}</h1>
          <Pictures id="diagram">{s.diagrams.map((d, n) => <Figure key={n} d={d} />)}</Pictures>
        </div>
        <div>
          <h2 className="mb-3 text-xl">কী করবেন</h2>
          <ol className="space-y-3 text-[19px] leading-normal">
            {s.action.map((a, n) => (
              <li key={a} className="flex gap-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-base">{bn(n + 1)}</span>
                <span>{a}</span>
              </li>
            ))}
          </ol>
          {s.id === "machine-ten" && <div className="mt-6"><TenRows jute={!!p.material} /></div>}
          {p.material && <p className="mt-6 text-[15px] text-soft">উপাদান: {JUTE_NAME}। এই গাইডে কর্ড মানে পাটের দড়ি, কটন কর্ড নয়।</p>}
          {s.needs && <ul className="mt-6 flex flex-wrap gap-2" aria-label="যা লাগবে">{s.needs.map((x) => <li key={x.text} className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3.5 py-2 leading-snug">{x.cord && <Dot c={x.cord} />}{x.text}</li>)}</ul>}
          {s.warning && <p className="mt-6 rounded-2xl border border-mustard bg-mustard-wash px-5 py-4 leading-snug"><strong className="font-semibold">জরুরি: </strong>{s.warning}</p>}
          {counted && <div className="mt-4"><TenRowsNote product={p.id} base={p.material && part?.nameBn} turns={s.id.includes("grow-") ? (part?.disc ?? p.base)?.turns : undefined} walls={s.id.includes("rows-") ? wallsOf(p).filter((w) => p.id !== "trio" || w.label === part?.nameBn) : []} /></div>}
          {labels.length > 0 && <div className="mt-6 flex flex-wrap gap-2">{labels.map((x) => <Tag key={x} s={x} />)}</div>}
          <div className="mt-6">
            <Rows rows={[["বানাচ্ছেন", s.making], ["প্রস্তাবিত মাপ", s.dims?.map((d) => <span key={d} className="block">{d}</span>)], ["কতবার", s.count], ["কোথা থেকে শুরু", s.start], ["কর্ড কোথায়", s.cord], ["সুচ কোথায়", s.needle], ["কোন দিকে", s.direction], ["ধরবেন যেভাবে", s.hold], ["খেয়াল রাখুন", s.look], ["শেষে যেমন হবে", <strong key="r" className="font-medium">{s.result}</strong>]]} />
          </div>
          {p.origin && (
            <div className="mt-8">
              <h2 className="mb-3 text-xl">এগোনোর আগে মিলিয়ে নিন</h2>
              <Checklist product={p.id} items={[{ id: `s:${s.id}:r`, title: s.result }, ...(s.dims?.some((d) => !s.result.includes(d)) ? [{ id: `s:${s.id}:d`, title: "প্রস্তাবিত মাপের সাথে মিলেছে", detail: s.dims.join(", ") }] : []), { id: `s:${s.id}:l`, title: "এটি দেখেছি", detail: s.look }]} />
            </div>
          )}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <ViewDiagram />
            <Sheet label="জরুরি কথা" title="জরুরি কথা">
              <div className="space-y-4">
                {s.warning && <p>{s.warning}</p>}
                <p><span className="font-medium">খেয়াল রাখুন:</span> {s.look}</p>
                <p><span className="font-medium">নিরাপত্তা:</span> আঙুল সুচ থেকে ৩ সেমি দূরে রাখুন। পিন আগে খুলুন।</p>
                <Tag s={s.status} />
                <p className="text-[15px] text-soft">{p.material ? "৪ মিমি পাটের দড়ির জন্য আমাদের প্রস্তাবিত নিয়ম। পাট কটনের চেয়ে শক্ত, তাই কটন গাইডের সেটিং বা ফল এখানে ধরা হয়নি। এখনো বানিয়ে পরীক্ষা হয়নি।" : p.origin && !["machine", "technique"].includes(s.stage) ? "হ্যান্ডবুকের সাধারণ সেলাইয়ের নিয়ম এই পণ্যের প্রস্তাবিত মাপে সাজানো। পণ্যটি হ্যান্ডবুকে নেই এবং এখনো বানিয়ে পরীক্ষা হয়নি।" : s.extra ? "এই ধাপ হ্যান্ডবুকে নেই, আমাদের যোগ করা।" : s.source ? `হ্যান্ডবুকের ${p.name} গাইডের ${bn(s.source)} নম্বর ধাপ থেকে।` : "হ্যান্ডবুকের মেশিন ও অনুশীলন অধ্যায় থেকে।"}</p>
              </div>
            </Sheet>
            {!!s.mistakes?.length && (
              <Sheet label={`সাধারণ ভুল (${bn(s.mistakes.length)})`} title="সাধারণ ভুল ও সমাধান">
                <div className="space-y-9">{s.mistakes.map((m) => <section key={m}><h3 className="mb-1 text-lg">{mistakes[m].name}</h3><MistakeBody id={m} /></section>)}</div>
              </Sheet>
            )}
            {topic && <Link href={`/knowledge/${topic.id}`} className="grid min-h-13 place-items-center rounded-xl border border-ink/25 bg-paper px-4 py-2 text-center leading-tight">শিখুন: {topic.title}</Link>}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3"><DoneMark product={p.id} step={s.id} /><Tag s={s.status} /></div>
        </div>
      </main>
      <PlayerBar product={p.id} step={s.id} prev={prev} next={next} />
    </>
  );
}
