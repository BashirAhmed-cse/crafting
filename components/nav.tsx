"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isJute } from "@/content/new-ids";

const items = [
  { href: "/", label: "হোম", d: "M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z" },
  { href: "/products", label: "পণ্য", d: "M5 9h14l-1.2 11H6.200zM8.500 9V7.500a3.500 3.500 0 0 1 7 0V9" },
  { href: "/workshop", label: "কাজ", d: "M4 19h16M6 19V8a2 2 0 0 1 2-2h10v5h-4V9.500h-3V13M12.500 11v5" },
  { href: "/knowledge", label: "শেখা", d: "M12 7c-2-1.600-4.600-2-8-2v13c3.400 0 6 .4 8 2 2-1.600 4.600-2 8-2V5c-3.400 0-6 .4-8 2zm0 0v13" },
  { href: "/records", label: "রেকর্ড", d: "M7 4h10a1 1 0 0 1 1 1v15H6V5a1 1 0 0 1 1-1zM9 9h6M9 12.500h6M9 16h4" },
];

export function Nav() {
  const path = usePathname();
  const inStep = path.includes("/steps/");
  const on = (h: string) => (h === "/" ? path === "/" : path === h || path.startsWith(`${h}/`)) || (h === "/workshop" && path === "/tools");
  return (
    <>
      <nav aria-label="প্রধান মেনু" className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] lg:hidden ${inStep ? "hidden" : ""}`}>
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} aria-current={on(i.href) ? "page" : undefined} className={`flex h-16 flex-col items-center justify-center gap-0.5 text-[13px] ${on(i.href) ? "font-semibold text-ink" : "text-soft"}`}>
                <Icon d={i.d} on={on(i.href)} />
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="প্রধান মেনু" className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-line bg-paper px-4 py-8 lg:flex">
        <Link href="/" className="px-3 font-head text-xl font-semibold leading-tight">
          CottonCraft
          <span className="block text-sm font-normal text-soft">Studio</span>
        </Link>
        <ul className="mt-10 space-y-1">
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} aria-current={on(i.href) ? "page" : undefined} className={`flex h-12 items-center gap-3 rounded-xl px-3 ${on(i.href) ? "bg-sand font-semibold" : "text-soft hover:bg-ground"}`}>
                <Icon d={i.d} on={on(i.href)} />
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-auto px-3 text-sm leading-relaxed text-soft">{isJute(path.split("/")[2] ?? "") ? "৪ মিমি পাটের দড়ি" : "৪ মিমি কটন কর্ড"} আর জিগজ্যাগ মেশিনে হাতে বানানো পণ্য।</p>
      </nav>
    </>
  );
}
const Icon = ({ d, on }: { d: string; on: boolean }) => (
  <svg viewBox="0 0 24 24" width="25" height="25" fill={on ? "var(--mustard-wash)" : "none"} stroke="currentColor" strokeWidth={on ? 1.9 : 1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
