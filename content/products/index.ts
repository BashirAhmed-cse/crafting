import { halo, quartet } from "./rounds";
import { harbour, honey } from "./round-bags";
import { cloud, sky, skyline } from "./oval-bags";
import { trio } from "./trio";
import { dawn } from "./dawn";
import { orb } from "./orb";
import { harvest } from "./harvest";
import { gather } from "./gather";
import { bloom } from "./bloom";
import { soleil } from "./soleil";
import { swirl } from "./swirl";
import { rosette } from "./rosette";
import { whisker } from "./whisker";
import { burrow } from "./burrow";
import { lattice } from "./lattice";
import { meander } from "./meander";
import { meadow } from "./meadow";
import { eclipse } from "./eclipse";
import { orbit } from "./orbit";
import { cradle } from "./cradle";
import { filigree } from "./filigree";
import { keepsake } from "./keepsake";
import { solstice } from "./solstice";
import { trove } from "./trove";
import { tandem } from "./tandem";
import { lofty } from "./lofty";
import { tidal } from "./tidal";
import { carousel } from "./carousel";
import { hearth } from "./hearth";
import { reverie } from "./reverie";
import { serene } from "./serene";
import { cadence } from "./cadence";
import { halcyon } from "./halcyon";
import { riviera } from "./riviera";
import { gateway } from "./gateway";
import { meridian } from "./meridian";
import { arcadia } from "./arcadia";
import { fanfare } from "./fanfare";
import { atelier } from "./atelier";
import { flourish } from "./flourish";
import { ripple } from "./ripple";
import { paw } from "./paw";
import { haven } from "./haven";
import type { Product, StageId, Step } from "../types";

/** The handbook eight, easy to hard, then the added products in the owner's order. */
export const products: Product[] = [quartet, halo, honey, harbour, skyline, trio, cloud, sky, haven, flourish, paw, ripple, atelier, dawn, orb, harvest, gather, bloom, soleil, swirl, rosette, whisker, burrow, lattice, meander, meadow, eclipse, orbit, cradle, filigree, keepsake, solstice, trove, tandem, lofty, tidal, carousel, hearth, reverie, serene, cadence, halcyon, riviera, gateway, meridian, arcadia, fanfare];
export const productById = (id: string) => products.find((p) => p.id === id);

export const stages: { id: StageId; title: string; hint: string; en: string }[] = [
  { id: "final", title: "তৈরি পণ্য দেখুন", hint: "সব দিক থেকে ছবি, রঙ ও মাপ", en: "Final product" },
  { id: "size", title: "মাপ বুঝুন", hint: "নকশা, প্রতিটি মাপের মানে, মাপার জায়গা", en: "Size and measurements" },
  { id: "cord", title: "কর্ড প্রস্তুত করুন", hint: "কোন রঙ কতটা, কোথায় বসবে", en: "Cord preparation" },
  { id: "machine", title: "মেশিন তৈরি করুন", hint: "নিরাপত্তা, ফুট, সুচ ও নমুনা পরীক্ষা", en: "Sewing machine" },
  { id: "technique", title: "সেলাই অনুশীলন", hint: "আসল কাজের আগে ছোট টুকরায় হাত পাকান", en: "Sewing technique" },
  { id: "components", title: "অংশগুলো বানান", hint: "একটি করে অংশ, এক এক ধাপ", en: "Components" },
  { id: "assembly", title: "জোড়া দিন", hint: "অংশগুলো কোথায় ও কীভাবে বসবে", en: "Assembly" },
  { id: "finishing", title: "শেষ যত্ন", hint: "সুতা কাটা, ফাঁক ঠিক করা, আকার দেওয়া", en: "Finishing" },
  { id: "quality", title: "মান যাচাই", hint: "সব ঠিক আছে কি না, এক এক করে", en: "Quality check" },
];
export const stageIndex = (id: string) => stages.findIndex((s) => s.id === id);
export const stepsOf = (p: Product, stage: StageId): Step[] => p.steps.filter((s) => s.stage === stage);
