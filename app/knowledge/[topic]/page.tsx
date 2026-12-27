import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mistakes } from "@/components/mistake";
import { ReturnToStep } from "@/components/progress";
import { Back, Figure, H2, List, Page, secondary, Tag } from "@/components/ui";
import { topicById, topics } from "@/content/knowledge";
import { products } from "@/content/products";
import { bn } from "@/lib/bn";

const names = Object.fromEntries(products.map((p) => [p.id, p.name]));
export const generateStaticParams = () => topics.map((t) => ({ topic: t.id }));
export async function generateMetadata({ params }: PageProps<"/knowledge/[topic]">): Promise<Metadata> {
  return { title: topicById((await params).topic)?.title };
}
export default async function TopicPage({ params }: PageProps<"/knowledge/[topic]">) {
  const t = topicById((await params).topic);
  if (!t) notFound();
  const next = topics[(topics.indexOf(t) + 1) % topics.length];
  return (
    <Page>
      <Back href="/knowledge">সব কৌশল</Back>
      <p lang="en" className="mt-2 text-soft">{t.en}</p>
      <h1 className="mb-3 text-[32px]">{t.title}</h1>
      <p className="mb-6 text-lg">{t.intro}</p>
      <ReturnToStep names={names} />
      {t.sections.map((s) => (
        <section key={s.title}>
          <H2>{s.title}</H2>
          <div className={`mb-5 grid gap-5 ${s.diagrams.length > 1 ? "sm:grid-cols-2" : ""}`}>{s.diagrams.map((d, i) => <Figure key={i} d={d} />)}</div>
          <ol className="space-y-3 text-lg leading-normal">{s.steps.map((x, i) => <li key={x} className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-base">{bn(i + 1)}</span><span>{x}</span></li>)}</ol>
          {s.note && <p className="mt-4 rounded-2xl border border-mustard bg-mustard-wash px-5 py-4 leading-snug">{s.note}</p>}
          <div className="mt-4"><Tag s={s.status} /></div>
        </section>
      ))}
      {t.practice && <><H2>অনুশীলন</H2><List items={t.practice} /></>}
      <H2>যে ভুল হতে পারে</H2>
      <Mistakes ids={t.mistakes} />
      <Link href={`/knowledge/${next.id}`} className={`${secondary} mt-10 w-full`}>পরের কৌশল: {next.title}</Link>
    </Page>
  );
}
