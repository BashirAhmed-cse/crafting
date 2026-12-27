import type { Metadata } from "next";
import { CordCalculator, MeasureCalculator, RowAdjust } from "@/components/tools";
import { Back, Card, H2, Page, Tag } from "@/components/ui";
import { toolProducts } from "@/lib/cards";

export const metadata: Metadata = { title: "হিসাব" };
export default function Tools() {
  return (
    <Page>
      <Back href="/workshop">কাজ</Back>
      <h1 className="mt-1 text-[32px]">হিসাব</h1>
      <H2 id="cord">কত কর্ড লাগবে</H2>
      <div className="mb-4"><Tag s="estimated" /></div>
      <Card><CordCalculator items={toolProducts} /></Card>
      <H2 id="measure">মাপ, পাক ও সারি</H2>
      <Card><MeasureCalculator /></Card>
      <H2 id="rows">১০ সারি ৪.০ সেমি না হলে</H2>
      <RowAdjust items={toolProducts} />
    </Page>
  );
}
