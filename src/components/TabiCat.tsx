import type { CSSProperties } from "react";

/**
 * Tabi — the TabiTabs Press mascot (a curious tabby; the name is the whole
 * joke). Flat shapes, thick ink outlines, blinks every ~5s and tilts his head
 * on hover. Scales from favicon to tote bag.
 */
export default function TabiCat({ style }: { style?: CSSProperties }) {
  return (
    <div
      className="tabi"
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        transformOrigin: "50% 85%",
        transition: "transform .2s ease",
        ...style,
      }}
    >
      <svg
        viewBox="0 0 120 120"
        width="100%"
        height="100%"
        style={{ display: "block" }}
        aria-label="Tabi the cat"
        role="img"
      >
        {/* ears */}
        <path d="M32 42 L26 20 L56 36 Z" fill="#F2A81C" stroke="#191712" strokeWidth="5" strokeLinejoin="round" />
        <path d="M88 42 L94 20 L64 36 Z" fill="#F2A81C" stroke="#191712" strokeWidth="5" strokeLinejoin="round" />
        <path d="M35 36 L33 26 L47 35 Z" fill="#E8481F" stroke="#191712" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M85 36 L87 26 L73 35 Z" fill="#E8481F" stroke="#191712" strokeWidth="2.5" strokeLinejoin="round" />
        {/* head */}
        <ellipse cx="60" cy="70" rx="42" ry="38" fill="#F2A81C" stroke="#191712" strokeWidth="5.5" />
        {/* forehead stripes */}
        <path d="M52 40 L56 54 M60 38 L60 53 M68 40 L64 54" stroke="#191712" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* side stripes */}
        <path d="M22 64 L34 66 M22 76 L34 74 M98 64 L86 66 M98 76 L86 74" stroke="#191712" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        {/* eyes (blink) */}
        <g
          style={{
            animation: "tabi-blink 4.6s ease-in-out infinite",
            transformBox: "fill-box",
            transformOrigin: "center",
          }}
        >
          <circle cx="46" cy="68" r="11" fill="#FBF6EC" stroke="#191712" strokeWidth="4" />
          <circle cx="74" cy="68" r="11" fill="#FBF6EC" stroke="#191712" strokeWidth="4" />
          <circle cx="47" cy="69" r="5" fill="#191712" />
          <circle cx="75" cy="69" r="5" fill="#191712" />
          <circle cx="49" cy="67" r="1.6" fill="#FBF6EC" />
          <circle cx="77" cy="67" r="1.6" fill="#FBF6EC" />
        </g>
        {/* nose */}
        <path d="M55 82 L65 82 L60 89 Z" fill="#E8481F" stroke="#191712" strokeWidth="3" strokeLinejoin="round" />
        {/* mouth */}
        <path d="M60 89 L60 94 M60 94 C55 100 49 98 47 94 M60 94 C65 100 71 98 73 94" stroke="#191712" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        {/* whiskers */}
        <path d="M20 84 L40 86 M20 92 L40 90 M100 84 L80 86 M100 92 L80 90" stroke="#191712" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
}
