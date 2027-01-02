import type { Product, TestKind } from "@/content/types";
import { colourList } from "@/lib/cards";
import { bn, CORD_NAME, mustBuy } from "@/lib/bn";
import { Dot, H2, Rows } from "./ui";

/** How ready a design is for a first prototype, in the owner's five groups. */
export const TEST: Record<TestKind, { bn: string; en: string }> = {
  ready: { bn: "প্রথম প্রোটোটাইপের জন্য উপযুক্ত", en: "Suitable for initial prototype" },
  sample: { bn: "আগে ছোট নমুনা বানাতে হবে", en: "Requires a small construction test" },
  machine: { bn: "মেশিনে জায়গা হয় কি না আগে দেখতে হবে", en: "Requires machine-access testing" },
  load: { bn: "ওজন ও আকার ধরে রাখার পরীক্ষা লাগবে", en: "Requires structural/load testing" },
  method: { bn: "নতুন পদ্ধতি, এখনো যাচাই হয়নি", en: "Requires a different or unverified construction method" },
};
export const TestTags = ({ p }: { p: Product }) => (
  <span className="flex flex-wrap gap-2">
    {p.plan!.tests.map((t) => (
      <span key={t} className={`rounded-lg border px-2.5 py-1 text-[14px] leading-snug ${t === "ready" ? "border-sky bg-sky-wash text-sky-deep" : "border-mustard bg-mustard-wash text-mustard-deep"}`}>
        <span className="block font-medium">{TEST[t].bn}</span>
        <span lang="en" className="block text-[12px]">{TEST[t].en}</span>
      </span>
    ))}
  </span>
);
export const orderText = (p: Product) => `নতুন ${bn(p.plan!.of)}টির মধ্যে ${bn(p.plan!.order)} নম্বরে বানান। ${p.plan!.orderWhy}`;
export function PlanFacts({ p }: { p: Product }) {
  return (
    <>
      <H2>কাজ ও পরীক্ষা</H2>
      <Rows rows={[["কী কাজে লাগবে", p.plan!.purpose], ["আগে পরীক্ষা", <TestTags key="t" p={p} />], ["কী দেখবেন", p.plan!.testText], ["কোনটির পরে", orderText(p)]]} />
    </>
  );
}

/** The cord colours read from the photo, and which of them still have to be bought. */
export const CordColours = ({ p }: { p: Product }) => {
  const all = colourList(p), have = all.filter((c) => !mustBuy(c)), buy = all.filter(mustBuy);
  const row = (list: typeof all) => <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">{list.map((c) => <span key={c} className="inline-flex items-center gap-2"><Dot c={c} />{CORD_NAME[c]}</span>)}</p>;
  return (
    <div className="space-y-3 border-t border-line bg-paper px-5 py-4">
      <p className="font-medium">মূল ছবির রঙেই বানানো হবে</p>
      {buy.length > 0 && <div><p className="text-[15px] text-mustard-deep">এই রঙের ৪ মিমি কটন কর্ড কিনতে হবে <span lang="en" className="text-[13px]">Colour to source</span></p>{row(buy)}</div>}
      {have.length > 0 && <div><p className="text-[15px] text-soft">এই রঙ আমাদের আছে</p>{row(have)}</div>}
    </div>
  );
};
