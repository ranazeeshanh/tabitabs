/* ============================================================
   Catalog + brand data for TabiTabs Press.
   ============================================================ */

export type Band = "baby" | "toddler" | "preschool" | "all";
export type ProductType =
  | "Storybook"
  | "Board Book"
  | "Flashcards"
  | "Bundle";

export interface Product {
  id: string;
  title: string;
  type: ProductType;
  age: string;
  band: Band;
  price: number;
  rating: string;
  reviews: string;
  tag: string;
  coverBg: string;
  coverFg: string;
  pattern: string;
  patternSize: string;
  blurb: string;
  inside: string[];
  compare?: number;
}

/* cover fill patterns */
export const patterns = {
  dotsLight: "radial-gradient(rgba(255,244,228,.28) 3px, transparent 3.5px)",
  dotsDark: "radial-gradient(rgba(27,21,16,.16) 3px, transparent 3.5px)",
  stripesLight:
    "repeating-linear-gradient(-45deg, rgba(255,244,228,.16) 0 14px, transparent 14px 34px)",
  stripesDark:
    "repeating-linear-gradient(-45deg, rgba(27,21,16,.1) 0 14px, transparent 14px 34px)",
};

const { dotsLight, dotsDark, stripesLight, stripesDark } = patterns;

export const products: Product[] = [
  {
    id: "moon",
    title: "Moon, Are You Awake?",
    type: "Storybook",
    age: "0-1",
    band: "baby",
    price: 14,
    rating: "4.9",
    reviews: "812",
    tag: "Bestseller",
    coverBg: "#2B4BFF",
    coverFg: "#FFF4E4",
    pattern: dotsLight,
    patternSize: "28px 28px",
    blurb:
      "A hushed bedtime call-and-response that helps the littlest listeners wind down — soft rhythms, high-contrast art, and a moon who always answers back.",
    inside: [
      "24 thick board pages",
      "High-contrast newborn art",
      "Rounded, chew-safe corners",
    ],
  },
  {
    id: "truck",
    title: "The Very Loud Truck",
    type: "Storybook",
    age: "1-3",
    band: "toddler",
    price: 16,
    rating: "4.8",
    reviews: "1203",
    tag: "Bestseller",
    coverBg: "#FF4E1F",
    coverFg: "#FFF4E4",
    pattern: stripesLight,
    patternSize: "auto",
    blurb:
      "BEEP! HONK! VROOM! A noisy, joyful romp that turns toddler energy into first words and big belly laughs.",
    inside: ["28 pages", "Sound-word vocabulary", "Wipe-clean cover"],
  },
  {
    id: "count",
    title: "Count With Tabi",
    type: "Board Book",
    age: "1-3",
    band: "toddler",
    price: 15,
    rating: "4.9",
    reviews: "640",
    tag: "New",
    coverBg: "#FFB92E",
    coverFg: "#1B1510",
    pattern: dotsDark,
    patternSize: "26px 26px",
    blurb:
      "One curious cat, ten tiny adventures. Numbers 1 to 10 with touch-and-find friends on every spread.",
    inside: ["1–10 counting", "Finger-trace numerals", "Chunky board pages"],
  },
  {
    id: "abc",
    title: "ABC Big & Small",
    type: "Flashcards",
    age: "3-5",
    band: "preschool",
    price: 18,
    rating: "4.7",
    reviews: "388",
    tag: "",
    coverBg: "#23A25D",
    coverFg: "#FFF4E4",
    pattern: stripesLight,
    patternSize: "auto",
    blurb:
      "52 oversized alphabet cards — uppercase on one side, lowercase on the other — built for messy hands and confident new readers.",
    inside: ["52 coated cards", "Upper + lowercase", "Storage box included"],
  },
  {
    id: "feelings",
    title: "Feelings Are Weather",
    type: "Storybook",
    age: "3-5",
    band: "preschool",
    price: 17,
    rating: "4.9",
    reviews: "502",
    tag: "Editor's pick",
    coverBg: "#7A5CFF",
    coverFg: "#FFF4E4",
    pattern: dotsLight,
    patternSize: "30px 30px",
    blurb:
      "Big emotions, gently explained. A storm passes, the sun returns — and kids learn every feeling is allowed to visit.",
    inside: [
      "32 pages",
      "Social-emotional guide",
      "Parent conversation prompts",
    ],
  },
  {
    id: "sock",
    title: "Where Did The Sock Go?",
    type: "Storybook",
    age: "1-3",
    band: "toddler",
    price: 16,
    rating: "4.8",
    reviews: "274",
    tag: "",
    coverBg: "#FF8FC5",
    coverFg: "#1B1510",
    pattern: stripesDark,
    patternSize: "auto",
    blurb:
      "A silly search around the house that sneaks in first prepositions — under, behind, inside — one lost sock at a time.",
    inside: ["26 pages", "Hide-and-seek flaps", "First position words"],
  },
  {
    id: "farm",
    title: "First Words Farm",
    type: "Flashcards",
    age: "0-1",
    band: "baby",
    price: 18,
    rating: "4.8",
    reviews: "331",
    tag: "",
    coverBg: "#2B4BFF",
    coverFg: "#FFF4E4",
    pattern: stripesLight,
    patternSize: "auto",
    blurb:
      "40 bold word cards of barnyard friends — the classic first-vocabulary starter, redrawn loud and bright.",
    inside: ["40 word cards", "Real-life imagery", "Ring-bound option"],
  },
  {
    id: "library",
    title: "The Starter Library",
    type: "Bundle",
    age: "0-5",
    band: "all",
    price: 99,
    compare: 148,
    rating: "5.0",
    reviews: "1560",
    tag: "Save 33%",
    coverBg: "#1B1510",
    coverFg: "#FFF4E4",
    pattern: dotsLight,
    patternSize: "32px 32px",
    blurb:
      "Ten of our best-loved books in one keepsake box — a complete first shelf that grows from newborn nights to pre-K mornings.",
    inside: [
      "10 hardcover + board books",
      "Grows across ages 0–5",
      "Gift-ready keepsake box",
    ],
  },
];

export const findProduct = (id: string) =>
  products.find((p) => p.id === id);

/* rotations reused by the marquee shelf */
export const marqueeRots = [
  "-3deg",
  "2deg",
  "-1.5deg",
  "3deg",
  "-2deg",
  "1.5deg",
  "-2.5deg",
  "2.5deg",
];

/* hero fan configuration (5 covers) */
export const heroFanDef: { id: string; rot: string; z: number }[] = [
  { id: "feelings", rot: "-24deg", z: 1 },
  { id: "count", rot: "-12deg", z: 3 },
  { id: "moon", rot: "0deg", z: 5 },
  { id: "truck", rot: "12deg", z: 4 },
  { id: "abc", rot: "24deg", z: 2 },
];

export interface AgeBand {
  range: string;
  label: string;
  desc: string;
  bg: string;
  fg: string;
  band: Band;
}

export const ageBands: AgeBand[] = [
  {
    range: "0–1",
    label: "Baby",
    desc: "High-contrast board books & first words for brand-new humans.",
    bg: "#2B4BFF",
    fg: "#FFF4E4",
    band: "baby",
  },
  {
    range: "1–3",
    label: "Toddler",
    desc: "Loud, silly stories, counting fun & books that survive teeth.",
    bg: "#FFB92E",
    fg: "#1B1510",
    band: "toddler",
  },
  {
    range: "3–5",
    label: "Pre-K",
    desc: "Letters, big feelings & stories for almost-big kids.",
    bg: "#7A5CFF",
    fg: "#FFF4E4",
    band: "preschool",
  },
];

export interface BundleMini {
  title: string;
  bg: string;
  fg: string;
  pattern: string;
  patternSize: string;
  rot: string;
}

export const bundleMinis: BundleMini[] = [
  {
    title: "Moon, Are You Awake?",
    bg: "#2B4BFF",
    fg: "#FFF4E4",
    pattern: dotsLight,
    patternSize: "28px 28px",
    rot: "-2deg",
  },
  {
    title: "Count With Tabi",
    bg: "#FFB92E",
    fg: "#1B1510",
    pattern: dotsDark,
    patternSize: "26px 26px",
    rot: "2deg",
  },
  {
    title: "Feelings Are Weather",
    bg: "#7A5CFF",
    fg: "#FFF4E4",
    pattern: dotsLight,
    patternSize: "30px 30px",
    rot: "1.5deg",
  },
  {
    title: "The Very Loud Truck",
    bg: "#FF4E1F",
    fg: "#FFF4E4",
    pattern: stripesLight,
    patternSize: "auto",
    rot: "-1.5deg",
  },
];

export interface Review {
  text: string;
  name: string;
  meta: string;
  initial: string;
  bg: string;
  rot: string;
  tape: string;
}

export const reviews: Review[] = [
  {
    text: "The high-contrast art actually held my 4-month-old’s attention. First book that ever did.",
    name: "Priya M.",
    meta: "Baby 0–1",
    initial: "P",
    bg: "#2B4BFF",
    rot: "-1.5deg",
    tape: "#FFB92E",
  },
  {
    text: "“The Very Loud Truck” is requested every single night. Worth every penny and then some.",
    name: "Devon R.",
    meta: "Toddler 1–3",
    initial: "D",
    bg: "#FF4E1F",
    rot: "1deg",
    tape: "#FF8FC5",
  },
  {
    text: "Feelings Are Weather gave us the words for meltdowns. Genuinely changed our evenings.",
    name: "Sam & Kit",
    meta: "Pre-K 3–5",
    initial: "S",
    bg: "#7A5CFF",
    rot: "-.8deg",
    tape: "#23A25D",
  },
];

export const trustBadges = [
  { h: "Free ship $35+", s: "Out in 24 hours" },
  { h: "30-day returns", s: "Love it or send it back" },
  { h: "Chew-safe", s: "Non-toxic, tested" },
];

export const palette = [
  { name: "Paper", hex: "#FFF4E4" },
  { name: "Ink", hex: "#1B1510" },
  { name: "Tomato", hex: "#FF4E1F" },
  { name: "Cobalt", hex: "#2B4BFF" },
  { name: "Sunny", hex: "#FFB92E" },
  { name: "Bubblegum", hex: "#FF8FC5" },
  { name: "Grass", hex: "#23A25D" },
  { name: "Grape", hex: "#7A5CFF" },
];

export const ageChipDefs: { key: Band | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "baby", label: "Baby 0–1" },
  { key: "toddler", label: "Toddler 1–3" },
  { key: "preschool", label: "Pre-K 3–5" },
];

export const typeChipDefs: { key: ProductType | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "Storybook", label: "Storybooks" },
  { key: "Board Book", label: "Board Books" },
  { key: "Flashcards", label: "Flashcards" },
  { key: "Bundle", label: "Bundles" },
];
