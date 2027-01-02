export type CottonCord = "ivory" | "mustard" | "sky";
/** 4mm jute cord, in the colours of the owner's photos. Used only by the jute products. */
export type JuteCord = "olive" | "sage" | "jute" | "brown" | "cream" | "pale";
/** 4mm cotton cord in colours read from the photos of January 2027. Not in the house yet. */
export type BuyCord = "tan" | "stone" | "mauve" | "straw" | "khaki" | "caramel" | "coffee" | "black" | "white" | "denim" | "rust" | "forest" | "mint";
export type Cord = CottonCord | JuteCord | BuyCord;
/** Metres (or any amount) per colour. The three cotton colours are always there, jute colours only where used. */
export type Amount = Record<CottonCord, number> & { [other: string]: number };
/** Products added after the handbook, from the owner's reference photos. */
export type JuteId = "burrow" | "lattice" | "meander" | "meadow" | "eclipse" | "orbit" | "cradle" | "filigree" | "keepsake";
/** The sixteen cotton products of January 2027. */
export type CottonId = "solstice" | "trove" | "tandem" | "lofty" | "tidal" | "carousel" | "hearth" | "reverie" | "serene" | "cadence" | "halcyon" | "riviera" | "gateway" | "meridian" | "arcadia" | "fanfare";
export type NewId = JuteId | CottonId | "haven" | "flourish" | "paw" | "ripple" | "atelier" | "dawn" | "orb" | "harvest" | "gather" | "bloom" | "soleil" | "swirl" | "rosette" | "whisker";
export type ProductId = "quartet" | "halo" | "honey" | "harbour" | "skyline" | "trio" | "cloud" | "sky" | NewId;

/** The labels used everywhere to say how sure a figure is. */
export type Status = "observed" | "unverified" | "reference" | "proposed" | "estimated" | "prototype" | "tested" | "actual";

export type StageId = "final" | "size" | "cord" | "machine" | "technique" | "components" | "assembly" | "finishing" | "quality";
export type StepStage = "cord" | "machine" | "technique" | "components" | "assembly" | "finishing";

/** A run of turns or rows sewn in one colour. Both ends are included. */
export interface Seg {
  cord: Cord;
  from: number;
  to: number;
}
export interface BaseSpec {
  shape: "round" | "oval";
  turns: number;
  /** First straight cord in cm. 0 for round work. */
  straight: number;
  /** Half the width of an opening left in the middle, in cm. The first turn goes around it. */
  open?: number;
  segs: Seg[];
}
export interface WallPoint {
  n: number;
  height: number;
  around: number;
}
export interface WallSpec {
  rows: number;
  segs: Seg[];
  /** Front width at the bottom and at the top, for drawing only. */
  bottomW: number;
  topW: number;
  /** Height added by one row in cm. 0.4 unless the wall leans. */
  rise?: number;
  /** The lean changes from row to row, so height and width are read from the table, which then has every row. */
  curve?: true;
  table: WallPoint[];
}
export interface UShape {
  cord: Cord;
  span: number;
  height: number;
  /** Length of each row in cm, inside to outside. */
  lens: number[];
}

export type SymbolId =
  | "cords" | "cut" | "gap" | "straight" | "curve" | "turn" | "end" | "join" | "ovalstart" | "ovalends" | "rise" | "wall" | "climb" | "seat"
  | "tape" | "handle" | "strap" | "box" | "flat" | "round" | "dia" | "rect" | "corner" | "square" | "flap" | "pots" | "narrow" | "practice";

export type Diagram =
  /** Original handbook drawing. `crop` shows one panel: x, y, width, height. */
  | { k: "symbol"; id: SymbolId; crop?: [number, number, number, number]; caption?: string }
  /** Original 3D step picture from the handbook. */
  | { k: "frame"; product: ProductId; step: number }
  | { k: "part"; product: ProductId; index: number }
  | { k: "view"; product: ProductId; index: number }
  | { k: "coil"; base: BaseSpec; from: number; to: number }
  | { k: "wall"; wall: WallSpec; from: number; to: number }
  | { k: "u"; u: UShape; upTo: number }
  /** A drawing made for one product. */
  | { k: "draw"; d: Drawing }
  | { k: "hank"; cord: Cord; meters: string }
  | { k: "scene"; id: SceneId; v?: Record<string, number | string>; caption?: string };

export type SceneId =
  | "slantCut" | "pins" | "crossLock" | "tapeEnds" | "hankRight" | "powerOff" | "fingers" | "footGap" | "needleClear" | "settings" | "pullTest" | "tension"
  | "tenRows" | "markStraight" | "ovalPins" | "backMark" | "tilt" | "fourHeights" | "flipWork" | "layFlat" | "attachMark" | "attachSew" | "hang" | "trim" | "light"
  | "refill" | "iron" | "pressMouth" | "compare" | "cup" | "threeStrap" | "flapPaper" | "flapRows" | "buttonPlace" | "flapJoin" | "sideStrap" | "potsPlace" | "handNeedle" | "clean" | "ruler" | "stand";

export interface Step {
  id: string;
  stage: StepStage;
  /** Component id when the step makes a component. */
  part?: string;
  title: string;
  /** The one action of this screen, in one to three short sentences. */
  action: string[];
  making: string;
  needs?: { cord?: Cord; text: string }[];
  dims?: string[];
  cord?: string;
  /** Where the work of this step begins. */
  start?: string;
  needle?: string;
  direction?: string;
  hold?: string;
  count?: string;
  look: string;
  result: string;
  warning?: string;
  mistakes?: MistakeId[];
  diagrams: Diagram[];
  /** Number of the original handbook step this comes from. */
  source?: number;
  topic?: TopicId;
  status: Status;
  /** True when the advice is ours and not from the handbook. */
  extra?: boolean;
}

export interface Component {
  id: string;
  name: string;
  nameBn: string;
  count?: string;
  preview: Diagram;
  dims: string[];
  /** Coil this part is made of, when it is not the main base. */
  disc?: BaseSpec;
  cords: { cord: Cord; meters: number | null }[];
  cordNote?: string;
  start: string;
  position: string;
  direction: string;
  checkpoints: string[];
  mistakes: MistakeId[];
  inspect: string[];
}

export interface Measure {
  id: string;
  label: string;
  value: string;
  what: string;
  where: string;
  tool: string;
  mark: string;
  check: string;
  /** Why this size was chosen. */
  why?: string;
  status: Status;
}
/** What has to be tried before the product can be trusted. */
export type TestKind = "ready" | "sample" | "machine" | "load" | "method";

export interface Drawing {
  viewBox: string;
  sw: number;
  inner: string;
  caption: string;
}
/** Another way to share the three colours over the same turns and rows. */
export interface Palette {
  name: string;
  note: string;
  draw: Drawing;
  cords: Amount;
}

export interface Product {
  id: ProductId;
  name: string;
  kind: string;
  groups: ("bags" | "decor" | "dining" | "storage")[];
  levels: ("beginner" | "intermediate" | "advanced")[];
  difficulty: string;
  short: string;
  size: string;
  hours: string;
  weight: string;
  cordM: number;
  threadM: number;
  hero: { src: string; w: number; h: number };
  /** The owner's own photo is the main picture, unchanged, and the guide makes exactly that product. */
  exact?: true;
  /** Set on the products made of 4mm jute cord. All others are cotton. */
  material?: "jute";
  feasible: string;
  explain: string[];
  features: string[];
  closeUps: { step: number; label: string }[];
  measures: Measure[];
  base?: BaseSpec;
  /** `part` and `count`: a second kind of wall made several times, such as the five bowls of a set. */
  walls: { label: string; spec: WallSpec; part?: string; count?: number }[];
  /** Where each colour goes, in the order she will use it. */
  cordOrder: string[];
  components: Component[];
  assemblyNote: string;
  /** Use, test class and place in the making order. Only on the products of January 2027. */
  plan?: { purpose: string; tests: TestKind[]; order: number; of: number; orderWhy: string; testText: string; assumptions: string[] };
  steps: Step[];
  extraChecks: { id: string; title: string; detail: string }[];
  /** Things to gather besides cord, thread and the usual tools. */
  tools?: { id: string; title: string; detail?: string }[];
  palettes?: Palette[];
  /** Only for products that come from a reference photo and not from the handbook. */
  /** What the coiled base is called on this product, when it does not end up at the bottom. */
  baseName?: string;
  origin?: { photo: { src: string; w: number; h: number }; seen: string[]; changed: string[]; unknown: string[] };
}

export type MistakeId =
  | "gap" | "miss" | "skip" | "tension" | "center" | "notround" | "ends" | "bowl" | "wave" | "fold" | "leanout" | "leanin" | "oneside" | "collapse"
  | "bulky" | "rimstep" | "twist" | "handles" | "weak" | "foot" | "narrow" | "flapedge" | "tangle" | "count";
export type TopicId =
  | "machine" | "zigzag" | "position" | "round" | "oval" | "square" | "curves" | "walls" | "joining" | "colour" | "handles" | "edges" | "quality" | "safety";
