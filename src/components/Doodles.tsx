import type { CSSProperties, ReactNode } from "react";

/**
 * The doodle layer — ink-pen scribbles that add hand-drawn energy between
 * the blocks. Drawn wobbly on purpose, like a kid got to the layout first.
 * All decorative: wrapped aria-hidden with pointer-events off.
 */

interface DoodleProps {
  size?: number;
  color?: string;
  style?: CSSProperties;
  wiggle?: boolean;
}

function Wrap({
  children,
  style,
  w,
  h,
  size = 40,
  wiggle,
}: {
  children: ReactNode;
  style?: CSSProperties;
  w: number;
  h: number;
  size?: number;
  wiggle?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-block",
        lineHeight: 0,
        pointerEvents: "none",
        ...style,
      }}
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        width={size}
        height={(size * h) / w}
        className={wiggle ? "tt-wiggle" : undefined}
        style={{ display: "block", overflow: "visible" }}
      >
        {children}
      </svg>
    </span>
  );
}

const stroke = (color: string) => ({
  fill: "none",
  stroke: color,
  strokeWidth: 5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

/** wavy underline — section dividers & underlines */
export function Squiggle({ size = 90, color = "#1B1510", style, wiggle }: DoodleProps) {
  return (
    <Wrap w={100} h={26} size={size} style={style} wiggle={wiggle}>
      <path d="M4 15 C 11 4, 21 4, 28 15 S 45 26, 52 15 S 69 4, 76 15 S 93 24, 96 13" {...stroke(color)} />
    </Wrap>
  );
}

/** four-point sparkle — moments of delight */
export function Sparkle({ size = 34, color = "#1B1510", style, wiggle }: DoodleProps) {
  return (
    <Wrap w={40} h={40} size={size} style={style} wiggle={wiggle}>
      <path d="M20 3 Q 22.5 15, 34 19 Q 22.5 23, 20 36 Q 17.5 23, 5 19 Q 17.5 15, 20 3 Z" {...stroke(color)} strokeWidth={4} />
    </Wrap>
  );
}

/** inward spiral — "keep going" connectors */
export function Loop({ size = 40, color = "#1B1510", style, wiggle }: DoodleProps) {
  return (
    <Wrap w={40} h={40} size={size} style={style} wiggle={wiggle}>
      <path d="M36 19 C 36 30, 28 37, 19 36 C 10 35, 4 28, 5 20 C 6 12, 12 7, 19 8 C 26 9, 30 14, 29 20 C 28 25, 24 28, 19 27 C 15 26, 13 23, 14 19" {...stroke(color)} strokeWidth={4.5} />
    </Wrap>
  );
}

/** curved arrow — pointing at the good stuff */
export function CurlyArrow({ size = 64, color = "#1B1510", style, wiggle }: DoodleProps) {
  return (
    <Wrap w={70} h={52} size={size} style={style} wiggle={wiggle}>
      <path d="M5 8 C 32 0, 57 12, 59 36" {...stroke(color)} />
      <path d="M49 31 L59 38 L64 26" {...stroke(color)} />
    </Wrap>
  );
}

/** stroke heart — parent-love proof points */
export function Heart({ size = 36, color = "#1B1510", style, wiggle }: DoodleProps) {
  return (
    <Wrap w={40} h={38} size={size} style={style} wiggle={wiggle}>
      <path d="M20 33 C 6 23, 2 13, 9 8 C 14 4.5, 19 8, 20 13 C 21 8, 26 4.5, 31 8 C 38 13, 34 23, 20 33 Z" {...stroke(color)} strokeWidth={4.5} />
    </Wrap>
  );
}

/** radiating burst — new & loud announcements */
export function Burst({ size = 40, color = "#1B1510", style, wiggle }: DoodleProps) {
  const s = { ...stroke(color), strokeWidth: 4.5 };
  return (
    <Wrap w={44} h={44} size={size} style={style} wiggle={wiggle}>
      <path d="M22 3 L22 11" {...s} />
      <path d="M22 33 L22 41" {...s} />
      <path d="M3 22 L11 22" {...s} />
      <path d="M33 22 L41 22" {...s} />
      <path d="M8.6 8.6 L14.2 14.2" {...s} />
      <path d="M29.8 29.8 L35.4 35.4" {...s} />
      <path d="M35.4 8.6 L29.8 14.2" {...s} />
      <path d="M14.2 29.8 L8.6 35.4" {...s} />
    </Wrap>
  );
}

/** energy strip — zigzag edges & corners */
export function Zigzag({ size = 76, color = "#1B1510", style, wiggle }: DoodleProps) {
  return (
    <Wrap w={80} h={22} size={size} style={style} wiggle={wiggle}>
      <path d="M3 17 L15 5 L27 17 L39 5 L51 17 L63 5 L75 17" {...stroke(color)} strokeWidth={4.5} />
    </Wrap>
  );
}

/** hand-circled ring — scribbled highlights */
export function ScribbleRing({ size = 90, color = "#1B1510", style, wiggle }: DoodleProps) {
  return (
    <Wrap w={92} h={52} size={size} style={style} wiggle={wiggle}>
      <path d="M46 6 C 70 5, 87 13, 87 26 C 87 39, 66 47, 45 46 C 24 45, 5 38, 5 25 C 5 13, 25 6, 50 7 C 68 8, 81 14, 80 24" {...stroke(color)} strokeWidth={4} />
    </Wrap>
  );
}

/** Tabi's paw — "Tabi was here" */
export function Paw({ size = 34, color = "#1B1510", style, wiggle }: DoodleProps) {
  return (
    <Wrap w={40} h={40} size={size} style={style} wiggle={wiggle}>
      <ellipse cx="12" cy="12" rx="4.4" ry="5.6" fill={color} transform="rotate(-18 12 12)" />
      <ellipse cx="21" cy="9" rx="4.4" ry="5.6" fill={color} />
      <ellipse cx="30" cy="13" rx="4.4" ry="5.6" fill={color} transform="rotate(18 30 13)" />
      <path d="M21 18 C 28 18, 33 23, 33 28 C 33 34, 28 37, 21 37 C 14 37, 9 34, 9 28 C 9 23, 14 18, 21 18 Z" fill={color} />
    </Wrap>
  );
}

/** Catalog for the Brand page's Doodlography section. */
export const doodleCatalog: {
  name: string;
  role: string;
  Comp: (p: DoodleProps) => ReactNode;
}[] = [
  { name: "Squiggle", role: "Underlines & dividers", Comp: Squiggle },
  { name: "Sparkle", role: "Moments of delight", Comp: Sparkle },
  { name: "Loop", role: "Keep-going connectors", Comp: Loop },
  { name: "Curly arrow", role: "Points at the good stuff", Comp: CurlyArrow },
  { name: "Heart", role: "Parent-love proof", Comp: Heart },
  { name: "Burst", role: "New & loud announcements", Comp: Burst },
  { name: "Zigzag", role: "Energy strips & corners", Comp: Zigzag },
  { name: "Scribble ring", role: "Hand-circled highlights", Comp: ScribbleRing },
  { name: "Paw", role: "Tabi was here", Comp: Paw },
];
