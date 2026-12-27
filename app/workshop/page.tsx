import type { Metadata } from "next";
import Link from "next/link";
import { Ongoing } from "@/components/library";
import { TenRows } from "@/components/progress";
import { H2, Page, secondary } from "@/components/ui";
import { cards } from "@/lib/cards";

export const metadata: Metadata = { title: "কাজ" };
export default function Workshop() {
  return (
    <Page>
      <h1 className="text-[32px]">আপনার কাজ</h1>
      <p className="mb-5 mt-1">যেখানে থেমেছিলেন, ঠিক সেই ধাপ খুলবে।</p>
      <Ongoing items={cards} empty="এখনো কোনো কাজ শুরু হয়নি।" />
      <H2>মেশিনের মাপ</H2>
      <p className="mb-4">২০ সেমির ১০ সারি পাশাপাশি সেলাই করে চওড়া মাপুন। সব পণ্যের পাক ও সারি এই মাপের ওপর দাঁড়িয়ে।</p>
      <TenRows />
      <H2>হিসাব</H2>
      <div className="grid gap-3 sm:grid-cols-2">
        <Link href="/tools#cord" className={secondary}>কত কর্ড লাগবে</Link>
        <Link href="/tools#measure" className={secondary}>মাপ থেকে পাক ও সারি</Link>
      </div>
    </Page>
  );
}
