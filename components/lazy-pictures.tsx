"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Browsers cannot lazy-load a picture inside an SVG. This fills it in shortly before it scrolls into view. */
export function LazyPictures({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current;
    if (!box?.querySelector("image[data-href]:not([href])")) return;
    const watch = new IntersectionObserver(
      (seen) => {
        if (!seen.some((x) => x.isIntersecting)) return;
        box.querySelectorAll("image[data-href]:not([href])").forEach((x) => x.setAttribute("href", x.getAttribute("data-href")!));
        watch.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    watch.observe(box);
    return () => watch.disconnect();
  });
  return <div ref={ref} className="w-full">{children}</div>;
}
