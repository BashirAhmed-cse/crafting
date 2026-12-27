import Link from "next/link";
import { Library, Ongoing, Recent } from "@/components/library";
import { Page } from "@/components/ui";
import { cards } from "@/lib/cards";

export default function Home() {
  return (
    <Page wide>
      <header className="mb-7 max-w-2xl">
        <p lang="en" className="font-head text-lg text-soft lg:hidden">CottonCraft Studio</p>
        <h1 className="mt-1 text-[34px] leading-[1.2] lg:text-[46px]">আজ কী বানাবেন?</h1>
        <p lang="en" className="mt-1 text-soft">What would you like to make today?</p>
        <p className="mt-3 leading-snug">একটি পণ্য বাছুন। তারপর শুরু থেকে শেষ পর্যন্ত এক এক ধাপে দেখানো হবে।</p>
      </header>
      <div className="mb-8 max-w-2xl"><Ongoing items={cards} /></div>
      <Library items={cards} />
      <p className="mt-8 max-w-2xl leading-snug text-soft">
        প্রথমবার হলে <Link href="/products/quartet" className="text-ink underline underline-offset-4" lang="en">Quartet Coaster Set</Link> দিয়ে শুরু করুন। ছোট জিনিসে হাত পাকলে বড় ব্যাগ সহজ হয়।
      </p>
      <Recent items={cards} />
    </Page>
  );
}
