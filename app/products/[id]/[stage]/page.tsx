import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Checklist, Finish } from "@/components/checks";
import { captionOf, Diagram, DrawingSvg, hankOf, WallColours } from "@/components/diagram";
import { Mistakes } from "@/components/mistake";
import { MarkNext, StepList, TenRowsNote } from "@/components/progress";
import { Origin, Palettes } from "@/components/origin";
import { CordColours, PlanFacts } from "@/components/plan";
import { Back, btn, Card, Dot, Figure, H2, List, More, Page, Rows, secondary, Tag } from "@/components/ui";
import { Zoom } from "@/components/zoom";
import { handbook } from "@/content/handbook";
import { productById, products, stageIndex, stages, stepsOf } from "@/content/products";
import type { Product, StageId } from "@/content/types";
import { bn, bnr, cm, CORD_FULL, CORD_HEX, CORD_NAME, JUTE_GRAMS, JUTE_NAME, metres, mustBuy } from "@/lib/bn";
import { colourList, cordRows, cordTotal, wallsOf } from "@/lib/cards";
import { qualityOf, shapeOf } from "@/lib/shape";

export const generateStaticParams = () => products.flatMap((p) => stages.map((s) => ({ id: p.id, stage: s.id })));
export async function generateMetadata({ params }: PageProps<"/products/[id]/[stage]">): Promise<Metadata> {
  const { id, stage } = await params;
  return { title: `${stages[stageIndex(stage)]?.title ?? ""}, ${productById(id)?.name ?? ""}` };
}

function Final({ p }: { p: Product }) {
  const h = handbook[p.id];
  const t = cordTotal(p);
  const CORDS = colourList(p);
  return (
    <>
      <Zoom label={p.name} className="bg-sand">
        <Image src={p.hero.src} alt={`${p.name}, তৈরি অবস্থায়`} width={p.hero.w} height={p.hero.h} preload fetchPriority="high" unoptimized={p.exact} sizes="(min-width: 768px) 700px, 100vw" className="h-auto w-full" />
      </Zoom>
      <p className="mt-2 text-[14px] text-soft">{p.exact ? "আপনার দেওয়া মূল ছবি, হুবহু। এই পণ্যটিই বানানো হবে। ছবিতে চাপ দিলে বড় হবে।" : "৩D নকশার ছবি, বানানো পণ্যের ফটো নয়। ছবিতে চাপ দিলে বড় হবে।"}</p>
      {p.plan && <div className="mt-5 overflow-hidden rounded-2xl border border-line"><CordColours p={p} /></div>}
      <div className="mt-5 space-y-3 text-lg">{p.explain.map((x) => <p key={x}>{x}</p>)}</div>
      {p.plan && <PlanFacts p={p} />}
      <H2>সব দিক থেকে</H2>
      {p.exact && <p className="mb-4 text-[15px] text-soft">মূল ছবিতে শুধু এক দিক দেখা যায়। নিচের ছবিগুলো মাপ বোঝার জন্য আঁকা। আসল চেহারা ওপরের মূল ছবিতে।</p>}
      <div className="grid gap-6 sm:grid-cols-2">{h.views.map((v, i) => <Figure key={v.caption} d={{ k: "view", product: p.id, index: i }} compact lazy />)}</div>
      {p.id === "quartet" && <p className="mt-3 text-[15px] text-soft">গোল ও সমতল বলে সামনে, পেছনে ও পাশে একই দেখায়।</p>}
      {p.origin && <Origin p={p} />}
      <H2>কাছ থেকে</H2>
      <div className="grid gap-6 sm:grid-cols-2">{p.closeUps.map((c) => <figure key={c.step}><Zoom label={c.label} className="bg-sand"><Diagram d={{ k: "frame", product: p.id, step: c.step }} /></Zoom><figcaption className="mt-2 text-[15px] font-medium">{c.label}</figcaption></figure>)}</div>
      <H2>রঙের ভাগ</H2>
      <div className="flex h-10 overflow-hidden rounded-xl border border-ink/40" aria-hidden>{CORDS.filter((c) => t[c]! > 0).map((c) => <span key={c} style={{ width: `${(t[c]! / t.total) * 100}%`, ...((p.material || p.plan) && { background: CORD_HEX[c] }) }} className={{ ivory: "bg-[#f0e8d6]", mustard: "bg-mustard", sky: "bg-sky" }[c as string]} />)}</div>
      <ul className="mt-3 space-y-1.5">{CORDS.filter((c) => t[c]! > 0).map((c) => <li key={c} className="flex items-center gap-2.5"><Dot c={c} />{CORD_FULL[c]}: কর্ডের প্রায় {bn(Math.round((t[c]! / t.total) * 100))}%</li>)}</ul>
      {p.palettes && p.palettes.length > 1 && <Palettes list={p.palettes} />}
      <H2>কী কী আছে</H2>
      <List items={p.features} />
      <H2>তৈরি মাপ</H2>
      <p className="mb-3">{p.size}</p>
      <Tag s="proposed" />
    </>
  );
}

function Size({ p }: { p: Product }) {
  const h = handbook[p.id];
  return (
    <>
      <p>সব মাপ সেন্টিমিটারে। এগুলো নকশার মাপ, এখনো বানিয়ে মাপা হয়নি।</p>
      <div className="mt-3"><Tag s="proposed" /></div>
      <H2>পুরো পণ্যের নকশা</H2>
      <div className="grid gap-6 sm:grid-cols-2">{h.views.slice(0, p.id === "quartet" ? 2 : 4).map((v, i) => <figure key={v.caption}><Zoom label={v.caption} className="bg-sky-wash"><DrawingSvg d={v} title={v.caption} lazy={i > 0} /></Zoom><figcaption className="mt-2 text-[15px] font-medium">{v.caption}</figcaption></figure>)}</div>
      <H2>প্রতিটি অংশের নকশা</H2>
      <div className="grid gap-6 sm:grid-cols-2">{h.parts.map((v, i) => <figure key={v.caption}><Zoom label={v.caption} className="bg-sky-wash"><DrawingSvg d={v} title={captionOf({ k: "part", product: p.id, index: i })} lazy /></Zoom><figcaption className="mt-2 text-[15px] font-medium">{v.caption}</figcaption></figure>)}</div>
      <H2>মাপের তালিকা</H2>
      <table className="w-full"><tbody className="divide-y divide-line border-y border-line">{p.measures.map((m) => <tr key={m.id}><th scope="row" className="py-3 pr-3 text-left font-normal">{m.label}</th><td className="py-3 text-right font-head text-lg font-semibold">{m.value}</td></tr>)}</tbody></table>
      <H2>প্রতিটি মাপ বুঝে নিন</H2>
      <div className="space-y-3">
        {p.measures.map((m, i) => (
          <More key={m.id} open={i === 0} title={<>{m.label}: <span className="font-head text-lg">{m.value}</span></>}>
            <Rows rows={[["এর মানে", m.what], ["কোথায় মাপবেন", m.where], ["কী দিয়ে", m.tool], ["দাগ দেওয়া", m.mark], ["সেলাইয়ের আগে", m.check], ["এই মাপ কেন", m.why]]} />
            <Tag s={m.status} />
          </More>
        ))}
      </div>
      <H2>পাক ও সারি ধরে মাপ</H2>
      <div className="space-y-3">
        {h.rowTables.map((t, i) => (
          <More key={i} title={t.title}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[19rem] text-[15px]">
                <thead><tr className="border-b border-ink/40 text-left">{(t.kind === "base" ? ["পাক", "রঙ", "মাপ (সেমি)", "এই পাকে কর্ড"] : ["সারি", "রঙ", "উচ্চতা", "চারপাশ"]).map((x) => <th key={x} className="py-2 font-medium">{x}</th>)}</tr></thead>
                <tbody>
                  {t.kind === "base"
                    ? t.rows.map((r) => <tr key={r.n} className="border-b border-line"><td className="py-1.5">{bn(r.n)}</td><td>{CORD_NAME[r.cord]}</td><td>{r.length === r.width ? bnr(r.length) : `${bnr(r.length)} × ${bnr(r.width)}`}</td><td>{cm(r.cm)}</td></tr>)
                    : t.rows.map((r) => <tr key={r.n} className="border-b border-line"><td className="py-1.5">{bn(r.n)}</td><td>{CORD_NAME[r.cord]}</td><td>{cm(r.height)}</td><td>{cm(r.around)}</td></tr>)}
                </tbody>
              </table>
            </div>
          </More>
        ))}
      </div>
      <H2>মাপা হলে টিক দিন</H2>
      <p className="mb-3 text-[15px] text-soft">পণ্য বানানোর সময় মেপে মিলিয়ে এখানে ফিরে টিক দিন।</p>
      <Checklist product={p.id} items={p.measures.map((m) => ({ id: `m:${m.id}`, title: `${m.label}: ${m.value}`, detail: m.check }))} />
    </>
  );
}

function CordPlan({ p }: { p: Product }) {
  const h = handbook[p.id];
  const t = cordTotal(p);
  const CORDS = colourList(p);
  const [g0, g1] = p.material ? JUTE_GRAMS : [7, 8];
  const discs = !p.walls.length;
  return (
    <>
      {p.material ? <><p><strong className="font-semibold">উপাদান: {JUTE_NAME}।</strong> এই গাইডে কর্ড মানে এই পাটের দড়ি, কটন কর্ড নয়। রঙ মূল ছবি দেখে ঠিক করা। এখানে সব পরিমাণ আনুমানিক।</p><p className="mt-2 text-[15px] text-soft">নিচের বান্ডিলগুলো রঙ বোঝানোর জন্য আঁকা, আসল দড়ির ছবি নয়। রঙিন দড়ি কেনার আগে ভেজা সাদা কাপড়ে ঘষে দেখুন রঙ ওঠে কি না।</p></> : p.plan ? <><p>৪ মিমি নরম কটন কর্ড, মূল ছবির রঙে। এখানে সব পরিমাণ আনুমানিক।</p><div className="mt-4 overflow-hidden rounded-2xl border border-line"><CordColours p={p} /></div><p className="mt-3 text-[15px] text-soft">নিচের বান্ডিলগুলো রঙ বোঝানোর জন্য আঁকা। পর্দায় রঙ একটু আলাদা দেখাতে পারে, তাই কেনার সময় মূল ছবি পাশে রেখে মিলান।</p></> : <p>শুধু তিন রঙের ৪ মিমি নরম কটন কর্ড। এখানে সব পরিমাণ আনুমানিক।</p>}
      <div className="mt-3"><Tag s="estimated" /></div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {CORDS.filter((c) => t[c]! > 0).map((c) => (
          <li key={c} className="overflow-hidden rounded-2xl border border-line bg-paper">
            <Image src={hankOf(c)} alt={`${CORD_NAME[c]} কর্ড`} width={400} height={300} unoptimized loading="eager" className="aspect-[2/1] w-full object-cover sm:aspect-[4/3]" />
            <div className="p-4"><p className="leading-snug">{CORD_FULL[c]}</p>{mustBuy(c) && <p className="text-[15px] font-medium text-mustard-deep">কিনতে হবে</p>}<p className="font-head text-[27px] font-semibold leading-tight">{metres(t[c]!)}</p></div>
          </li>
        ))}
      </ul>
      <H2>কোন রঙ কোথায়</H2>
      <div className="grid gap-6 sm:grid-cols-2">
        {(discs ? p.components.map((c) => ({ label: p.id === "quartet" ? `${c.nameBn}: ${c.dims[2]}` : `${c.nameBn}${c.count ? `, ${c.count}` : ""}`, d: c.preview })) : [{ label: p.id === "trio" ? "নীল পাত্রের তলা। অন্য দুটির তলাও একই মাপের, নিজের রঙে।" : p.baseName ?? "তলা", d: { k: "coil" as const, base: p.base!, from: 1, to: p.base!.turns } }]).map((x) => (
          <figure key={x.label}><Zoom label={x.label} className="bg-sky-wash"><Diagram d={x.d} /></Zoom><figcaption className="mt-2 text-[15px] font-medium">{x.label}</figcaption></figure>
        ))}
        {p.walls.map((w) => <figure key={w.label}><Zoom label={`${w.label}: রঙ ও সারি`} className="bg-sky-wash"><WallColours wall={w.spec} /></Zoom><figcaption className="mt-2 text-[15px] font-medium">{w.label}: রঙ ও সারির নম্বর</figcaption></figure>)}
      </div>
      <H2>কোনটি আগে নেবেন</H2>
      <ol className="space-y-3">{p.cordOrder.map((x, i) => <li key={x} className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-[15px]">{bn(i + 1)}</span><span className="pt-0.5">{x}</span></li>)}</ol>
      <H2>অংশ ধরে কর্ড (মিটার)</H2>
      <div className="overflow-x-auto">
        <table className={p.material || p.plan ? "w-full min-w-[20rem] [&_:is(td,th)+:is(td,th)]:pl-2.5 [&_td+td]:whitespace-nowrap" : "w-full min-w-[20rem]"}>
          <thead><tr className="border-b border-ink/40 text-[15px]"><th className="py-2 text-left font-medium">অংশ</th>{CORDS.map((c) => <th key={c} className="py-2 text-right font-medium">{CORD_NAME[c]}</th>)}<th className="py-2 text-right font-medium">মোট</th>{p.exact && <th className="py-2 text-right font-medium">ওজন (গ্রাম)</th>}</tr></thead>
          <tbody>{cordRows(p).map((r) => <tr key={r.part} className={`border-b border-line ${r.part.startsWith("মোট") ? "font-semibold" : ""}`}><td className="py-2 pr-2 leading-snug">{r.part.replace(", ESTIMATED", " (আনুমানিক)")}</td>{CORDS.map((c) => <td key={c} className="py-2 text-right">{bnr(r[c] ?? 0)}</td>)}<td className="py-2 text-right">{bnr(r.total)}</td>{p.exact && <td className="py-2 pl-2 text-right">{bn(Math.round(r.total * g0))}–{bn(Math.round(r.total * g1))}</td>}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-[15px] text-soft">কর্ডের মোট ওজন আনুমানিক {p.weight}। {p.material && "পাটের দড়ি প্রতি মিটার ৯ থেকে ১২ গ্রাম ধরা, দোকানের লেখা ওজন দেখে। নিজের ১০ মিটার মেপে নিন। "}{discs && p.origin ? "প্রতিটি অংশের কর্ড আলাদা।" : <>একই রঙের তলা ও দেয়াল একটানা চলে, তাই এগুলোর জন্য আলাদা করে কাটবেন না। হ্যান্ডেল, স্ট্র্যাপ ও ফ্ল্যাপের কর্ড আলাদা।</>}</p>
      {p.plan && <><H2>হিসাবে যা ধরা হয়েছে</H2><List items={p.plan.assumptions} /></>}
      <H2>জিনিসপত্র গুছিয়ে নিন</H2>
      <Checklist
        product={p.id}
        items={[
          ...CORDS.filter((c) => t[c]! > 0).map((c) => ({ id: `t:${c}`, title: `${CORD_NAME[c]} ${p.material ? "পাটের দড়ি" : "কর্ড"} ${metres(t[c]!)}` })),
          { id: "t:thread", title: `শক্ত পলিয়েস্টার সুতা, প্রায় ${bn(h.threadM)} মি`, detail: "উপর ও নিচে একই সুতা। পরিমাণ আনুমানিক।" },
          p.material ? { id: "t:needle", title: "দুই বা তিন মাপের মোটা কাপড়ের সুচ", detail: "কোনটি পাটের দড়িতে চলবে, তা নমুনায় পরীক্ষা করে ঠিক হবে" } : { id: "t:needle", title: "৯০ বা ১০০ নম্বর সুচ", detail: "আপনার মেশিনের সুচের ধরন মিলিয়ে, আগে নমুনায় পরীক্ষা করুন" },
          { id: "t:cut", title: "ধারালো কাঁচি, পিন, টেপ" },
          { id: "t:measure", title: "ফিতা, স্কেল, কলম" },
          ...(p.tools ?? []).map((x) => ({ ...x, id: `t:${x.id}` })),
          ...(p.id === "trio" ? [{ id: "t:hand", title: "মোটা হাতের সুচ", detail: "তিন পাত্র জোড়ার জন্য" }] : []),
          ...(["harbour", "skyline", "cloud", "sky"].includes(p.id) ? [{ id: "t:paper", title: "কাগজ", detail: p.id === "sky" ? "ফ্ল্যাপের ছাঁচের জন্য" : "হ্যান্ডেলের ছাঁচের জন্য" }] : []),
        ]}
      />
      <H2>জট এড়াবেন যেভাবে</H2>
      <List items={["প্রতি রঙ আলাদা ঝুড়িতে রাখুন, একসাথে নয়।", "কর্ড মেশিনের ডান পাশে রাখুন, ফুট পর্যন্ত ঢিলা।", "রঙ বদলের পর আগের রঙের কর্ড সরিয়ে রাখুন, যেন পায়ে বা মেশিনে না জড়ায়।"]} />
    </>
  );
}

const INTRO: Partial<Record<StageId, string>> = {
  machine: "আসল কাজে হাত দেওয়ার আগে মেশিন এই কর্ড সামলাতে পারে কি না জেনে নিন। অন্য পণ্যের সময় করে থাকলে শুধু টিক দিয়ে এগিয়ে যান।",
  technique: "ছোট টুকরায় হাত পাকান। ভুল হলে এখানেই হোক। আগে করে থাকলে টিক দিয়ে এগিয়ে যান।",
  finishing: "সেলাই শেষ, এবার পরিষ্কার ও সুন্দর করার পালা।",
};

export default async function Stage({ params }: PageProps<"/products/[id]/[stage]">) {
  const { id, stage } = await params;
  const p = productById(id);
  const i = stageIndex(stage);
  if (!p || i < 0) notFound();
  const s = stages[i];
  const steps = stepsOf(p, s.id);
  const list = <StepList product={p.id} steps={steps.map(({ id: x, title }) => ({ id: x, title }))} />;
  const ids = [...new Set(steps.flatMap((x) => x.mistakes ?? []))];
  const next = stages[i + 1];
  const prev = stages[i - 1];
  return (
    <Page cord={p.material}>
      <Back href={`/products/${p.id}`}>{p.name}</Back>
      <p className="mt-2 text-soft">পর্ব {bn(i + 1)}/{bn(stages.length)}</p>
      <h1 className="text-[32px]">{s.title}</h1>
      <div className="mt-5">
        {s.id === "final" && <Final p={p} />}
        {s.id === "size" && <Size p={p} />}
        {s.id === "cord" && (
          <>
            <CordPlan p={p} />
            <H2>কর্ড প্রস্তুতির ধাপ</H2>
            {list}
          </>
        )}
        {(s.id === "machine" || s.id === "technique" || s.id === "finishing") && (
          <>
            <p className="mb-5">{p.material && s.id === "machine" ? "পাটের দড়ি কটনের চেয়ে শক্ত ও খসখসে। তাই কটন কর্ডে যা কাজ করেছে, এখানে তা ধরে নেবেন না। মেশিনের ফাঁকা জায়গা, সুচ, সুতা, টান ও সেলাইয়ের ঘর, সব পাটের নমুনায় আবার পরীক্ষা করুন।" : INTRO[s.id]}</p>
            {s.id === "machine" && (
              <div className="mb-6 grid gap-6 sm:grid-cols-2">
                <Figure d={{ k: "symbol", id: "cords" }} />
                {!p.material && <Figure d={{ k: "symbol", id: "cut" }} />}
              </div>
            )}
            {s.id !== "finishing" && <div className="mb-5"><Tag s="prototype" /></div>}
            {list}
          </>
        )}
        {s.id === "components" && (
          <>
            <p className="mb-5">{p.components.length === 1 ? "একটি অংশ" : `${bn(p.components.length)}টি অংশ`}, এই ক্রমে বানাবেন। একটি অংশ শেষ করে পরেরটি ধরুন।</p>
            <div className="mb-5 flex flex-wrap gap-2"><Tag s="proposed" /><Tag s="estimated" /></div>
            <TenRowsNote product={p.id} base={p.material && (p.baseName ?? "তলা")} turns={p.base?.turns} walls={wallsOf(p)} />
            <ol className="mt-5 space-y-4">
              {p.components.map((c, n) => (
                <li key={c.id}>
                  <Link href={`/products/${p.id}/parts/${c.id}`} className="grid grid-cols-[6.5rem_1fr] items-center gap-4 rounded-2xl border border-line bg-paper p-3 pr-5 hover:bg-ground sm:grid-cols-[9rem_1fr]">
                    <span className="grid h-24 place-items-center overflow-hidden rounded-xl bg-sky-wash p-1 sm:h-28 [&_svg]:max-h-full"><Diagram d={c.preview} lazy={n > 2} /></span>
                    <span>
                      <span className="block text-[15px] text-soft">অংশ {bn(n + 1)}</span>
                      <span className="block font-head text-xl font-semibold leading-tight">{c.nameBn}{c.count ? `, ${c.count}` : ""}</span>
                      <span className="mt-1 block text-[15px] leading-snug">প্রস্তাবিত: {c.dims.slice(0, 2).join(", ")}</span>
                      <span className="mt-1.5 flex gap-1.5">{c.cords.map((x) => <Dot key={x.cord} c={x.cord} />)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </>
        )}
        {s.id === "assembly" && (
          <>
            <p className="mb-5 text-lg">{p.assemblyNote}</p>
            {list}
          </>
        )}
        {s.id === "quality" && (
          <>
            <p className="mb-5">পণ্যটি সামনে রেখে এক এক করে দেখুন। ঠিক থাকলে টিক দিন।</p>
            <div className="mb-5 flex flex-wrap gap-2"><Tag s="proposed" /><Tag s="estimated" /></div>
            <p className="mb-5 text-[15px] text-soft">এখানের সব মাপ প্রস্তাবিত। পণ্যটি এখনো বানিয়ে মাপা হয়নি, তাই একটু কমবেশি হতে পারে।</p>
            {p.exact && (
              <dl className="mb-6 divide-y divide-line rounded-2xl border border-line bg-paper px-5">
                {([["proposed", "আকার ও নকশার মাপ", "মূল ছবি দেখে আমাদের ঠিক করা। ছবিতে মাপ লেখা নেই।"], ["estimated", "কর্ড, ওজন, সুতা ও সময়", "হিসাব করে বের করা, মেপে নয়।"], ["prototype", "সেলাই ও জোড়ার পদ্ধতি", "এখনো বানিয়ে দেখা হয়নি। আগে নমুনা বানান।"], ["tested", "বানিয়ে পরীক্ষা করা ফল", "এখনো একটিও নেই। প্রথমটি বানিয়ে রেকর্ডে লিখলে এখানে মেলাতে পারবেন।"]] as const).map(([k, title, text]) => (
                  <div key={k} className="py-3"><dt className="flex flex-wrap items-center gap-2 font-medium">{title}<Tag s={k} /></dt><dd className="mt-1 text-[15px] leading-snug text-soft">{text}</dd></div>
                ))}
              </dl>
            )}
            <Checklist product={p.id} items={qualityOf(p)} />
            <Finish shape={shapeOf(p)} />
          </>
        )}
      </div>
      {ids.length > 0 && s.id !== "components" && (
        <>
          <H2>এই পর্বে যে ভুল হতে পারে</H2>
          <Mistakes ids={ids} />
        </>
      )}
      {s.id === "quality" && (
        <Card className="mt-8">
          <p className="mb-2 font-medium">না মিললে</p>
          <Link href="/knowledge#mistakes" className="underline underline-offset-4">সব ভুল ও সমাধান দেখুন</Link>
        </Card>
      )}
      <nav aria-label="পর্ব বদলান" className="mt-12 grid gap-3 border-t border-line pt-6">
        {(s.id === "final" || s.id === "size") && next ? (
          <MarkNext product={p.id} stage={s.id} href={`/products/${p.id}/${next.id}`}>{`বুঝেছি, এবার ${next.title}`}</MarkNext>
        ) : next ? (
          <Link href={`/products/${p.id}/${next.id}`} className={secondary}>পরের পর্ব: {next.title}</Link>
        ) : null}
        {prev && <Link href={`/products/${p.id}/${prev.id}`} className={`${btn} text-soft`}>আগের পর্ব: {prev.title}</Link>}
      </nav>
    </Page>
  );
}
