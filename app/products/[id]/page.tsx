import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProgressBar, Restart, SaveWarning, StartButton, Timeline } from "@/components/progress";
import { orderText, CordColours, TestTags } from "@/components/plan";
import { Back, H2, List, Page, Rows, Tag } from "@/components/ui";
import { handbook } from "@/content/handbook";
import { productById, products, stages } from "@/content/products";
import { JUTE_NAME, metres } from "@/lib/bn";
import { shapeOf } from "@/lib/shape";

export const generateStaticParams = () => products.map((p) => ({ id: p.id }));
export async function generateMetadata({ params }: PageProps<"/products/[id]">): Promise<Metadata> {
  return { title: productById((await params).id)?.name };
}
export default async function Workspace({ params }: PageProps<"/products/[id]">) {
  const p = productById((await params).id);
  if (!p) notFound();
  const shape = shapeOf(p);
  return (
    <Page wide>
      <Back href="/products">সব পণ্য</Back>
      <SaveWarning />
      <div className="mt-2 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <div className="-mx-5 overflow-hidden bg-sand sm:mx-0 sm:rounded-3xl lg:sticky lg:top-8">
            <Image src={p.hero.src} alt={`${p.name}: ${p.kind}`} width={p.hero.w} height={p.hero.h} preload fetchPriority="high" unoptimized={p.exact} sizes="(min-width: 1024px) 480px, 100vw" className="h-auto w-full" />
            {p.plan && <CordColours p={p} />}
          </div>
        </div>
        <div>
          <p className="text-soft">{p.kind}, বানানোর গাইড</p>
          <h1 lang="en" className="text-[34px] leading-tight">{p.name}</h1>
          <p className="mt-2">{p.short}</p>
          <div className="my-6"><ProgressBar shape={shape} /></div>
          <StartButton shape={shape} />
          <div className="mt-6">
            <Rows rows={[...(p.material ? [["উপাদান", JUTE_NAME] as [string, string]] : []), ["নকশার মাপ", <span key="s" className="flex flex-wrap items-center gap-2">{p.size}<Tag s="proposed" /></span>], ["কর্ড", <span key="c" className="flex flex-wrap items-center gap-2">{metres(p.cordM)}<Tag s="estimated" /></span>], ["কঠিনতা", p.difficulty], ["সময়", `আনুমানিক ${p.hours}`], ["ওজন", `আনুমানিক ${p.weight}`], ["বানানো যাবে?", p.feasible], ["আগে পরীক্ষা", p.plan && <TestTags key="t" p={p} />], ["কোনটির পরে", p.plan && orderText(p)]]} />
          </div>
          <H2>শুরু থেকে শেষ, ৯টি পর্ব</H2>
          <Timeline shape={shape} stages={stages} />
          <H2>যা এখনো পরীক্ষা হয়নি</H2>
          <div className="rounded-2xl border border-mustard bg-mustard-wash p-5">
            <Tag s="prototype" />
            <div className="mt-3"><List items={handbook[p.id].unsure} /></div>
          </div>
          <div className="mt-8 flex flex-col items-start gap-1">
            <Link href={`/records/${p.id}`} className="inline-flex min-h-12 items-center underline underline-offset-4">এই পণ্যের রেকর্ড ও ছবি</Link>
            <Restart product={p.id} name={p.name} />
          </div>
        </div>
      </div>
    </Page>
  );
}
