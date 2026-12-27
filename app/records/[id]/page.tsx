import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SaveWarning } from "@/components/progress";
import { ProductRecords } from "@/components/records";
import { Back, Page } from "@/components/ui";
import { productById, products } from "@/content/products";
import { cordTotal } from "@/lib/cards";

export const generateStaticParams = () => products.map((p) => ({ id: p.id }));
export async function generateMetadata({ params }: PageProps<"/records/[id]">): Promise<Metadata> {
  return { title: `রেকর্ড, ${productById((await params).id)?.name ?? ""}` };
}
export default async function ProductRecord({ params }: PageProps<"/records/[id]">) {
  const p = productById((await params).id);
  if (!p) notFound();
  const { ivory, mustard, sky, total } = cordTotal(p);
  return (
    <Page>
      <Back href="/records">সব রেকর্ড</Back>
      <h1 lang="en" className="mt-1 text-[32px]">{p.name}</h1>
      <p className="mb-6 mt-1">প্রতিবার বানানোর আলাদা রেকর্ড। শুধু নিজে মেপে লিখুন, আন্দাজ নয়।</p>
      <SaveWarning />
      <ProductRecords g={{ id: p.id, name: p.name, cordM: { ivory, mustard, sky }, total, hours: p.hours, measures: p.measures.filter((m) => m.status === "proposed" && m.value.endsWith("সেমি")).map(({ id, label, value }) => ({ id, label, value })) }} />
    </Page>
  );
}
