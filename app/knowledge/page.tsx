import type { Metadata } from "next";
import Link from "next/link";
import { Diagram } from "@/components/diagram";
import { Mistakes } from "@/components/mistake";
import { ReturnToStep } from "@/components/progress";
import { H2, Page } from "@/components/ui";
import { topics } from "@/content/knowledge";
import { allMistakes } from "@/content/mistakes";
import { products } from "@/content/products";

export const metadata: Metadata = { title: "শেখা" };
const names = Object.fromEntries(products.map((p) => [p.id, p.name]));
export default function Knowledge() {
  return (
    <Page wide>
      <h1 className="text-[32px]">কৌশল শিখুন</h1>
      <p className="mb-6 mt-1">যেকোনো পণ্যে এই কাজগুলো বারবার আসে। আটকে গেলে এখানে দেখে আবার নিজের ধাপে ফিরুন।</p>
      <ReturnToStep names={names} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((t) => (
          <li key={t.id}>
            <Link href={`/knowledge/${t.id}`} className="grid h-full grid-cols-[7rem_1fr] items-center gap-4 rounded-2xl border border-line bg-paper p-3 pr-4 hover:bg-ground">
              <span className="grid h-22 place-items-center overflow-hidden rounded-xl bg-sky-wash"><Diagram d={t.sections[0].diagrams[0]} /></span>
              <span>
                <span className="block font-head text-lg font-semibold leading-tight">{t.title}</span>
                <span lang="en" className="block text-[13px] text-soft">{t.en}</span>
                <span className="mt-1 block text-[15px] leading-snug">{t.short}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <H2 id="mistakes">সব ভুল ও সমাধান</H2>
      <div className="max-w-3xl"><Mistakes ids={allMistakes.map((m) => m.id)} /></div>
    </Page>
  );
}
