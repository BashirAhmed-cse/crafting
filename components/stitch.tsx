/** Progress drawn as zigzag stitches closing the groove between two cords. */
export function Stitch({ pct, label }: { pct: number; label: string }) {
  const n = 40;
  const d = Array.from({ length: n + 1 }, (_, i) => `${i ? "L" : "M"}${(i * 400) / n} ${i % 2 ? 7 : 17}`).join("");
  return (
    <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="block h-5 w-full" aria-hidden>
        <rect x="0" y="1" width="400" height="10.500" rx="5" fill="#ece4d3" />
        <rect x="0" y="12.500" width="400" height="10.500" rx="5" fill="#ece4d3" />
        <g style={{ clipPath: `inset(0 ${100 - pct}% 0 0)`, transition: "clip-path .5s ease-out" }}>
          <rect x="0" y="1" width="400" height="10.500" rx="5" fill="#d9a312" />
          <rect x="0" y="12.500" width="400" height="10.500" rx="5" fill="#6fb2dc" />
          <path d={d} fill="none" stroke="#1d3340" strokeWidth="1.600" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
    </div>
  );
}
