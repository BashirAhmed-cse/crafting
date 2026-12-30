import type { Amount, BaseSpec, WallSpec } from "@/content/types";

/** The handbook counts one sewn row as 0.4 cm (ten rows = 4.0 cm). Not yet tested on her machine. */
export const ROW = 0.4;
/** The handbook weight guess, in grams per metre. */
export const GRAMS = [7, 8] as const;

export const roundDiameter = (turns: number, row = ROW) => 2 * row * turns;
export const ovalSize = (straight: number, turns: number, row = ROW) => ({ length: straight + 2 * row * turns, width: 2 * row * turns });
/** Size of a base after turn n, with the opening in the middle if there is one. */
export const baseSize = (b: BaseSpec, n = b.turns) => {
  const o = ovalSize(b.straight, n);
  return b.open ? { length: o.length + 2 * b.open, width: o.width + 2 * b.open } : o;
};
/** An opening makes every turn longer by its rounded ends. For cord lengths only. */
export const cordStraight = (b: BaseSpec) => b.straight + Math.PI * (b.open ?? 0);
/** Cord in one turn, cm: two straights plus a circle through the middle of the cord. */
export const turnCm = (n: number, straight = 0, row = ROW) => 2 * straight + Math.PI * (2 * row * n - row);
export const baseCm = (from: number, to: number, straight = 0, row = ROW) => {
  let t = 0;
  for (let n = from; n <= to; n++) t += turnCm(n, straight, row);
  return t;
};

/** Outer distance around the wall at row n, read between two rows of the handbook table. */
export function aroundAt(wall: WallSpec, n: number) {
  const t = wall.table;
  if (n <= t[0].n) return t[0].around;
  for (let i = 1; i < t.length; i++)
    if (n <= t[i].n) {
      const a = t[i - 1];
      const b = t[i];
      return a.around + ((b.around - a.around) * (n - a.n)) / (b.n - a.n);
    }
  return t[t.length - 1].around;
}
/** Height of the wall after row n. */
export const heightAt = (wall: WallSpec, n: number) => {
  if (!wall.curve) return n * (wall.rise ?? ROW);
  const t = wall.table;
  const i = Math.min(Math.floor(n), t.length);
  const h = (k: number) => (k < 1 ? 0 : t[Math.min(k, t.length) - 1].height);
  return h(i) + (h(i + 1) - h(i)) * (n - i);
};
/** Cord for wall rows. Row 1 is the last turn of the base, so it is never counted here. */
export const wallCm = (wall: WallSpec, from: number, to: number) => {
  let t = 0;
  for (let n = Math.max(2, from); n <= to; n++) t += aroundAt(wall, n) - Math.PI * ROW;
  return t;
};
export const cordsOfBase = (b: BaseSpec): Amount => {
  const r: Amount = { ivory: 0, mustard: 0, sky: 0 };
  for (const s of b.segs) r[s.cord] = (r[s.cord] ?? 0) + baseCm(s.from, s.to, cordStraight(b)) / 100;
  return r;
};
export const cordsOfWall = (w: WallSpec): Amount => {
  const r: Amount = { ivory: 0, mustard: 0, sky: 0 };
  for (const s of w.segs) r[s.cord] = (r[s.cord] ?? 0) + wallCm(w, s.from, s.to) / 100;
  return r;
};
