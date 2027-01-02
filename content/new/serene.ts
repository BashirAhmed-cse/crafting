import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { archMeters, archPath, archPlan, only, r1, times, UNSURE, type Arch } from "./cot";
import { HEX, move } from "./draw";
import { cordOn } from "./free";
import { view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, rings, threadOf, topSize, wallPart, wallTable } from "./spec";

/** Serene Vanity Set: a shallow oval tray and two small cups, each with a coiled panel wrapped round the outside. */
export const LEAN = 25, TRAY_ROWS = 7, CUP_ROWS = 20;
export const trayBase = base(11, [["mauve", 16]]), trayWall = leaningWall(trayBase, [["mauve", TRAY_ROWS]], LEAN);
export const cupBase = base(0, [["mauve", 10]]), cupWall = leaningWall(cupBase, [["mauve", CUP_ROWS]], 0);
export const PANEL: Arch = { leg: 11, segs: [{ cord: "mauve", from: 1, to: 10 }] };
export const tray = topSize(trayBase, trayWall), AROUND = Math.PI * 8;
const cord = cordTable([
  ["তলা (ট্রে)", amounts.base(trayBase)], ["দেয়াল (ট্রে)", amounts.wall(trayWall)], ["কাপের তলা, ২টি", times(amounts.base(cupBase), 2)], ["কাপের দেয়াল, ২টি", times(amounts.wall(cupWall), 2)],
  ["মোড়ানো প্যানেল, ২টি", archMeters(PANEL, 2)], ["ফিনিশিং ও জোড়া", only({ mauve: 0.8 })],
]);
/** Where the pieces stand in the pictures. */
export const AT = { tray: [0, -9] as [number, number], cups: [[-6.5, 5.5], [6.5, 5.5]] as [number, number][] };
export const regions = { front: r1([-14.5, -9.4, 29, 10]), side: r1([-18, -9.4, 30, 10]), top: r1([-14.5, -12, 29, 30]), bottom: r1([-14.5, -12, 29, 30]) };
/** The cup wall rolled out flat, with the panel on it. */
export const wrapPlan = (stage: 0 | 1 | 2): Drawing => {
  const W = AROUND, rows = Array.from({ length: CUP_ROWS }, (_, i) => `<rect x="${-W / 2}" y="${-8 + 0.4 * i}" width="${W}" height="0.4" fill="${HEX.mauve}" fill-opacity="0.45" stroke="#12303f" stroke-opacity="0.25" stroke-width="0.05"/>`).join("");
  const panel = Array.from({ length: 10 }, (_, i) => cordOn(archPath(PANEL, i + 1).map(([x, y]) => [y - 9, x + 4] as [number, number]), "mauve")).join("");
  const edge = archPath(PANEL, 10.2).map(([x, y], i) => `${i ? "L" : "M"}${(y - 9).toFixed(2)} ${(-x - 4).toFixed(2)}`).join("");
  return drawing(stage === 2 ? "কিনারা ধরে হাতের সেলাই" : stage ? "কাপের দেয়াল খুলে সমতল করে দেখানো, ওপরে প্যানেল" : "দেয়ালে প্যানেলের শুরু ও শেষের দাগ", [-W / 2, -8.4, W, 8.8], rows + (stage ? panel : "") + `<path d="${edge}" fill="none" stroke="${stage === 2 ? "#a02c2c" : "#12303f"}" stroke-width="${stage === 2 ? 0.26 : 0.16}" ${stage === 2 ? 'stroke-dasharray="0.5 0.4"' : stage ? "" : 'stroke-dasharray="0.5 0.35"'}/>` + (stage === 1 ? move("M-9 -9.6H4", 0.2) : ""), [{ t: `চারপাশ ${cm(W)}`, h: [-W / 2, W / 2, 2.4], from: 0 }, { t: cm(15), h: [-9, 6, -10.8], from: -8 }, { t: cm(8), v: [-8, 0, W / 2 + 1.8], from: W / 2 }]);
};
export const serene: HandbookProduct = {
  views: [
    view("serene", "front", "সামনে থেকে, পুরো সেট", regions.front, [{ t: `ট্রে ${cm(tray.length)}`, h: [-tray.length / 2, tray.length / 2, 2.4], from: 0 }, { t: cm(8), v: [-8, 0, 16.6], from: 10.5 }, { t: cm(tray.height), v: [-tray.height, 0, -16], from: -tray.length / 2 }]),
    view("serene", "side", "পাশে থেকে", regions.side, []),
    view("serene", "top", "উপরে থেকে", regions.top, [{ t: cm(tray.width), v: [9 - tray.width / 2, 9 + tray.width / 2, 16], from: 13 }, { t: `কাপ ${cm(8)}`, h: [2.5, 10.5, -13.4], from: -5.5 }]),
    view("serene", "bottom", "নিচে থেকে", regions.bottom, []),
  ],
  parts: [basePart(trayBase, "ট্রের তলা: ১৬ পাক"), wallPart(trayBase, trayWall, "ট্রের নিচু হেলানো কিনারা: ৭ সারি"), basePart(cupBase, "কাপের তলা: ১০ পাক"), wallPart(cupBase, cupWall, "কাপের দেয়াল: ২০ সারি"), archPlan(PANEL, "মোড়ানোর প্যানেল: ১০টি U, সমতল অবস্থায়")],
  rowTables: [baseTable(trayBase, "ট্রের তলা, প্রতি পাক"), wallTable(trayWall, "ট্রের কিনারা"), baseTable(cupBase, "কাপের তলা, প্রতি পাক"), wallTable(cupWall, "কাপের দেয়াল")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(0.3, true),
  unsure: [UNSURE.first, "৮ সেমি চওড়া কাপ খুব ছোট। মেশিনের হাতার চারপাশে ঘোরানো যাবে কি না, আগে একটি কাপ করে দেখুন।", "প্যানেল হাতে সেলাই করা। ভেতরে মেশিনের ফুট ঢোকার জায়গা নেই।", "ছবির ছোট চামড়ার টুকরাগুলো এই হিসাবে নেই। চাইলে আলাদা কিনে শেষে সেলাই করতে পারেন।", UNSURE.ten, UNSURE.sums],
  steps: [{ title: "ট্রের তলার শুরু", fields: [], frame: 1 }, { title: "ট্রের তলা, ১৬ পাক", fields: [], frame: 2 }, { title: "কিনারা হেলিয়ে তোলা", fields: [], frame: 3 }, { title: "ট্রে শেষ", fields: [], frame: 4 }, { title: "ছোট কাপ, প্যানেল ছাড়া", fields: [], frame: 5 }, { title: "মোড়ানোর প্যানেল, সমতল", fields: [], frame: 6 }, { title: "কাপের গায়ে প্যানেল", fields: [], frame: 7 }, { title: "পুরো সেট", fields: [], frame: 8 }],
};
export const sereneAdjust = adjustOf(16, TRAY_ROWS);
export const sereneArt = drawing("মূল ছবির রঙ", [-13, -16, 26, 23], `${rings(trayBase)}<g transform="translate(-5 -11.5)">${rings(cupBase)}</g><g transform="translate(5 -11.5)">${rings(cupBase)}</g>`, []);
