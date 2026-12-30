import Image from "next/image";
import type { Cord, BaseSpec, Diagram as D, SymbolId, UShape, WallSpec } from "@/content/types";
import { handbook, symbols, type Drawing } from "@/content/handbook";
import { isNew } from "@/content/new-ids";
import { bn, bnr, cm, CORD_NAME } from "@/lib/bn";
import { aroundAt, baseSize, heightAt, roundDiameter } from "@/lib/geometry";
import { LazyPictures } from "../lazy-pictures";
import { Ar, C, coilPath, Dash, Dim, hex, INK, Line, T, Z } from "./kit";
import { scenes } from "./scenes";

const SYMBOL_CAPTION: Record<SymbolId, string> = {
  cords: "দুই কর্ড, খাঁজ ফুটের মাঝে", cut: "জিগজ্যাগ কতটা চওড়া হবে", gap: "ঠিক ও ভুল সেলাই", straight: "সোজা অংশে সেলাইয়ের দিক", curve: "বাঁকে সুচ ডান কর্ডে নামানো",
  turn: "থামা, ঘোরানো, আবার সেলাই", end: "শেষ মাথা মিশিয়ে দেওয়া", join: "কর্ড মুখোমুখি জোড়া", ovalstart: "ওভালের শুরু", ovalends: "দুই মাথার বাঁক সমান", rise: "তলা থেকে দেয়াল",
  wall: "দেয়ালের তিন অবস্থা", climb: "প্রথম ১০ সেমিতে ধীরে ওঠা", seat: "মেশিনের সামনে বসে যেভাবে ধরবেন", tape: "চারপাশ ও উচ্চতা মাপা", handle: "হ্যান্ডেলের সারি", strap: "সোজা ফালির সারি",
  box: "চারকোনা ঘর, ক্রস ও ঘন সেলাই", flat: "সমতল, বাটি ও ঢেউ", round: "গোলের শুরু", dia: "তিন দিকে ব্যাস", rect: "চার কোণের শুরু", corner: "কোণায় ঘোরানো", square: "কোনাকুনি মাপ", flap: "ফ্ল্যাপের সারি",
  pots: "তিন পাত্রের জোড়া", narrow: "সরু পাত্র মেশিনে আঁটানো", practice: "অনুশীলনের টুকরা",
};
/** Short text under a picture. */
export function captionOf(d: D): string {
  switch (d.k) {
    case "symbol": return d.caption ?? SYMBOL_CAPTION[d.id];
    case "scene": return d.caption ?? scenes[d.id].caption;
    case "frame": return `৩D ছবি: ${handbook[d.product].steps[d.step - 1].title}`;
    case "part": return handbook[d.product].parts[d.index].caption;
    case "view": return handbook[d.product].views[d.index].caption;
    case "coil": return d.from === 1 && d.to === d.base.turns ? `উপর থেকে দেখা, মোট ${bn(d.base.turns)} পাক` : `উপর থেকে দেখা: গাঢ় অংশ এই ধাপের পাক ${bn(d.from)}–${bn(d.to)}`;
    case "wall": return `সামনে থেকে দেখা: গাঢ় অংশ এই ধাপের সারি ${bn(d.from)}–${bn(d.to)}`;
    case "u": return d.upTo === 0 ? "কাগজের ছাঁচ" : `${bn(d.upTo)} সারি পর্যন্ত`;
    case "draw": return d.d.caption;
    case "hank": return `এই রঙটি নিন, ${d.meters}`;
  }
}
/** Pictures made in 3D show the design. Drawings show an action. Neither proves the method works. */
export const kindOf = (d: D): "render" | "photo" | "drawing" => (d.k === "frame" || d.k === "part" || d.k === "view" ? "render" : d.k === "hank" ? (["ivory", "mustard", "sky"].includes(d.cord) ? "photo" : "render") : "drawing");

const SVG = "h-auto w-full";
/** Drawings made of equal panels. On a phone they go two in a row, so the lettering stays readable. */
const PANELS: Partial<Record<string, number>> = { cut: 3, gap: 3, end: 3, join: 3, rise: 3, flat: 3, round: 3, corner: 3, turn: 4, wall: 4 };

/** The handbook crops its drawings tightly; larger label text needs a margin. */
const roomy = (viewBox: string) => {
  const [x, y, w, h] = viewBox.split(" ").map(Number);
  const m = Math.max(w, h) * 0.11;
  const top = m * 1.6; // sideways labels run past the top
  return [x - m, y - top, w + 2 * m, h + m + top].map((v) => v.toFixed(2)).join(" ");
};
export function DrawingSvg({ d, title, lazy }: { d: Drawing; title: string; lazy?: boolean }) {
  const wait = lazy && d.inner.includes("<image ");
  const svg = <svg viewBox={roomy(d.viewBox)} className={`block ${SVG} max-h-[70dvh]`} role="img" aria-label={title} style={{ ["--sw" as string]: d.sw }} dangerouslySetInnerHTML={{ __html: wait ? d.inner.replace(/(<image [^>]*?)\bhref=/g, "$1data-href=") : d.inner }} />;
  return wait ? <LazyPictures>{svg}</LazyPictures> : svg;
}

function Coil({ base, from, to }: { base: BaseSpec; from: number; to: number }) {
  const s = base.straight / 2;
  const dims = (n: number) => (base.shape === "round" ? { length: roundDiameter(n), width: roundDiameter(n) } : baseSize(base, n));
  const gap = base.open ?? 0;
  const now = dims(to);
  const all = dims(base.turns);
  const round = base.shape === "round";
  // Show the whole finished size when it helps, otherwise zoom in on the part being sewn.
  const fits = all.length / now.length < 1.7;
  const k = (round ? 290 : 326) / (fits ? all.length : now.length * 1.12);
  const H = round ? 392 : Math.max(210, (fits ? all.width : now.width * 1.3) * k + 118);
  const cy = round ? 168 : (H - 74) / 2 + 6;
  const w = 0.4 * k;
  const bit = (a: number, b: number) =>
    base.segs.flatMap((g) => {
      const f = Math.max(a, g.from);
      const t = Math.min(b, g.to);
      return f <= t ? [{ cord: g.cord, f, t }] : [];
    });
  const R = 0.4 * to * k;
  const whole = from === 1 && to === base.turns;
  return (
    <svg viewBox={`0 0 400 ${H}`} className={`block ${SVG}`} role="img" aria-label={captionOf({ k: "coil", base, from, to })}>
      <g transform={`translate(200 ${cy})`}>
        {fits && to < base.turns && (
          <path d={`M${-s * k} ${-all.width / 2 * k}H${s * k}A${(all.width / 2) * k} ${(all.width / 2) * k} 0 0 1 ${s * k} ${(all.width / 2) * k}H${-s * k}A${(all.width / 2) * k} ${(all.width / 2) * k} 0 0 1 ${-s * k} ${(-all.width / 2) * k}Z`} fill="none" stroke={INK} strokeWidth={1.8} strokeDasharray="6 6" strokeOpacity={0.55} />
        )}
        {bit(1, from - 1).map((b) => (
          <g key={`a${b.f}`} opacity={0.38} fill="none">
            <path d={coilPath(b.f, b.t, k, s, gap)} stroke={INK} strokeWidth={w * 1.02} />
            <path d={coilPath(b.f, b.t, k, s, gap)} stroke={hex(b.cord)} strokeWidth={w * 0.8} />
          </g>
        ))}
        {bit(from, to).map((b) => (
          <g key={`b${b.f}`} fill="none">
            <path d={coilPath(b.f, b.t, k, s, gap)} stroke={INK} strokeWidth={w * 1.08} />
            <path d={coilPath(b.f, b.t, k, s, gap)} stroke={hex(b.cord)} strokeWidth={w * 0.78} />
          </g>
        ))}
        {!whole && (
          <>
            {round ? <Ar d={`M${(R + 13) * Math.cos(-1.1)} ${(R + 13) * Math.sin(-1.1)}A${R + 13} ${R + 13} 0 0 1 ${(R + 13) * Math.cos(-0.35)} ${(R + 13) * Math.sin(-0.35)}`} w={4} /> : <Ar d={`M${-30} ${-R - 12}H40`} w={4} />}
          </>
        )}
      </g>
      <Dim x1={200 - (now.length / 2) * k} y1={H - 44} x2={200 + (now.length / 2) * k} y2={H - 44} />
      <T x={200} y={H - 16} s={20}>{round ? `ব্যাস ${cm(now.length)}` : `${bnr(now.length)} × ${cm(now.width)}`}</T>
    </svg>
  );
}

/** Front width at a row, following the shape of the measured table. */
export function widthAt(w: WallSpec, n: number) {
  const a0 = w.table[0].around;
  if (w.curve) return w.bottomW + (aroundAt(w, n) - a0) / Math.PI;
  const a1 = w.table[w.table.length - 1].around;
  return a1 === a0 ? w.bottomW : w.bottomW + ((w.topW - w.bottomW) * (aroundAt(w, n) - a0)) / (a1 - a0);
}
const strip = (w: WallSpec, n: number, cx: number, y0: number, k: number) => {
  const a = (widthAt(w, Math.max(1, n - 1)) / 2) * k;
  const b = (widthAt(w, n) / 2) * k;
  const y = y0 - heightAt(w, n - 1) * k;
  const h = (heightAt(w, n) - heightAt(w, n - 1)) * k;
  return `M${(cx - a).toFixed(1)} ${y.toFixed(1)}L${(cx - b).toFixed(1)} ${(y - h).toFixed(1)}H${(cx + b).toFixed(1)}L${(cx + a).toFixed(1)} ${y.toFixed(1)}Z`;
};
/** Widest part of the wall as drawn. A rounded wall is widest somewhere in the middle. */
const wideOf = (w: WallSpec) => (w.curve ? Math.max(...w.table.map((p) => widthAt(w, p.n))) : w.topW);
const cordAt = (w: WallSpec, n: number) => w.segs.find((g) => n >= g.from && n <= g.to)?.cord ?? "ivory";

function Wall({ wall, from, to }: { wall: WallSpec; from: number; to: number }) {
  const total = heightAt(wall, wall.rows);
  const k = Math.min(232 / wideOf(wall), 240 / total);
  const hAll = total * k;
  const cx = 196;
  const y0 = 56 + hAll;
  const H = y0 + 62;
  const top = y0 - heightAt(wall, to) * k;
  const bot = y0 - heightAt(wall, from - 1) * k;
  const wt = (widthAt(wall, to) / 2) * k;
  const all = (wall.curve ? wideOf(wall) / 2 : widthAt(wall, wall.rows) / 2) * k;
  const side = (sign: number) => Array.from({ length: wall.curve ? 25 : 9 }, (_, j) => (wall.curve ? j / 3 : j)).map((i) => `${(cx + sign * (widthAt(wall, Math.max(1, (i / 8) * wall.rows)) / 2) * k).toFixed(1)} ${(y0 - (wall.curve ? heightAt(wall, (i / 8) * wall.rows) * k : (i / 8) * hAll)).toFixed(1)}`);
  const outline = `M${side(-1).join("L")}L${side(1).reverse().join("L")}`;
  const xr = cx + all + 24;
  return (
    <svg viewBox={`0 0 400 ${H}`} className={`block ${SVG}`} role="img" aria-label={captionOf({ k: "wall", wall, from, to })}>
      {to < wall.rows && <Dash d={outline} w={1.8} />}
      {Array.from({ length: to }, (_, i) => {
        const n = i + 1;
        const on = n >= from;
        return <path key={n} d={strip(wall, n, cx, y0, k)} fill={hex(cordAt(wall, n))} fillOpacity={on ? 1 : 0.38} stroke={INK} strokeOpacity={on ? (0.4 * k > 5 ? 0.75 : 0.45) : 0.14} strokeWidth={0.4 * k > 5 ? 1.4 : 0.8} />;
      })}
      <path d={`M${cx - all - 10} ${bot}h-8V${top}h8`} fill="none" stroke={INK} strokeWidth={3} />
      <T x={cx - all - 24} y={(top + bot) / 2 - 4} s={16} a="end">সারি</T>
      <T x={cx - all - 24} y={(top + bot) / 2 + 15} s={17} a="end">{from === to ? bn(to) : `${bn(from)}–${bn(to)}`}</T>
      <Dim x1={xr} y1={y0} x2={xr} y2={top} />
      <T x={xr + 8} y={Math.min(y0 - 6, (y0 + top) / 2 + 2)} s={18} a="start">{bnr(heightAt(wall, to))}</T>
      <T x={xr + 8} y={Math.min(y0 + 12, (y0 + top) / 2 + 20)} s={15} a="start">সেমি</T>
      <ellipse cx={cx} cy={top} rx={wt} ry={Math.min(9, wt * 0.08)} fill="none" stroke={INK} strokeWidth={2.4} />
      <T x={cx} y={wall.rise || wall.curve ? y0 - hAll - 16 : Math.max(22, top - 18)} s={18}>চারপাশ {cm(aroundAt(wall, to))}</T>
      <Line d={`M${cx - all - 20} ${y0 + 4}H${cx + all + 20}`} w={4} />
      <T x={cx} y={y0 + 34} s={16}>তলা (টেবিলে)</T>
    </svg>
  );
}

function U({ u, upTo }: { u: UShape; upTo: number }) {
  const rows = u.lens.length;
  const k = Math.min(200 / (u.span + 1.6), 214 / u.height);
  const cx = 178;
  const leg = u.height - u.span / 2;
  const y1 = 34 + (u.height + 1) * k;
  const yc = y1 - leg * k;
  const r = (i: number) => (u.span / 2 + (i - (rows - 1) / 2) * 0.4) * k;
  const path = (R: number) => `M${cx - R} ${y1}V${yc}A${R} ${R} 0 0 1 ${cx + R} ${yc}V${y1}`;
  return (
    <svg viewBox={`0 0 400 ${y1 + 64}`} className={`block ${SVG}`} role="img" aria-label={captionOf({ k: "u", u, upTo })}>
      {upTo < rows && (
        <>
          <Dash d={path(r(-0.5))} />
          <Dash d={path(r(rows - 0.5))} />
        </>
      )}
      {Array.from({ length: upTo }, (_, i) => (
        <C key={i} d={path(r(i))} c={u.cord} w={0.4 * k - 2.4} />
      ))}
      {Array.from({ length: Math.max(0, upTo - 1) }, (_, i) => (
        <Z key={i} x1={cx - (r(i) + r(i + 1)) / 2} y1={y1 - 4} x2={cx - (r(i) + r(i + 1)) / 2} y2={yc} a={2.6} p={5} w={1.2} />
      ))}
      <Dim x1={cx - (u.span / 2) * k} y1={y1 + 20} x2={cx + (u.span / 2) * k} y2={y1 + 20} />
      <T x={cx} y={y1 + 46} s={19}>{cm(u.span)}</T>
      <Dim x1={cx + (u.span / 2 + 2) * k + 14} y1={y1} x2={cx + (u.span / 2 + 2) * k + 14} y2={y1 - u.height * k} />
      <T x={cx + (u.span / 2 + 2) * k + 22} y={(y1 * 2 - u.height * k) / 2} s={18} a="start">{cm(u.height)}</T>
      {upTo > 0 ? (
        <>
          <T x={cx} y={yc + 26} s={16}>{upTo === rows ? `${bn(rows)} সারি` : `সারি ${bn(upTo)}`}</T>
          <T x={cx} y={yc + 46} s={16}>{cm(u.lens[upTo - 1])}</T>
        </>
      ) : (
        <T x={cx} y={yc + 34} s={16}>কাগজ</T>
      )}
    </svg>
  );
}

/** Where every colour sits on a wall, with row numbers. */
export function WallColours({ wall }: { wall: WallSpec }) {
  const total = heightAt(wall, wall.rows);
  const k = Math.min(190 / wideOf(wall), 280 / total);
  const y0 = 24 + Math.max(total * k, wall.segs.length * 21);
  const cx = 112;
  const mid = wall.segs.map((s) => y0 - heightAt(wall, (s.from - 1 + s.to) / 2) * k);
  const ly = [...mid];
  for (let i = 1; i < ly.length; i++) ly[i] = Math.min(ly[i], ly[i - 1] - 21);
  const over = 16 - ly[ly.length - 1];
  if (over > 0) {
    ly[ly.length - 1] += over;
    for (let i = ly.length - 2; i >= 0; i--) ly[i] = Math.max(ly[i], ly[i + 1] + 21);
  }
  return (
    <svg viewBox={`0 0 400 ${Math.max(y0, ly[0] + 6) + 34}`} className={`block ${SVG}`} role="img" aria-label="দেয়ালে রঙের জায়গা">
      {Array.from({ length: wall.rows }, (_, i) => (
        <path key={i} d={strip(wall, i + 1, cx, y0, k)} fill={hex(cordAt(wall, i + 1))} stroke={INK} strokeOpacity={0.22} strokeWidth={0.7} />
      ))}
      <Line d={`M12 ${y0 + 3}H216`} w={3.5} />
      <T x={cx} y={y0 + 26} s={15}>তলা</T>
      {wall.segs.map((s, i) => {
        const edge = cx + (widthAt(wall, (s.from + s.to) / 2) / 2) * k;
        return (
          <g key={s.from}>
            <path d={`M${edge + 3} ${mid[i]}L228 ${ly[i] - 5}H236`} fill="none" stroke={INK} strokeWidth={1.6} />
            <rect x={240} y={ly[i] - 13} width={14} height={14} rx={3} fill={hex(s.cord)} stroke={INK} strokeWidth={1.6} />
            <T x={261} y={ly[i]} s={16} a="start">{`${CORD_NAME[s.cord]}, ${s.from === s.to ? bn(s.from) : `${bn(s.from)}–${bn(s.to)}`}`}</T>
          </g>
        );
      })}
    </svg>
  );
}

export function Diagram({ d, lazy }: { d: D; lazy?: boolean }) {
  switch (d.k) {
    case "symbol": {
      const panels = !d.crop && PANELS[d.id];
      if (panels) {
        const [, , w, h] = symbols[d.id].viewBox.split(" ").map(Number);
        return (
          <>
            <div className="grid grid-cols-2 sm:hidden" role="img" aria-label={captionOf(d)}>
              {Array.from({ length: panels }, (_, i) => (
                <svg key={i} viewBox={`${(w / panels) * i} 0 ${w / panels} ${h}`} className={`block ${SVG} ${panels === 3 ? "[&_text]:text-[15.5px]" : "[&_text]:text-[13px]"}`} aria-hidden dangerouslySetInnerHTML={{ __html: symbols[d.id].inner }} />
              ))}
            </div>
            <svg viewBox={symbols[d.id].viewBox} className={`${SVG} hidden sm:block`} role="img" aria-label={captionOf(d)} dangerouslySetInnerHTML={{ __html: symbols[d.id].inner }} />
          </>
        );
      }
      return <svg viewBox={d.crop ? d.crop.join(" ") : symbols[d.id].viewBox} className={`block ${SVG}`} role="img" aria-label={captionOf(d)} dangerouslySetInnerHTML={{ __html: symbols[d.id].inner }} />;
    }
    case "scene":
      return (
        <svg viewBox="0 0 400 300" className={`block ${SVG}`} role="img" aria-label={captionOf(d)}>
          {scenes[d.id].draw(d.v ?? {})}
        </svg>
      );
    case "frame": {
      const s = handbook[d.product].steps[d.step - 1];
      return (
        <div className="relative aspect-[4/3] w-full">
          <Image src={`${isNew(d.product) ? "/new/steps" : "/handbook/steps"}/${d.product}-${s.frame}.webp`} alt={captionOf(d)} fill unoptimized className="object-cover" />
          {s.overlay && <svg viewBox="0 0 720 540" className="absolute inset-0 h-full w-full" aria-hidden dangerouslySetInnerHTML={{ __html: s.overlay }} />}
        </div>
      );
    }
    case "part": return <DrawingSvg d={handbook[d.product].parts[d.index]} title={captionOf(d)} lazy={lazy} />;
    case "view": return <DrawingSvg d={handbook[d.product].views[d.index]} title={captionOf(d)} lazy={lazy} />;
    case "coil": return <Coil base={d.base} from={d.from} to={d.to} />;
    case "wall": return <Wall wall={d.wall} from={d.from} to={d.to} />;
    case "u": return <U u={d.u} upTo={d.upTo} />;
    case "draw": return <DrawingSvg d={d.d} title={d.d.caption} />;
    case "hank":
      return (
        <div className="relative aspect-[4/3] w-full">
          <Image src={hankOf(d.cord)} alt={`${CORD_NAME[d.cord]} কর্ডের বান্ডিল`} fill unoptimized className="object-cover" />
        </div>
      );
  }
}

/** Cotton has photos from the handbook. Jute has drawn pictures. */
export const hankOf = (c: Cord) => ({ ivory: "/handbook/hankW.jpg", mustard: "/handbook/hankM.jpg", sky: "/handbook/hankB.jpg" })[c as string] ?? `/new/hank-${c}.webp`;

/** Arrowheads shared by every drawing. Rendered once in the layout. */
export const DiagramDefs = () => (
  <svg width="0" height="0" className="absolute" aria-hidden>
    <defs>
      <marker id="hb-a" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill={INK} /></marker>
      <marker id="hb-a2" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill={INK} /></marker>
      <marker id="hb-b" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto"><path d="M0 0L10 5L0 10z" fill={INK} stroke="#fff" strokeWidth=".9" /></marker>
      <marker id="hb-m" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={INK} /></marker>
    </defs>
  </svg>
);
