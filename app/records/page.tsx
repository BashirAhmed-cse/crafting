import type { Metadata } from "next";
import { SaveWarning } from "@/components/progress";
import { Backup, RecordList } from "@/components/records";
import { Card, H2, Page } from "@/components/ui";
import { products } from "@/content/products";

export const metadata: Metadata = { title: "রেকর্ড" };
export default function Records() {
  return (
    <Page>
      <h1 className="text-[32px]">আপনার রেকর্ড</h1>
      <p className="mb-6 mt-1">বানানোর পর আসল মাপ, কর্ড, সময় ও ছবি এখানে রাখুন। হ্যান্ডবুকের আন্দাজের সাথে এগুলো মেশে না।</p>
      <SaveWarning />
      <RecordList items={products.map(({ id, name }) => ({ id, name }))} />
      <H2>ব্যাকআপ</H2>
      <Card><Backup /></Card>
    </Page>
  );
}
