import type { ReactNode } from "react";
import type { SceneId } from "@/content/types";
import { bn, bnr } from "@/lib/bn";
import { Ar, C, coilPath, Dash, Dim, hex, INK, Line, N, No, Ok, P, Pin, Scissors, T, Z } from "./kit";

type V = Record<string, number | string>;
const num = (v: V, k: string, d: number) => Number(v[k] ?? d);
const TABLE = "#cfe0ea";
const SKIN = "#fff";
const cmT = (n: number) => `${bnr(n)} সেমি`;

const Foot = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M-30 34V-14H30V34H12V4H-12V34Z" fill="#fff" fillOpacity={0.8} stroke={INK} strokeWidth={2.6} />
    <circle r={5} fill={INK} />
  </g>
);
/** Bag front with a rim, used by the attachment drawings. */
const Rows = ({ x, y, w, h, c, gap = 13 }: { x: number; y: number; w: number; h: number; c: string; gap?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} stroke={INK} strokeWidth={3} />
    {Array.from({ length: Math.floor(h / gap) }, (_, i) => (
      <path key={i} d={`M${x} ${y + (i + 1) * gap}H${x + w}`} stroke={INK} strokeOpacity={0.22} strokeWidth={1.5} />
    ))}
  </g>
);
const Weight = ({ x, y }: { x: number; y: number }) => (
  <g>
    <Line d={`M${x - 40} ${y + 38}L${x - 30} ${y}H${x + 30}L${x + 40} ${y + 38}Z`} f="#fff" />
    <T x={x} y={y + 26} s={15}>৩ কেজি</T>
  </g>
);

/** Base raised to the left. With `wall`, the last rows lie on the table and curve up into the base. */
const tiltClear = (a: number, wall: boolean) => {
  const rad = (a * Math.PI) / 180;
  const pts: [number, number, boolean][] = [[196, 214, !wall]];
  for (let i = 1; i < (wall ? 11 : 7); i++) {
    const [x, y] = pts[i - 1];
    const g = wall ? rad * Math.min(1, (i - 1) / 6) : rad;
    const d = wall ? 20 : 25;
    pts.push([x - d * Math.cos(g), y - d * Math.sin(g), !wall || i > 6]);
  }
  const [bx, by] = pts[wall ? 7 : 0];
  const [ex, ey] = pts[pts.length - 1];
  const R = wall ? 44 : 78;
  return (
    <>
      <Line d="M20 230H380" w={5} />
      <path d={`M${bx - (wall ? 16 : 0)} ${by}H${bx - R - 14}`} stroke={INK} strokeWidth={2} strokeDasharray="6 5" />
      <path d={`M${bx - R} ${by}A${R} ${R} 0 0 1 ${bx - Math.cos(rad) * R} ${by - Math.sin(rad) * R}`} fill="none" stroke={INK} strokeWidth={3} markerEnd="url(#hb-a)" />
      {pts.map(([x, y, isBase], i) => <circle key={i} cx={x} cy={y} r={wall ? 10 : 12} fill={hex(isBase ? "sky" : "ivory")} stroke={INK} strokeWidth={3} />)}
      <circle cx={222} cy={214} r={12} fill={hex("mustard")} stroke={INK} strokeWidth={3} />
      <path d="M209 128V204" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <T x={240} y={138} s={16}>সুচ</T>
      <T x={Math.max(34, Math.min(200, ex))} y={Math.max(22, ey - 22)} s={17}>তলা</T>
      <T x={312} y={62} s={18}>তলার কোণ</T>
      <T x={312} y={92} s={24}>{bn(a)}°</T>
      <P d="M300 180L238 206" />
      <T x={318} y={172} s={17}>নতুন কর্ড ডানে</T>
      <T x={200} y={268} s={17}>{wall ? "দেয়ালের শেষ সারি টেবিলে, তলা ওপরে" : "পুরো পাকে একই কোণ রাখুন"}</T>
    </>
  );
};

export const scenes: Record<SceneId, { caption: string; draw: (v: V) => ReactNode }> = {
  slantCut: {
    caption: "মাথা তেরছা কাটলে মাঝের ফুটো ছোট হয়",
    draw: (v) => (
      <>
        <path d="M150 176L212 130H410V176Z" fill={hex(v.cord)} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M60 176V130H200L138 176Z" fill={hex(v.cord)} fillOpacity={0.35} stroke={INK} strokeWidth={2} strokeDasharray="6 5" />
        <Dash d="M122 202L238 104" w={3} />
        <Scissors x={232} y={40} r={48} />
        <T x={96} y={112} s={16}>এই টুকরা বাদ</T>
        <T x={300} y={216}>তেরছা মাথা</T>
        <P d="M290 198L200 158" />
        <T x={300} y={260} s={16}>বাকি কর্ড ডান পাশে ঢিলা</T>
      </>
    ),
  },
  pins: {
    caption: "দুটি পিন আড়াআড়ি, সব পাকের ভেতর দিয়ে",
    draw: (v) => (
      <>
        <g transform="translate(200 142)">
          <C d={coilPath(1, 3, 68)} c={v.cord} w={25} />
        </g>
        <C d="M200 74H402" c={v.cord} w={25} />
        <Pin x1={96} y1={142} x2={304} y2={142} />
        <Pin x1={200} y1={36} x2={200} y2={248} />
        <N x={70} y={142} n={1} />
        <N x={226} y={30} n={2} />
        <T x={200} y={284}>মাঝখান দিয়ে আড়াআড়ি</T>
      </>
    ),
  },
  crossLock: {
    caption: "মাঝখানের ওপর দিয়ে দুইবার সেলাই",
    draw: (v) => (
      <>
        <g transform="translate(200 142)">
          <C d={coilPath(1, 3, 68)} c={v.cord} w={25} />
        </g>
        <C d="M200 74H402" c={v.cord} w={25} />
        <Z x1={122} y1={142} x2={278} y2={142} a={8} />
        <Z x1={200} y1={66} x2={200} y2={220} a={8} />
        <Ar d="M58 142H100" />
        <Ar d="M200 20V48" />
        <N x={40} y={142} n={1} />
        <N x={228} y={26} n={2} />
        <T x={200} y={266} s={17}>১: আড়াআড়ি, তারপর ঘুরিয়ে ২</T>
        <T x={200} y={290} s={15}>পিন আগে খুলে নিন</T>
      </>
    ),
  },
  tapeEnds: {
    caption: "দুই মাথায় টেপ, যেন সুতা না খোলে",
    draw: (v) => (
      <>
        <C d="M52 100C160 60 240 160 348 110" c={v.cord} w={28} cap="round" />
        <rect x={36} y={78} width={44} height={40} rx={4} fill="#fff" stroke={INK} strokeWidth={3} transform="rotate(-18 58 98)" />
        <rect x={322} y={88} width={44} height={40} rx={4} fill="#fff" stroke={INK} strokeWidth={3} transform="rotate(-22 344 108)" />
        <T x={62} y={56}>টেপ</T>
        <T x={344} y={68}>টেপ</T>
        <Line d="M60 210H340" w={2} />
        <T x={200} y={200} s={16}>সেলাইয়ের আগে টেপসহ মাথা কেটে ফেলুন</T>
        <C d="M96 246H330" c={v.cord} w={26} />
        <rect x={66} y={230} width={32} height={33} fill="#fff" stroke={INK} strokeWidth={3} />
        <Dash d="M112 222V276" w={3} />
        <T x={112} y={294} s={15}>এখানে কাটুন</T>
      </>
    ),
  },
  hankRight: {
    caption: "উপর থেকে দেখা: কর্ড ডান পাশে, ঢিলা",
    draw: (v) => (
      <>
        <rect x={14} y={40} width={230} height={190} rx={8} fill={TABLE} stroke={INK} strokeWidth={2.5} />
        <rect x={34} y={58} width={190} height={56} rx={10} fill="#fff" stroke={INK} strokeWidth={3} />
        <T x={130} y={92}>মেশিন</T>
        <C d="M130 206V150" c={v.cord} w={16} />
        <C d="M147 122C147 176 190 226 262 212C290 206 296 190 306 178" c={v.cord} w={16} />
        <Foot x={138} y={136} k={0.8} />
        <g transform="translate(326 142)">
          <C d={coilPath(1, 4, 40)} c={v.cord} w={14} />
        </g>
        <T x={326} y={52}>কর্ড</T>
        <T x={326} y={70} s={14}>ঝুড়িতে বা মেঝেতে</T>
        <P d="M250 262L238 230" />
        <T x={236} y={284} s={17}>এই অংশ সব সময় ঢিলা</T>
        <T x={74} y={222} s={14}>কাজ বাঁয়ে</T>
      </>
    ),
  },
  powerOff: {
    caption: "আগে সুইচ বন্ধ, তারপর সুচ ও সুতা",
    draw: () => (
      <>
        <Line d="M50 236V92Q50 62 80 62H330V236H262V122H122V150H86V236Z" f="#fff" />
        <Line d="M20 236H384" w={5} />
        <Line d="M104 150V214" w={4} />
        <Line d="M92 214H118" w={5} />
        <rect x={276} y={168} width={40} height={52} rx={6} fill={TABLE} stroke={INK} strokeWidth={3} />
        <T x={296} y={200} s={16}>বন্ধ</T>
        <N x={352} y={194} n={1} />
        <rect x={210} y={26} width={26} height={36} rx={4} fill={hex("sky")} stroke={INK} strokeWidth={3} />
        <path d="M223 30C170 20 104 40 104 150V206" fill="none" stroke={INK} strokeWidth={1.8} />
        <N x={150} y={190} n={2} />
        <T x={196} y={196} s={17}>সুচ</T>
        <N x={260} y={36} n={3} />
        <T x={300} y={42} s={17}>সুতা</T>
        <T x={200} y={278}>১ না করে ২ ও ৩ করবেন না</T>
      </>
    ),
  },
  fingers: {
    caption: "সুচের চারপাশে ৩ সেমি খালি রাখুন",
    draw: () => (
      <>
        <C d="M187 -10V310" c="sky" w={24} />
        <C d="M213 -10V310" c="ivory" w={24} />
        <circle cx={200} cy={130} r={92} fill="#fff" fillOpacity={0.55} stroke={INK} strokeWidth={2.5} strokeDasharray="8 6" />
        <Foot x={200} y={130} />
        <Dim x1={208} y1={130} x2={291} y2={130} />
        <T x={252} y={118} s={16}>৩ সেমি</T>
        <path d="M20 292V226Q20 206 36 206Q50 206 52 220Q56 196 72 198Q88 200 88 218Q96 204 108 212Q118 220 112 240L100 292Z" fill={SKIN} stroke={INK} strokeWidth={3} />
        <path d="M380 292V226Q380 206 364 206Q350 206 348 220Q344 196 328 198Q312 200 312 218Q304 204 292 212Q282 220 288 240L300 292Z" fill={SKIN} stroke={INK} strokeWidth={3} />
        <T x={62} y={184} s={16}>বাঁ হাত</T>
        <T x={340} y={184} s={16}>ডান হাত</T>
        <T x={70} y={40} s={16}>আঙুল বৃত্তের</T>
        <T x={70} y={60} s={16}>বাইরে</T>
      </>
    ),
  },
  footGap: {
    caption: "সামনে থেকে দেখা: ফুটের নিচের ফাঁক",
    draw: (v) => {
      const two = num(v, "two", 0) === 1;
      const x2 = two ? 290 : 200;
      const single = (x: number) => (
        <>
          <Line d={`M${x - 74} 210H${x + 74}`} w={5} />
          <circle cx={x} cy={186} r={22} fill={hex("ivory")} stroke={INK} strokeWidth={3} />
          <Line d={`M${x - 40} 162H${x + 40}V148H${x + 12}V84H${x - 12}V148H${x - 40}Z`} f="#fff" />
          <Dim x1={x + 56} y1={163} x2={x + 56} y2={207} />
          <T x={x} y={244}>এক কর্ড</T>
          <T x={x} y={268}>০.৪ সেমি</T>
        </>
      );
      return (
        <>
          {single(two ? 100 : 200)}
          {two && (
            <>
              <Line d={`M${x2 - 74} 210H${x2 + 74}`} w={5} />
              <circle cx={x2} cy={186} r={22} fill={hex("ivory")} stroke={INK} strokeWidth={3} />
              <circle cx={x2} cy={141} r={22} fill={hex("mustard")} stroke={INK} strokeWidth={3} />
              <Line d={`M${x2 - 40} 117H${x2 + 40}V103H${x2 + 12}V44H${x2 - 12}V103H${x2 - 40}Z`} f="#fff" />
              <Dim x1={x2 + 56} y1={118} x2={x2 + 56} y2={207} />
              <T x={x2} y={244}>দুই কর্ড</T>
              <T x={x2} y={268}>প্রায় ০.৮ সেমি</T>
            </>
          )}
          <T x={two ? 100 : 200} y={62} s={16}>ফুট</T>
        </>
      );
    },
  },
  needleClear: {
    caption: "চাকা হাতে ঘুরিয়ে দুই দিকেই সুচ দেখুন",
    draw: () => (
      <>
                <Line d="M60 224H158M202 224H300" w={6} />
        <Line d="M96 210V192H128V96H232V192H264V210H212V124H148V210Z" f="#fff" w={2.6} />
        <path d="M168 58V238" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M192 58V238" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeDasharray="10 8" />
        <Ar d="M150 40H208" />
        <T x={176} y={26} s={16}>বাঁয়ে, তারপর ডানে</T>
        <circle cx={346} cy={116} r={36} fill="#fff" stroke={INK} strokeWidth={4} />
        <circle cx={346} cy={116} r={8} fill={INK} />
        <Ar d="M302 92A50 50 0 0 1 384 84" />
        <T x={340} y={178} s={16}>হাতের চাকা</T>
        <T x={190} y={276} s={17}>সুচ ফুট বা প্লেটে লাগবে না</T>
        <T x={92} y={136} s={16}>ফুট</T>
        <T x={76} y={246} s={15}>প্লেট</T>
      </>
    ),
  },
  settings: {
    caption: "শুরুর পরীক্ষার মান, চূড়ান্ত নয়",
    draw: () => (
      <>
        <C d="M170 -10V310" c="mustard" w={56} />
        <C d="M230 -10V310" c="sky" w={56} />
        <Z x1={200} y1={56} x2={200} y2={266} a={34} p={35} w={5} />
        <Dim x1={166} y1={34} x2={234} y2={34} />
        <T x={326} y={34}>চওড়া</T>
        <T x={326} y={56} s={16}>প্রায় ০.৫ সেমি</T>
        <P d="M284 32H244" />
        <Dash d="M166 126H112M234 161H112" w={1.8} />
        <Dim x1={120} y1={127} x2={120} y2={160} />
        <T x={62} y={138}>ঘর</T>
        <T x={62} y={160} s={15}>প্রায় ০.৩</T>
        <T x={62} y={178} s={15}>সেমি</T>
        <T x={330} y={200} s={16}>গতি: সবচেয়ে</T>
        <T x={330} y={220} s={16}>ধীর</T>
      </>
    ),
  },
  pullTest: {
    caption: "দুই কর্ড ধরে দুই দিকে টানুন",
    draw: () => (
      <>
        <C d="M87 60V210" c="mustard" w={24} />
        <C d="M113 60V210" c="sky" w={24} />
        <Z x1={100} y1={64} x2={100} y2={206} a={13} p={11} />
        <Ar d="M62 134H22" />
        <Ar d="M138 134H178" />
        <Ok x={100} y={34} />
        <T x={100} y={244}>খোলে না</T>
        <T x={100} y={268} s={16}>এগিয়ে যান</T>
        <path d="M200 30V280" stroke={INK} strokeOpacity={0.3} strokeWidth={2} />
        <C d="M280 60C264 110 264 160 280 210" c="mustard" w={24} />
        <C d="M314 60C330 110 330 160 314 210" c="sky" w={24} />
        <Z x1={280} y1={70} x2={280} y2={200} a={6} p={11} />
        <Ar d="M246 134H214" />
        <Ar d="M350 134H384" />
        <No x={297} y={34} />
        <T x={297} y={244}>আলাদা হয়</T>
        <T x={297} y={268} s={16}>চওড়া একটু বাড়ান</T>
      </>
    ),
  },
  tension: {
    caption: "নমুনার দুই পিঠ মিলিয়ে দেখুন",
    draw: () => (
      <>
        <C d="M77 60V216" c="ivory" w={24} />
        <C d="M103 60V216" c="ivory" w={24} />
        <Z x1={90} y1={62} x2={90} y2={214} a={14} p={12} />
        <Ok x={90} y={34} />
        <T x={90} y={246} s={17}>পরিষ্কার জিগজ্যাগ</T>
        <T x={90} y={268} s={16}>টান ঠিক</T>
        <path d="M196 30V280" stroke={INK} strokeOpacity={0.3} strokeWidth={2} />
        <C d="M277 60V216" c="ivory" w={24} />
        <C d="M303 60V216" c="ivory" w={24} />
        <path d="M290 62V214" stroke={INK} strokeWidth={5} />
        <path d="M290 62V214" stroke="#fff" strokeWidth={2.4} />
        {[80, 104, 128, 152, 176, 200].map((y) => (
          <path key={y} d={`M283 ${y}H297`} stroke={INK} strokeWidth={3} />
        ))}
        <No x={290} y={34} />
        <T x={290} y={246} s={17}>সুতা সোজা শোয়া</T>
        <T x={290} y={268} s={16}>এই পিঠের টান কমান</T>
      </>
    ),
  },
  tenRows: {
    caption: "১০ সারির চওড়া আড়াআড়ি মাপুন",
    draw: () => (
      <>
        {Array.from({ length: 10 }, (_, i) => (
          <C key={i} d={`M${92 + i * 22} 70V236`} c={i % 2 ? "ivory" : "sky"} w={20} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <Z key={i} x1={103 + i * 22} y1={76} x2={103 + i * 22} y2={230} a={6} p={8} w={1.8} />
        ))}
        {[1, 5, 10].map((n) => (
          <T key={n} x={92 + (n - 1) * 22} y={258} s={17}>{bn(n)}</T>
        ))}
        <Dim x1={81} y1={48} x2={301} y2={48} />
        <T x={191} y={34}>এই চওড়া মাপুন: ৪.০ সেমি?</T>
        <Dim x1={336} y1={70} x2={336} y2={236} />
        <T x={368} y={148} s={16}>২০</T>
        <T x={368} y={168} s={16}>সেমি</T>
        <T x={200} y={288} s={16}>ছবিতে লম্বা ছোট করে আঁকা</T>
      </>
    ),
  },
  markStraight: {
    caption: "মাথা থেকে মেপে দাগ",
    draw: (v) => (
      <>
        <C d="M50 110H410" c={v.cord} w={30} />
        <rect x={50} y={146} width={310} height={34} fill="#fff" stroke={INK} strokeWidth={2.5} />
        {Array.from({ length: 25 }, (_, i) => (
          <path key={i} d={`M${50 + i * 12.5} 146v${i % 5 ? 9 : 17}`} stroke={INK} strokeWidth={1.8} />
        ))}
        <path d="M300 86V140" stroke={INK} strokeWidth={6} />
        <Dim x1={50} y1={66} x2={300} y2={66} />
        <T x={175} y={50} s={20}>{cmT(num(v, "cm", 20))}</T>
        <T x={48} y={212} s={16}>মাথা</T>
        <T x={300} y={212} s={16}>এখানে দাগ</T>
        <P d="M300 196V186" />
        <T x={200} y={262} s={17}>কর্ড টানবেন না, ঢিলা রেখে মাপুন</T>
      </>
    ),
  },
  ovalPins: {
    caption: "দুই মাথার কাছে একটি করে পিন",
    draw: (v) => (
      <>
        <C d="M400 163H70" c={v.cord} w={28} />
        <C d="M70 133H330A15 15 0 0 1 330 163" c={v.cord} w={28} />
        <Pin x1={110} y1={94} x2={110} y2={204} />
        <Pin x1={296} y1={94} x2={296} y2={204} />
        <N x={110} y={64} n={1} />
        <N x={296} y={64} n={2} />
        <T x={200} y={246}>পিন দুই কর্ডের ভেতর দিয়ে</T>
      </>
    ),
  },
  backMark: {
    caption: "এই দাগই পেছনের মাঝখান, এখান থেকেই দেয়াল শুরু",
    draw: (v) => {
      const s = v.shape === "oval" ? 5 : 0;
      const k = v.shape === "oval" ? 14 : 18;
      const r = 5.8 * k;
      const n = 14;
      return (
        <>
          <C d={`M${200 + s * k} ${122 + r - 0.2 * k}H150C110 ${122 + r} 60 ${122 + r - 6} -6 ${122 + r + 14}`} c={v.cord} w={0.4 * k - 1.5} />
          <g transform="translate(200 122) rotate(180)">
            <C d={coilPath(1, n, k, s)} c={v.cord} w={0.4 * k - 1.5} />
          </g>
          <path d={`M200 ${122 + r - 24}V${122 + r + 12}`} stroke="#fff" strokeWidth={10} />
          <path d={`M200 ${122 + r - 24}V${122 + r + 12}`} stroke={INK} strokeWidth={5} />
          <T x={264} y={280}>পেছনের মাঝখান</T>
          <P d={`M230 262L206 ${122 + r + 20}`} />
          <T x={70} y={278} s={16}>কর্ড কাটবেন না</T>
        </>
      );
    },
  },
  tilt: {
    caption: "সামনে থেকে দেখা: তলা বাঁ হাতে কাত, নতুন কর্ড টেবিলে",
    draw: (v) => {
      if (v.wall !== undefined) return tiltClear(num(v, "angle", 85), !!v.wall);
      const a = num(v, "angle", 85);
      const rad = (a * Math.PI) / 180;
      const px = 196;
      const py = 214;
      return (
        <>
          <Line d="M30 236H380" w={5} />
          {Array.from({ length: 7 }, (_, i) => (
            <circle key={i} cx={px - Math.cos(rad) * 27 * i} cy={py - Math.sin(rad) * 27 * i} r={13} fill={hex(i ? "sky" : "sky")} stroke={INK} strokeWidth={3} />
          ))}
          <circle cx={px + 27} cy={py} r={13} fill={hex("ivory")} stroke={INK} strokeWidth={3} />
          <path d={`M${px + 14} 120V204`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <T x={px + 44} y={116} s={16}>সুচ</T>
          <path d={`M${px - 84} ${py}A84 84 0 0 1 ${px - Math.cos(rad) * 84} ${py - Math.sin(rad) * 84}`} fill="none" stroke={INK} strokeWidth={3} markerEnd="url(#hb-a)" />
          <T x={px - 104} y={150} s={22}>{bn(a)}°</T>
          <T x={px - Math.cos(rad) * 180 - (a > 80 ? 60 : 30)} y={34} s={17}>তলা বাঁয়ে তোলা</T>
          <P d={`M300 176L${px + 42} ${py - 6}`} />
          <T x={326} y={168} s={17}>নতুন কর্ড ডানে</T>
          <T x={200} y={272} s={17}>পুরো পাকে একই কোণ রাখুন</T>
        </>
      );
    },
  },
  fourHeights: {
    caption: "চার জায়গায় উচ্চতা মাপুন",
    draw: () => (
      <>
        <Line d="M40 90L58 216Q110 232 162 216L180 90" f={hex("ivory")} />
        <ellipse cx={110} cy={90} rx={70} ry={17} fill="#fff" stroke={INK} strokeWidth={3} />
        <Dim x1={200} y1={92} x2={200} y2={220} />
        <T x={110} y={256} s={17}>টেবিল থেকে মুখ</T>
        <circle cx={310} cy={146} r={56} fill="none" stroke={INK} strokeWidth={15} />
        <circle cx={310} cy={146} r={56} fill="none" stroke={hex("ivory")} strokeWidth={11} />
        <N x={310} y={202} n={1} />
        <N x={254} y={146} n={2} />
        <N x={310} y={90} n={3} />
        <N x={366} y={146} n={4} />
        <T x={310} y={152} s={16}>উপর থেকে</T>
        <T x={310} y={256} s={16}>পার্থক্য ০.৫</T>
        <T x={310} y={276} s={16}>সেমির কম</T>
      </>
    ),
  },
  flipWork: {
    caption: "সারি শেষে উল্টালে নতুন কর্ড আবার ডানে আসে",
    draw: (v) => (
      <>
        <C d="M96 226V94A11 11 0 0 0 74 94V226" c={v.cord} w={20} />
        <C d="M118 78V226" c={v.cord} w={20} />
        <Z x1={107} y1={100} x2={107} y2={222} a={8} p={9} w={2.4} />
        <T x={100} y={34} s={17}>উল্টানোর আগে</T>
        <P d="M46 62L70 82" />
        <T x={48} y={56} s={15}>নতুন কর্ড বাঁয়ে</T>
        <No x={100} y={252} />
        <Ar d="M160 150C176 108 218 108 236 146" />
        <T x={198} y={98} s={17}>উল্টান</T>
        <C d="M304 226V94A11 11 0 0 1 326 94V226" c={v.cord} w={20} />
        <C d="M282 78V226" c={v.cord} w={20} />
        <Z x1={293} y1={100} x2={293} y2={222} a={8} p={9} w={2.4} />
        <T x={304} y={34} s={17}>উল্টানোর পরে</T>
        <P d="M356 62L334 82" />
        <T x={344} y={56} s={15}>নতুন কর্ড ডানে</T>
        <Ok x={304} y={252} />
        <T x={200} y={288} s={15}>নিচের পিঠ এখন ওপরে</T>
      </>
    ),
  },
  layFlat: {
    caption: "পাশ থেকে দেখা: শুধু এক দেয়াল ফুটের নিচে",
    draw: () => (
      <>
        <Line d="M10 226H390" w={5} />
        <path d="M60 210H300" stroke={INK} strokeWidth={19} />
        <path d="M60 210H300" stroke={hex("ivory")} strokeWidth={15} />
        <path d="M60 210Q52 120 120 92Q200 66 292 90" fill="none" stroke={INK} strokeWidth={19} />
        <path d="M60 210Q52 120 120 92Q200 66 292 90" fill="none" stroke={hex("ivory")} strokeWidth={15} />
        <path d="M210 194H330" stroke={INK} strokeWidth={17} />
        <path d="M210 194H330" stroke={hex("mustard")} strokeWidth={13} />
        <Line d="M236 184H292V174H272V130H256V174H236Z" f="#fff" />
        <Ar d="M200 128V94" />
        <T x={200} y={152} s={15}>হাতে তুলে</T>
        <T x={200} y={168} s={15}>সরিয়ে রাখুন</T>
        <T x={196} y={48} s={17}>বিপরীত দেয়াল</T>
        <T x={346} y={172} s={15}>হ্যান্ডেল বা</T>
        <T x={352} y={218} s={15}>স্ট্র্যাপ</T>
        <T x={200} y={258} s={17}>এই দেয়াল টেবিলে শোয়ানো</T>
        <P d="M150 242V224" />
      </>
    ),
  },
  attachMark: {
    caption: "মাঝখান থেকে দুই দিকে সমান মাপে দাগ",
    draw: (v) => {
      const span = num(v, "span", 14);
      const dep = num(v, "depth", 6);
      const legs = num(v, "legs", 0) === 1;
      const k = 150 / span;
      const l = 200 - (span / 2) * k;
      const r = 200 + (span / 2) * k;
      const y = 118;
      const d = Math.min(96, dep * k);
      return (
        <>
          <Rows x={40} y={y} w={320} h={150} c={v.cord === "ivory" ? "#f7f1e4" : hex("ivory")} />
          <T x={74} y={y - 10} s={16}>মুখ</T>
          <Dash d={`M200 ${y - 20}V${legs ? y + 40 : 268}`} />
          {legs ? (
            <>
              <C d={`M${l} ${y + d}V${y - 20}A${(r - l) / 2} ${Math.min(80, (r - l) / 2)} 0 0 1 ${r} ${y - 20}V${y + d}`} c={v.cord} w={20} />
              <Pin x1={l - 26} y1={y + d / 2} x2={l + 24} y2={y + d / 2} />
              <Pin x1={r + 26} y1={y + d / 2} x2={r - 24} y2={y + d / 2} />
              <T x={200} y={y + 66} s={16}>তুলে দেখুন</T>
              <T x={200} y={y + 86} s={16}>সোজা ঝোলে?</T>
            </>
          ) : (
            <>
              <path d={`M${l - 12} ${y + d}h24M${l} ${y}V${y + d}M${r - 12} ${y + d}h24M${r} ${y}V${y + d}`} stroke={INK} strokeWidth={4.5} />
              <Dim x1={l} y1={64} x2={r} y2={64} />
              <T x={200} y={50} s={20}>{cmT(span)}</T>
              <T x={(l + 200) / 2} y={90} s={15}>{bnr(span / 2)}</T>
              <T x={(r + 200) / 2} y={90} s={15}>{bnr(span / 2)}</T>
              <Dim x1={r + 34} y1={y} x2={r + 34} y2={y + d} />
              <T x={r + 62} y={y + d / 2} s={17}>{bnr(dep)}</T>
              <T x={r + 62} y={y + d / 2 + 18} s={15}>সেমি</T>
              <T x={200} y={290} s={16}>মাঝখান</T>
            </>
          )}
        </>
      );
    },
  },
  attachSew: {
    caption: "এক পায়ের সেলাই, ক্রম ধরে",
    draw: (v) => {
      const up = num(v, "upto", 1);
      const own = v.cord === "sky";
      return (
        <>
          <Rows x={40} y={70} w={320} h={214} c={own ? "#a9d2ea" : hex(v.cord === "ivory" ? "mustard" : "ivory")} gap={20} />
          <rect x={156} y={14} width={88} height={222} fill={hex(v.cord)} stroke={INK} strokeWidth={3} />
          {[178, 200, 222].map((x) => (
            <path key={x} d={`M${x} 14V236`} stroke={INK} strokeOpacity={0.4} strokeWidth={1.5} />
          ))}
          <g fill="none" strokeLinejoin="round">
            <path d="M168 88H232V208H168Z" stroke="#fff" strokeWidth={7} />
            <path d="M168 88H232V208H168Z" stroke={INK} strokeWidth={3} strokeDasharray="7 4" />
            {up >= 2 && (
              <>
                <path d="M168 88L232 208M232 88L168 208" stroke="#fff" strokeWidth={7} />
                <path d="M168 88L232 208M232 88L168 208" stroke={INK} strokeWidth={3} strokeDasharray="7 4" />
              </>
            )}
          </g>
          {up >= 3 && <Z x1={152} y1={234} x2={248} y2={234} a={11} p={6} />}
          <T x={92} y={60} s={16}>মুখ</T>
          <N x={138} y={110} n={1} />
          <T x={92} y={116} s={16}>চারকোনা</T>
          {up >= 2 && (
            <>
              <N x={262} y={150} n={2} />
              <T x={306} y={156} s={16}>ক্রস</T>
            </>
          )}
          {up >= 3 && (
            <>
              <N x={132} y={236} n={3} />
              <T x={82} y={242} s={16}>ঘন সেলাই</T>
            </>
          )}
          {up === 1 && <Ar d="M260 92V200" />}
          <Dim x1={336} y1={72} x2={336} y2={236} />
          <T x={328} y={208} s={16} a="end">{bnr(num(v, "depth", 6))} সেমি</T>
        </>
      );
    },
  },
  hang: {
    caption: "৩ কেজি, ১০ মিনিট: এটি পরীক্ষার মান",
    draw: () => (
      <>
        <Line d="M60 30H250" w={6} />
        <Line d="M150 30V46Q150 58 160 58" w={4} />
        <path d="M112 148C112 40 196 40 196 148" fill="none" stroke={INK} strokeWidth={13} />
        <path d="M112 148C112 40 196 40 196 148" fill="none" stroke={hex("mustard")} strokeWidth={9} />
        <Line d="M88 140H222L212 252H98Z" f={hex("ivory")} />
        <Weight x={155} y={196} />
        <circle cx={112} cy={152} r={16} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="5 4" />
        <circle cx={196} cy={152} r={16} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="5 4" />
        <circle cx={318} cy={92} r={38} fill="#fff" stroke={INK} strokeWidth={4} />
        <path d="M318 92V64M318 92L342 104" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <T x={318} y={156}>১০ মিনিট</T>
        <T x={318} y={198} s={16}>গোল দাগের</T>
        <T x={318} y={218} s={16}>জায়গায় সেলাই</T>
        <T x={318} y={238} s={16}>দেখুন</T>
        <T x={155} y={284} s={16}>নিচে নরম কিছু রাখুন</T>
      </>
    ),
  },
  trim: {
    caption: "সুতা ১ সেমি রেখে কাটুন",
    draw: () => (
      <>
        <C d="M20 176H380" c="ivory" w={32} />
        <C d="M20 210H380" c="ivory" w={32} />
        <Z x1={30} y1={193} x2={210} y2={193} a={12} p={12} />
        <path d="M210 190C222 150 212 130 226 96C236 70 226 50 240 26" fill="none" stroke={INK} strokeWidth={4} />
        <Dash d="M186 118H272" w={3} />
        <Scissors x={272} y={100} r={-90} />
        <Dim x1={176} y1={120} x2={176} y2={186} />
        <T x={132} y={158}>১ সেমি</T>
        <T x={322} y={34} s={15}>এই অংশ কেটে ফেলুন</T>
        <T x={200} y={266} s={17}>সেলাইয়ের ওপর কাটবেন না</T>
      </>
    ),
  },
  light: {
    caption: "আলোর সামনে ধরলে ফাঁক ধরা পড়ে",
    draw: () => (
      <>
        <circle cx={66} cy={136} r={32} fill={hex("mustard")} stroke={INK} strokeWidth={3} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <path key={a} d="M42 0H56" transform={`translate(66 136) rotate(${a})`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <C key={i} d={`M170 ${50 + i * 23 + (i > 4 ? 10 : 0)}H330`} c="sky" w={20} />
        ))}
        <path d="M176 159.5H324" stroke="#fff" strokeWidth={8} />
        <path d="M124 146L390 172" stroke={hex("mustard")} strokeWidth={5} strokeDasharray="12 7" />
        <Pin x1={262} y1={126} x2={262} y2={186} />
        <T x={250} y={268} s={17}>আলো ঢোকে = ফাঁক, পিন দিন</T>
        <T x={66} y={214} s={16}>আলো</T>
      </>
    ),
  },
  refill: {
    caption: "একই খাঁজে আবার একবার জিগজ্যাগ",
    draw: () => (
      <>
        <C d="M187 -10V310" c="sky" w={24} />
        <C d="M213 -10V120C224 140 224 170 213 190V310" c="ivory" w={24} />
        <Z x1={200} y1={0} x2={200} y2={96} a={12} p={12} />
        <Z x1={200} y1={214} x2={200} y2={300} a={12} p={12} />
        <Z x1={203} y1={104} x2={203} y2={206} a={16} p={12} w={4} />
        <Ar d="M264 214V104" />
        <T x={322} y={150} s={17}>ফাঁকা</T>
        <T x={322} y={172} s={17}>জায়গার</T>
        <T x={322} y={194} s={17}>ওপর দিয়ে</T>
        <T x={86} y={104} s={16}>আগে পিন</T>
        <T x={86} y={124} s={16}>খুলে নিন</T>
      </>
    ),
  },
  iron: {
    caption: "কাপড়ের ওপর চাপুন, ঘষবেন না",
    draw: () => (
      <>
        <Line d="M20 226H380" w={5} />
        {Array.from({ length: 11 }, (_, i) => (
          <circle key={i} cx={84 + i * 23} cy={211} r={11} fill={hex("ivory")} stroke={INK} strokeWidth={2.5} />
        ))}
        <path d="M50 214Q60 190 90 192H310Q340 190 350 214" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M50 214Q60 190 90 192H310Q340 190 350 214" fill="none" stroke="#fff" strokeWidth={6} />
        <Line d="M130 184H288Q280 122 216 122H176V136H212Q222 146 214 152H150Q136 160 130 184Z" f={TABLE} />
        <Ar d="M210 52V108" />
        <T x={266} y={74}>চাপুন</T>
        <Ok x={174} y={68} />
        <Ar d="M310 152H362" />
        <No x={338} y={128} />
        <T x={92} y={164} s={16}>ভেজা কাপড়</T>
        <P d="M92 170V186" />
        <T x={200} y={262} s={17}>শুকানো পর্যন্ত সমতলে রাখুন</T>
      </>
    ),
  },
  pressMouth: {
    caption: "উপর থেকে দেখা: সামনে ও পেছনে চাপ",
    draw: (v) => {
      const d = num(v, "d", 0);
      return (
        <>
          <Dash d="M200 62A92 74 0 0 1 200 210A92 74 0 0 1 200 62" />
          <path d="M108 104H292A32 32 0 0 1 292 168H108A32 32 0 0 1 108 104Z" fill="#fff" stroke={INK} strokeWidth={15} />
          <path d="M108 104H292A32 32 0 0 1 292 168H108A32 32 0 0 1 108 104Z" fill="none" stroke={hex("ivory")} strokeWidth={11} />
          <Ar d="M200 30V92" />
          <Ar d="M200 242V180" />
          <T x={258} y={44} s={16}>পেছন</T>
          <T x={258} y={236} s={16}>সামনে</T>
          <Dim x1={70} y1={264} x2={330} y2={264} />
          <T x={200} y={290} s={19}>প্রায় {cmT(num(v, "w", 40))}</T>
          {d > 0 && (
            <>
              <Dim x1={360} y1={98} x2={360} y2={174} />
              <T x={366} y={80} s={16}>{bnr(d)} সেমি</T>
            </>
          )}
        </>
      );
    },
  },
  compare: {
    caption: "একটির ওপর একটি রেখে মিলান",
    draw: (v) =>
      v.discs ? (
        <>
          {["mustard", "sky", "ivory", "sky"].map((c, i) => (
            <rect key={i} x={36} y={104 + i * 24} width={136} height={21} rx={10} fill={hex(c)} stroke={INK} strokeWidth={3} />
          ))}
          <Dash d="M36 80V214M172 80V214" />
          <Ok x={104} y={62} />
          <T x={104} y={240} s={17}>কিনারা মিলেছে</T>
          {[136, 136, 160, 136].map((w, i) => (
            <rect key={i} x={296 - w / 2} y={104 + i * 24} width={w} height={21} rx={10} fill={hex(["mustard", "sky", "ivory", "sky"][i])} stroke={INK} strokeWidth={3} />
          ))}
          <No x={296} y={62} />
          <T x={296} y={240} s={17}>একটি বড়</T>
          <T x={200} y={280} s={17}>চারটিতেই ১৪ পাক গুনুন</T>
        </>
      ) : (
        <>
          <C d="M124 250V146A76 76 0 0 1 276 146V250" c={v.cord} w={30} o={0.55} />
          <C d="M118 244V140A76 76 0 0 1 270 140V244" c={v.cord} w={30} />
          <Dim x1={118} y1={272} x2={270} y2={272} />
          <T x={194} y={262} s={17}>{cmT(num(v, "w", 14))}</T>
          <Dim x1={330} y1={66} x2={330} y2={246} />
          <T x={330} y={54} s={17}>{cmT(num(v, "h", 24))}</T>
          <T x={194} y={176} s={16}>দুটিই এক মাপ</T>
        </>
      ),
  },
  cup: {
    caption: "কাপ রেখে টলা পরীক্ষা",
    draw: () => (
      <>
        <Line d="M20 226H190M214 226H384" w={5} />
        <rect x={38} y={208} width={134} height={16} rx={8} fill={hex("sky")} stroke={INK} strokeWidth={3} />
        <Line d="M66 128H144L136 206H74Z" f="#fff" />
        <Line d="M142 144Q168 146 162 166Q156 184 138 182" />
        <Ok x={104} y={98} />
        <T x={104} y={262}>স্থির থাকে</T>
        <path d="M232 204Q300 240 368 204" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <path d="M232 204Q300 240 368 204" fill="none" stroke={hex("sky")} strokeWidth={13} strokeLinecap="round" />
        <g transform="rotate(9 300 210)">
          <Line d="M262 128H338L330 206H270Z" f="#fff" />
        </g>
        <Ar d="M262 112C284 94 326 94 346 116" />
        <No x={300} y={70} />
        <T x={300} y={262}>টলে, সমান করুন</T>
      </>
    ),
  },
  threeStrap: {
    caption: "তিনটি আলাদা কর্ড, দুটি খাঁজ",
    draw: (v) => {
      const s = num(v, "seams", 0);
      return (
        <>
          {["sky", "mustard", "sky"].map((c, i) => (
            <C key={i} d={`M50 ${110 + i * 37}H350`} c={c} w={34} />
          ))}
          <path d="M200 76L190 92L210 108L190 126L210 144L190 162L210 180L200 204" fill="none" stroke="#e4f0f7" strokeWidth={12} />
          {s >= 1 && <Z x1={56} y1={128.5} x2={344} y2={128.5} a={14} p={12} />}
          {s >= 2 && <Z x1={56} y1={165.5} x2={344} y2={165.5} a={14} p={12} />}
          {s === 0 && (
            <>
              <rect x={40} y={86} width={24} height={122} fill="#fff" stroke={INK} strokeWidth={3} />
              <rect x={336} y={86} width={24} height={122} fill="#fff" stroke={INK} strokeWidth={3} />
              <T x={52} y={228} s={15}>টেপ</T>
              <T x={348} y={228} s={15}>টেপ</T>
            </>
          )}
          {s >= 1 && <N x={26} y={128} n={1} />}
          {s >= 2 && <N x={374} y={165} n={2} />}
          <Dim x1={50} y1={66} x2={350} y2={66} />
          <T x={200} y={50} s={20}>১১৩ সেমি</T>
          <T x={200} y={250} s={17}>{s === 0 ? "নীল, মাস্টার্ড, নীল" : s === 1 ? "১: নীল আর মাস্টার্ডের খাঁজ" : "উল্টে নিয়ে ২: দ্বিতীয় খাঁজ"}</T>
          <T x={200} y={278} s={15}>মাঝখান কেটে ছোট করে আঁকা</T>
        </>
      );
    },
  },
  flapPaper: {
    caption: "ফ্ল্যাপের কাগজের ছাঁচ",
    draw: () => (
      <>
        <rect x={82} y={14} width={236} height={272} fill="#fff" stroke={INK} strokeWidth={1.5} />
        <Line d="M104 44H296V133A96 96 0 0 1 104 133Z" f="#f7f1e4" />
        <Dash d="M200 74V229" />
        <Dim x1={104} y1={30} x2={296} y2={30} />
        <T x={200} y={64} s={18}>২১.৬ সেমি</T>
        <Dim x1={334} y1={44} x2={334} y2={229} />
        <T x={364} y={132} s={18}>২০.৮</T>
        <T x={364} y={152} s={16}>সেমি</T>
        <Dim x1={66} y1={44} x2={66} y2={133} />
        <T x={36} y={86} s={17}>১০</T>
        <T x={36} y={105} s={15}>সেমি</T>
        <T x={246} y={150} s={15}>মাঝের দাগ</T>
        <T x={200} y={260} s={16}>গোল মাথা</T>
      </>
    ),
  },
  flapRows: {
    caption: "মাঝখানের U থেকে বাইরে বাড়ে",
    draw: (v) => {
      const up = num(v, "upto", 27);
      const k = 10.2;
      const leg = 10 * k;
      return (
        <>
          <Dash d={`M${200 - 10.8 * k} 40H${200 + 10.8 * k}V${40 + leg}A${10.8 * k} ${10.8 * k} 0 0 1 ${200 - 10.8 * k} ${40 + leg}Z`} />
          {Array.from({ length: up }, (_, i) => {
            const n = up - i;
            const r = (0.4 * n - 0.2) * k;
            return <C key={n} d={`M${200 - r} 40V${40 + leg}A${r} ${r} 0 0 0 ${200 + r} ${40 + leg}V40`} c={n > 24 ? "mustard" : "ivory"} w={2.9} />;
          })}
          <T x={200} y={26} s={16}>সোজা কিনারা: সব মাথা এক লাইনে</T>
          <T x={200} y={284} s={18}>{up === 1 ? "প্রথম U, পা ১০ সেমি" : `${bn(up)} সারি পর্যন্ত`}</T>
          {up === 1 && (
            <>
              <Dim x1={226} y1={40} x2={226} y2={40 + leg} />
              <T x={262} y={100} s={17}>১০ সেমি</T>
            </>
          )}
        </>
      );
    },
  },
  buttonPlace: {
    caption: "বোতাম আগে, ব্যাগে ফ্ল্যাপ পরে",
    draw: () => (
      <>
        <Line d="M104 24H296V113A96 96 0 0 1 104 113Z" f={hex("ivory")} />
        <path d="M112 24V113A88 88 0 0 0 288 113V24" fill="none" stroke={hex("mustard")} strokeWidth={12} />
        <Dash d="M200 24V236" />
        <g transform="translate(200 179)">
          <C d={coilPath(1, 5, 8.9)} c="mustard" w={2.4} />
          <circle r={7.5} fill="none" stroke="#fff" strokeWidth={4.5} />
          <circle r={7.5} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="3 2" />
        </g>
        <Dim x1={318} y1={179} x2={318} y2={209} />
        <Dash d="M204 179H324M204 209H324" w={1.6} />
        <T x={356} y={192} s={17}>৩.৪</T>
        <T x={356} y={210} s={15}>সেমি</T>
        <P d="M94 196L186 180" />
        <T x={56} y={196} s={15}>২ নম্বর</T>
        <T x={56} y={214} s={15}>খাঁজে সেলাই</T>
        <T x={200} y={268} s={17}>বোতামের মাঝখান মাঝের দাগে</T>
      </>
    ),
  },
  flapJoin: {
    caption: "ব্যাগের পেছন দিক",
    draw: (v) => {
      const s = num(v, "seams", 0);
      const y = 92;
      return (
        <>
          <Rows x={60} y={y} w={280} h={186} c={hex("sky")} gap={14} />
          <path d={`M76 ${y + 34}V${y - 40}Q76 ${y - 56} 92 ${y - 56}H308Q324 ${y - 56} 324 ${y - 40}V${y + 34}Z`} fill={hex("ivory")} stroke={INK} strokeWidth={3} />
          <T x={200} y={y - 26} s={16}>ফ্ল্যাপ, ওপর দিয়ে সামনে যায়</T>
          <Dash d={`M60 ${y}H340`} />
          {s >= 1 && <Z x1={82} y1={y + 27} x2={318} y2={y + 27} a={5} p={8} w={2.2} />}
          {s >= 2 && <Z x1={82} y1={y + 12} x2={318} y2={y + 12} a={5} p={8} w={2.2} />}
          <Dim x1={44} y1={y} x2={44} y2={y + 34} />
          <T x={29} y={y + 58} s={15}>২ সেমি</T>
          {s === 0 && (
            <>
              <T x={122} y={y + 76} s={16}>১.২ সেমি ফাঁক</T>
              <P d={`M72 ${y + 60}L67 ${y + 40}`} />
              <T x={280} y={y + 76} s={16}>১.২ সেমি ফাঁক</T>
              <P d={`M328 ${y + 60}L333 ${y + 40}`} />
            </>
          )}
          {s >= 1 && (
            <>
              <N x={362} y={y + 32} n={1} />
              {s >= 2 && <N x={362} y={y + 2} n={2} />}
              <T x={200} y={y + 80} s={17}>{s === 1 ? "১: সোজা কিনারা ধরে প্রথম সেলাই" : "২: প্রথমটির ০.৮ সেমি ওপরে"}</T>
            </>
          )}
          <T x={200} y={y + 160} s={16}>পেছনের দেয়াল</T>
        </>
      );
    },
  },
  sideStrap: {
    caption: "স্ট্র্যাপের দুই মাথা ঠিক মুখোমুখি",
    draw: (v) => {
      const on = num(v, "on", 0) === 1;
      const w = num(v, "w", 2) > 1.5 ? 34 : 24;
      return (
        <>
          <Rows x={36} y={96} w={150} h={150} c={hex(v.body)} gap={13} />
          <rect x={111 - w / 2} y={20} width={w} height={148} fill={hex(v.cord)} stroke={INK} strokeWidth={3} />
          {on && <Pin x1={62} y1={132} x2={150} y2={132} />}
          <Dim x1={204} y1={96} x2={204} y2={168} />
          <T x={240} y={128} s={18}>{bnr(num(v, "depth", 6))}</T>
          <T x={240} y={146} s={15}>সেমি</T>
          <T x={62} y={86} s={15}>মুখ</T>
          <T x={111} y={272} s={16}>পাশ থেকে দেখা</T>
          <ellipse cx={322} cy={170} rx={v.w === 1.2 ? 60 : 50} ry={v.w === 1.2 ? 26 : 50} fill="#fff" stroke={INK} strokeWidth={12} />
          <ellipse cx={322} cy={170} rx={v.w === 1.2 ? 60 : 50} ry={v.w === 1.2 ? 26 : 50} fill="none" stroke={hex(v.body)} strokeWidth={8} />
          {[-1, 1].map((d) => (
            <rect key={d} x={322 + d * (v.w === 1.2 ? 66 : 57) - 5} y={156} width={10} height={28} fill={hex(v.cord)} stroke={INK} strokeWidth={2.5} />
          ))}
          <T x={322} y={176} s={15}>সামনাসামনি</T>
          <T x={322} y={272} s={16}>উপর থেকে দেখা</T>
          <T x={322} y={106} s={15}>পেছন</T>
          <T x={322} y={246} s={15}>সামনে</T>
        </>
      );
    },
  },
  potsPlace: {
    caption: "উপর থেকে দেখা: যেখানে পাত্র ছোঁয়, সেখানেই জোড়া",
    draw: (v) => {
      const s = num(v, "seam", 0);
      const pots: [number, number, string, string][] = [
        [142, 100, "sky", "নীল"],
        [258, 100, "ivory", "সাদা"],
        [200, 200, "mustard", "মাস্টার্ড"],
      ];
      const seams: [number, number][] = [[200, 100], [171, 150], [229, 150]];
      return (
        <>
          {pots.map(([x, y, c, t]) => (
            <g key={c}>
              <circle cx={x} cy={y} r={51} fill="#fff" stroke={INK} strokeWidth={15} />
              <circle cx={x} cy={y} r={51} fill="none" stroke={hex(c)} strokeWidth={11} />
              <T x={x} y={y + 6} s={17}>{t}</T>
            </g>
          ))}
          {seams.map(([x, y], i) => (s === 0 || s === i + 1 ? <N key={i} x={x} y={y} n={i + 1} /> : <circle key={i} cx={x} cy={y} r={5} fill={INK} />))}
          {s === 0 && (
            <>
              <Dim x1={84} y1={28} x2={316} y2={28} />
              <T x={200} y={20} s={17}>১৯.৬ সেমি</T>
            </>
          )}
          <T x={326} y={222} s={16}>{s === 0 ? "৩ জোড়া" : s === 1 ? "১১ সেমি" : "৭ সেমি"}</T>
          <T x={326} y={242} s={15}>{s === 0 ? "পিন দিন" : "ওপর থেকে নিচে,"}</T>
          {s > 0 && <T x={326} y={260} s={15}>আবার ওপরে</T>}
          <T x={74} y={240} s={16}>সামনে</T>
        </>
      );
    },
  },
  handNeedle: {
    caption: "সুচে দুই ফালি সুতা, মাথায় গিঁট",
    draw: () => (
      <>
        <path d="M60 100L250 88Q272 88 272 98Q272 108 250 106Z" fill="#fff" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M244 97H262" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d="M254 97C310 70 350 130 316 176C290 212 220 196 176 218" fill="none" stroke={INK} strokeWidth={3} />
        <path d="M254 97C300 84 334 134 306 168C282 200 218 184 176 218" fill="none" stroke={INK} strokeWidth={3} />
        <circle cx={172} cy={220} r={9} fill={INK} />
        <T x={130} y={72}>মোটা হাতের সুচ</T>
        <T x={336} y={222} s={17}>দুই ফালি</T>
        <T x={124} y={226} s={17}>গিঁট</T>
        <T x={200} y={276} s={16}>আঙুল বাঁচাতে থিম্বল পরুন</T>
      </>
    ),
  },
  clean: {
    caption: "শুকনো ব্রাশে সারি বরাবর ঝাড়ুন",
    draw: () => (
      <>
        {Array.from({ length: 5 }, (_, i) => (
          <C key={i} d={`M30 ${150 + i * 24}H370`} c={i % 2 ? "sky" : "ivory"} w={21} />
        ))}
        <path d="M96 138l10 -12M150 140l-8 -14M120 136q8 -14 16 -4" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
        <Line d="M196 84H290V112H196Z" f={hex("mustard")} />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${201 + i * 7.6} 112v24`} stroke={INK} strokeWidth={2.6} />
        ))}
        <Line d="M282 84L362 40" w={10} />
        <Ar d="M178 60H88" />
        <T x={132} y={44} s={17}>এক দিকে ঝাড়ুন</T>
        <T x={200} y={290} s={16}>আগে ভেজাবেন না</T>
      </>
    ),
  },
  ruler: {
    caption: "স্কেলের পাশে রেখে সোজা ও মাপমতো",
    draw: (v) => {
      const rows = num(v, "rows", 1);
      const w = rows === 1 ? 26 : 22;
      return (
        <>
          {rows > 1 ? (
            Array.from({ length: rows }, (_, i) => <C key={i} d={`M56 ${92 + i * (w + 3)}H344`} c={v.cord} w={w} />)
          ) : (
            <C d="M56 116H344" c={v.cord} w={w} />
          )}
          {Array.from({ length: rows - 1 }, (_, i) => (
            <Z key={i} x1={60} y1={92 + (i + 0.5) * (w + 3)} x2={340} y2={92 + (i + 0.5) * (w + 3)} a={9} p={11} w={2.4} />
          ))}
          <g transform={`translate(0 ${rows > 1 ? 92 + rows * (w + 3) - 8 : 140})`}>
            <rect x={56} y={0} width={288} height={30} fill="#fff" stroke={INK} strokeWidth={2.5} />
            {Array.from({ length: 25 }, (_, i) => (
              <path key={i} d={`M${56 + i * 12} 0v${i % 5 ? 8 : 15}`} stroke={INK} strokeWidth={1.7} />
            ))}
          </g>
          <Dim x1={56} y1={64} x2={344} y2={64} />
          <T x={200} y={48} s={20}>{cmT(num(v, "cm", 70))}</T>
          {rows === 5 && (
            <>
              <Dim x1={364} y1={80} x2={364} y2={204} />
              <T x={366} y={72} s={15}>২ সেমি</T>
            </>
          )}
          <T x={200} y={280} s={17}>{rows > 1 ? `${bn(rows)} সারি, সব সারি সমান লম্বা` : "আগে নিজের কাঁধে মেপে দেখুন"}</T>
        </>
      );
    },
  },
  stand: {
    caption: "খালি রেখে পাশ থেকে দেখুন",
    draw: () => (
      <>
        <Line d="M20 226H184M216 226H380" w={5} />
        <Line d="M52 74H152L142 222H62Z" f={hex("ivory")} />
        <Ok x={102} y={42} />
        <T x={102} y={262}>দাঁড়িয়ে থাকে</T>
        <Line d="M256 222H336C346 180 356 170 350 146C366 130 356 104 334 106L258 112C236 110 232 134 246 148C240 176 248 200 256 222Z" f={hex("ivory")} />
        <Dash d="M244 148H352" />
        <P d="M392 176L360 152" />
        <No x={296} y={42} />
        <T x={296} y={262}>এখানে ভাঁজ</T>
        <T x={296} y={284} s={16}>উচ্চতা মেপে লিখুন</T>
      </>
    ),
  },
};
