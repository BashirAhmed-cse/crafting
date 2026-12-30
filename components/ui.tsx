import Link from "next/link";
import type { ReactNode } from "react";
import type { Diagram as D, Status } from "@/content/types";
import { isNew } from "@/content/new-ids";
import { captionOf, kindOf, Diagram } from "./diagram";
import { Zoom } from "./zoom";
import { CORD_HEX } from "@/lib/bn";

export const STATUS: Record<Status, { en: string; bn: string; tone: string }> = {
  reference: { en: "Reference Specification", bn: "হ্যান্ডবুকের নির্দেশ", tone: "border-line bg-paper text-soft" },
  observed: { en: "Reference Image Observation", bn: "ছবি দেখে যা বোঝা যায়", tone: "border-line bg-paper text-soft" },
  unverified: { en: "Unverified Sewing Instruction", bn: "সেলাইয়ের নিয়ম, এই পণ্যে পরীক্ষা হয়নি", tone: "border-mustard bg-mustard-wash text-mustard-deep" },
  proposed: { en: "Proposed Dimension", bn: "নকশার মাপ, বানিয়ে মাপা হয়নি", tone: "border-sky bg-sky-wash text-sky-deep" },
  estimated: { en: "Estimated Material", bn: "আনুমানিক হিসাব", tone: "border-mustard bg-mustard-wash text-mustard-deep" },
  prototype: { en: "Prototype Test Required", bn: "প্রোটোটাইপ পরীক্ষা প্রয়োজন", tone: "border-mustard bg-mustard-wash text-mustard-deep" },
  tested: { en: "Physically Tested", bn: "হাতে পরীক্ষা করা", tone: "border-ink bg-ink text-paper" },
  actual: { en: "Actual Prototype Result", bn: "আপনার আসল ফল", tone: "border-ink bg-ink text-paper" },
};
export const Tag = ({ s }: { s: Status }) => (
  <span className={`inline-flex flex-wrap items-baseline gap-x-2 rounded-lg border px-2.5 py-1 text-[13px] leading-snug ${STATUS[s].tone}`}>
    <span className="font-medium">{STATUS[s].bn}</span>
    <span lang="en" className="text-[12px]">{STATUS[s].en}</span>
  </span>
);
export const Dot = ({ c, s = 16 }: { c: string; s?: number }) => <span aria-hidden className="inline-block shrink-0 rounded-full border border-ink/40" style={{ width: s, height: s, background: CORD_HEX[c] }} />;

export const Page = ({ children, wide, cord }: { children: ReactNode; wide?: boolean; cord?: string }) => <main data-cord={cord} className={`mx-auto w-full px-5 pb-28 pt-6 lg:px-10 lg:pb-16 lg:pt-10 ${wide ? "max-w-6xl" : "max-w-3xl"}`}>{children}</main>;
export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => <div className={`rounded-2xl border border-line bg-paper p-5 ${className}`}>{children}</div>;
export const H2 = ({ children, id }: { children: ReactNode; id?: string }) => (
  <h2 id={id} className="mb-4 mt-12 text-[23px]">
    {children}
  </h2>
);
export const Back = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[15px] text-soft hover:text-ink">
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 4l-6 6 6 6" /></svg>
    {children}
  </Link>
);
export const btn = "inline-flex min-h-13 items-center justify-center gap-2 rounded-xl px-6 text-center font-medium transition-colors";
export const primary = `${btn} bg-ink text-paper hover:bg-[#2b4757]`;
export const secondary = `${btn} border border-ink/30 bg-paper text-ink hover:bg-sand`;

/** A drawing with its caption, its truth label and a full-screen view. */
export function Figure({ d, compact, lazy }: { d: D; compact?: boolean; lazy?: boolean }) {
  const kind = kindOf(d);
  return (
    <figure>
      <Zoom label={captionOf(d)} className={kind === "drawing" || d.k === "part" || d.k === "view" ? "bg-sky-wash" : "bg-sand"}>
        <Diagram d={d} lazy={lazy} />
      </Zoom>
      <figcaption className={`mt-2 leading-snug ${compact ? "text-[14px]" : "text-[15px]"}`}>
        <span className="font-medium">{captionOf(d)}</span>
        {!compact && (
          <span className="block text-[13px] text-soft">
            {kind === "drawing" ? (
              <>
                বোঝার ছবি, যাচাই বাকি। <span lang="en">Illustrative Diagram — Prototype Verification Required</span>
              </>
            ) : d.k === "part" ? (
              isNew(d.product) ? "আমাদের প্রস্তাবিত নকশা, বানিয়ে মাপা হয়নি" : "হ্যান্ডবুকের নকশা, প্রস্তাবিত মাপে"
            ) : kind === "render" ? (
              "৩D নকশার ছবি, বানানো পণ্যের ফটো নয়"
            ) : (
              "রঙ মেলানোর ছবি"
            )}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
export const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">
    {items.map((t) => (
      <li key={t} className="flex gap-3">
        <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-mustard" />
        <span>{t}</span>
      </li>
    ))}
  </ul>
);
export const Rows = ({ rows }: { rows: [string, ReactNode][] }) => (
  <dl className="divide-y divide-line">
    {rows.filter(([, v]) => v).map(([k, v]) => (
      <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3">
        <dt className="text-[15px] text-soft">{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
);
export const More = ({ title, children, open }: { title: ReactNode; children: ReactNode; open?: boolean }) => (
  <details open={open} className="group rounded-2xl border border-line bg-paper">
    <summary className="flex min-h-14 list-none items-center justify-between gap-3 px-5 py-3 font-medium">
      <span>{title}</span>
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="shrink-0 transition-transform group-open:rotate-180" aria-hidden><path d="M4 7l6 6 6-6" /></svg>
    </summary>
    <div className="px-5 pb-5">{children}</div>
  </details>
);
