import Image from "next/image";
import type { Cord, Palette, Product } from "@/content/types";
import { bn, CORD_NAME, metres } from "@/lib/bn";
import { DrawingSvg } from "./diagram";
import { Dot, H2, List, Tag } from "./ui";
import { Zoom } from "./zoom";

const CORDS: Cord[] = ["ivory", "mustard", "sky"];

/** The photo an added product started from, and what we could and could not read from it. */
export function Origin({ p }: { p: Product }) {
  const o = p.origin!;
  if (p.exact)
    return (
      <>
        <H2>মূল ছবি থেকে যা জানা গেছে</H2>
        <div className="space-y-5">
          <div><div className="mb-2"><Tag s="observed" /></div><List items={o.seen} /></div>
          <div><p className="mb-2 font-medium">আমাদের কর্ডে যেখানে একটু আলাদা দেখাবে</p><List items={o.changed} /></div>
          <div><p className="mb-2 font-medium">ছবিতে যা বোঝা যায় না</p><List items={o.unknown} /></div>
        </div>
      </>
    );
  return (
    <>
      <H2>যে ছবি থেকে ভাবনা</H2>
      <div className="grid items-start gap-5 sm:grid-cols-[15rem_1fr]">
        <figure>
          <Zoom label="আপনার দেওয়া ছবি" className="bg-sand">
            <Image src={o.photo.src} alt={`${p.name}-এর জন্য দেওয়া মূল ছবি`} width={o.photo.w} height={o.photo.h} className="h-auto w-full" />
          </Zoom>
          <figcaption className="mt-2 text-[14px] leading-snug text-soft">অন্য কারো বানানো পণ্যের ছবি। আমাদের পণ্য ওপরের ছবির মতো হবে।</figcaption>
        </figure>
        <div className="space-y-5">
          <div><div className="mb-2"><Tag s="observed" /></div><List items={o.seen} /></div>
          <div><p className="mb-2 font-medium">আমরা যা বদলেছি</p><List items={o.changed} /></div>
          <div><p className="mb-2 font-medium">ছবিতে যা বোঝা যায় না</p><List items={o.unknown} /></div>
        </div>
      </div>
    </>
  );
}
export function Palettes({ list }: { list: Palette[] }) {
  return (
    <>
      <H2>রঙের সাজ</H2>
      <p className="mb-4">এই গাইডের ধাপগুলো ১ নম্বর সাজ ধরে লেখা। অন্য সাজ নিলে পাক, সারি ও মাপ একই থাকবে, শুধু রঙের নাম বদলে নেবেন।</p>
      <ul className="grid gap-4 sm:grid-cols-3">
        {list.map((x, i) => (
          <li key={x.name} className="overflow-hidden rounded-2xl border border-line bg-paper">
            <Zoom label={x.name} className="bg-sky-wash"><DrawingSvg d={x.draw} title={x.name} lazy /></Zoom>
            <div className="p-4">
              <p className="font-medium leading-snug">{bn(i + 1)}. {x.name}</p>
              <p className="mt-1 text-[15px] leading-snug text-soft">{x.note}</p>
              <ul className="mt-2 space-y-1 text-[15px]">{CORDS.filter((c) => x.cords[c] > 0).map((c) => <li key={c} className="flex items-center gap-2"><Dot c={c} />{CORD_NAME[c]}, আনুমানিক {metres(x.cords[c])}</li>)}</ul>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
