"use client";
import { useSyncExternalStore } from "react";
import type { Cord } from "@/content/types";

/** One attempt at making a product. Everything here is measured by her, never copied from the handbook. */
export interface ProtoRecord {
  id: string;
  product: string;
  date: string;
  cord: Partial<Record<Cord, string>>;
  minutes: string;
  dims: Record<string, string>;
  machine: { zigzag: string; stitch: string; needle: string; thread: string; tenRows: string };
  problems: string;
  fixes: string;
  notes: string;
  photos: string[];
}
export interface Studio {
  v: 1;
  /** Finished step ids per product. */
  done: Record<string, string[]>;
  /** "final" and "size" once she has read those stages. */
  marks: Record<string, string[]>;
  /** Ticked checklist lines. Quality lines start with "q:". */
  checks: Record<string, string[]>;
  last: Record<string, string>;
  recent: string[];
  completed: Record<string, string>;
  /** Measured width of ten sewn rows, in cm. */
  tenRows: number | null;
  /** Measured weight of ten metres of cord, in grams. */
  grams10: number | null;
  /** The same two tests done with jute cord. Cotton results are never used for jute. */
  tenRowsJute: number | null;
  grams10Jute: number | null;
  records: ProtoRecord[];
}
const KEY = "cottoncraft:v1";
const EMPTY: Studio = { v: 1, done: {}, marks: {}, checks: {}, last: {}, recent: [], completed: {}, tenRows: null, grams10: null, tenRowsJute: null, grams10Jute: null, records: [] };

let state: Studio | null = null;
let failed = false;
const subs = new Set<() => void>();

function clean(x: unknown): Studio {
  return x && typeof x === "object" ? { ...EMPTY, ...(x as Partial<Studio>), v: 1 } : EMPTY;
}
function read(): Studio {
  if (state) return state;
  try {
    state = clean(JSON.parse(localStorage.getItem(KEY) ?? "null"));
  } catch {
    state = EMPTY;
  }
  return state;
}
const emit = () => subs.forEach((f) => f());
export function update(fn: (s: Studio) => Partial<Studio>) {
  // Another tab may have saved since we last read.
  state = null;
  const now = read();
  state = { ...now, ...fn(now) };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    failed = false;
  } catch {
    failed = true;
  }
  emit();
}
function subscribe(f: () => void) {
  subs.add(f);
  const other = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = null;
      f();
    }
  };
  window.addEventListener("storage", other);
  return () => {
    subs.delete(f);
    window.removeEventListener("storage", other);
  };
}
export const useStudio = () => useSyncExternalStore(subscribe, read, () => EMPTY);
/** False while the server HTML is showing, so nothing flashes "not started". */
export const useReady = () => useSyncExternalStore(subscribe, () => true, () => false);
export const useSaveFailed = () => useSyncExternalStore(subscribe, () => failed, () => false);

const put = (m: Record<string, string[]>, k: string, id: string, on: boolean) => {
  const rest = (m[k] ?? []).filter((x) => x !== id);
  return { ...m, [k]: on ? [...rest, id] : rest };
};
export const setDone = (p: string, id: string, on: boolean) => update((s) => ({ done: put(s.done, p, id, on) }));
export const setMark = (p: string, id: string, on: boolean) => update((s) => ({ marks: put(s.marks, p, id, on) }));
export const setCheck = (p: string, id: string, on: boolean) => update((s) => ({ checks: put(s.checks, p, id, on) }));
export const visit = (p: string, step?: string) =>
  update((s) => ({ recent: [p, ...s.recent.filter((x) => x !== p)].slice(0, 8), ...(step ? { last: { ...s.last, [p]: step } } : {}) }));
export const restart = (p: string) =>
  update((s) => {
    const drop = <T,>(m: Record<string, T>) => Object.fromEntries(Object.entries(m).filter(([k]) => k !== p)) as Record<string, T>;
    return { done: drop(s.done), marks: drop(s.marks), checks: drop(s.checks), last: drop(s.last), completed: drop(s.completed) };
  });
export const replaceAll = (x: unknown) => update(() => clean(x));

/** What the browser needs to work out progress for one product. */
export interface Shape {
  id: string;
  name: string;
  steps: { id: string; stage: string; title: string; part?: string }[];
  checks: string[];
}
export function progressOf(s: Studio, p: Shape) {
  const done = new Set(s.done[p.id]);
  const ticks = new Set(s.checks[p.id]);
  const marks = new Set(s.marks[p.id]);
  const steps = p.steps.filter((x) => done.has(x.id)).length;
  const checks = p.checks.filter((x) => ticks.has(x)).length;
  const total = p.steps.length + p.checks.length + 2;
  const n = steps + checks + (marks.has("final") ? 1 : 0) + (marks.has("size") ? 1 : 0);
  const stage = (id: string) => {
    if (id === "final" || id === "size") return { done: marks.has(id) ? 1 : 0, total: 1 };
    if (id === "quality") return { done: checks, total: p.checks.length };
    const list = p.steps.filter((x) => x.stage === id);
    return { done: list.filter((x) => done.has(x.id)).length, total: list.length };
  };
  const open = p.steps.find((x) => !done.has(x.id));
  /** Where the big button should lead. */
  const next = n === 0 || !marks.has("final") ? `/products/${p.id}/final` : !marks.has("size") ? `/products/${p.id}/size` : open ? `/products/${p.id}/steps/${open.id}` : `/products/${p.id}/quality`;
  return { n, total, pct: total ? Math.floor((n / total) * 100) : 0, steps, checks, stage, next, open, started: n > 0, allChecks: checks === p.checks.length };
}
