"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Tap a picture to see it full screen, then make it bigger and scroll around. */
export function Zoom({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const close = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const back = opener.current;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        const f = [...(close.current?.closest("[data-zoom]")?.querySelectorAll<HTMLElement>("button") ?? [])];
        const i = f.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
    };
    close.current?.focus();
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
      setOpen(false);
      setScale(1);
      back?.focus();
    };
  }, [open]);

  return (
    <div className={`relative ${open ? "" : `overflow-hidden rounded-2xl ${className} ${className.includes("sky-wash") ? "pb-10" : ""}`}`}>
      <div data-zoom role={open ? "dialog" : undefined} aria-modal={open || undefined} aria-label={open ? label : undefined} className={open ? "fixed inset-0 z-50 flex flex-col bg-paper" : undefined}>
        {open && (
          <div className="flex items-center gap-2 border-b border-line px-4 py-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
            <p className="min-w-0 flex-1 truncate text-[15px] font-medium">{label}</p>
            <button type="button" onClick={() => setScale((s) => Math.max(1, s - 0.75))} disabled={scale === 1} aria-label="ছোট করুন" className="grid h-12 w-12 place-items-center rounded-xl border border-line text-2xl leading-none disabled:opacity-35">−</button>
            <button type="button" onClick={() => setScale((s) => Math.min(4, s + 0.75))} disabled={scale === 4} aria-label="বড় করুন" className="grid h-12 w-12 place-items-center rounded-xl border border-line text-2xl leading-none disabled:opacity-35">+</button>
            <button ref={close} type="button" onClick={() => setOpen(false)} className="h-12 rounded-xl bg-ink px-4 text-[15px] text-paper">বন্ধ</button>
          </div>
        )}
        <div className={open ? "flex-1 overflow-auto" : undefined}>
          <div className={open ? `mx-auto flex min-h-full items-center ${className}` : undefined} style={open ? { width: `${scale * 100}%`, maxWidth: scale === 1 ? "62rem" : undefined } : undefined}>
            <div className="w-full">{children}</div>
          </div>
        </div>
      </div>
      {!open && (
        <button ref={opener} type="button" onClick={() => setOpen(true)} aria-label={`বড় করে দেখুন: ${label}`} className="absolute inset-0 flex items-end justify-end p-2">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-line bg-paper/90">
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M8 3H3v5M12 17h5v-5M3 3l5.500 5.500M17 17l-5.500-5.500" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
