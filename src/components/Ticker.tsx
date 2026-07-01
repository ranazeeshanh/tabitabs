const items = [
  "✦ Free shipping over $35",
  "✦ 10% off first order — code HELLO10",
  "✦ Ships in 24 hours",
  "✦ 30-day love-it guarantee",
];

const row: React.CSSProperties = {
  display: "inline-flex",
  gap: 38,
  padding: "9px 19px",
  font: "700 11px/1 'Space Mono',monospace",
  letterSpacing: ".12em",
  textTransform: "uppercase",
};

/** Top promo marquee. */
export default function Ticker() {
  return (
    <div
      style={{
        background: "#FF4E1F",
        color: "#FFF4E4",
        borderBottom: "3px solid #1B1510",
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          animation: "tt-marq 24s linear infinite",
          willChange: "transform",
        }}
      >
        <div style={row}>
          {items.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div style={row} aria-hidden="true">
          {items.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
