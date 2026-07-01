import type { Product } from "../data";

interface Props {
  product: Product;
  onOpen: (id: string) => void;
  onAdd: (id: string) => void;
}

/** Chunky book card: rotate-on-hover cover, tag sticker, circular add button. */
export default function ProductCard({ product: p, onOpen, onAdd }: Props) {
  const hasCompare = p.compare != null;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%" }}>
      <button
        data-cur
        onClick={() => onOpen(p.id)}
        className="pc-cover"
        style={{
          cursor: "pointer",
          position: "relative",
          aspectRatio: "4/5",
          background: p.coverBg,
          backgroundImage: p.pattern,
          backgroundSize: p.patternSize,
          border: "3px solid #1B1510",
          borderRadius: 18,
          boxShadow: "7px 7px 0 #1B1510",
          overflow: "hidden",
          padding: 20,
          display: "flex",
          alignItems: "flex-end",
          textAlign: "left",
        }}
      >
        {p.tag && (
          <span
            style={{
              position: "absolute",
              top: 14,
              right: 12,
              background: "#FFF4E4",
              color: "#1B1510",
              border: "2.5px solid #1B1510",
              borderRadius: 999,
              padding: "7px 12px",
              font: "700 10px/1 'Space Mono',monospace",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              transform: "rotate(6deg)",
              boxShadow: "3px 3px 0 #1B1510",
            }}
          >
            {p.tag}
          </span>
        )}
        <span
          style={{
            position: "absolute",
            top: 16,
            left: 18,
            font: "700 9px/1 'Space Mono',monospace",
            letterSpacing: ".22em",
            textTransform: "uppercase",
            color: p.coverFg,
            opacity: 0.75,
          }}
        >
          TabiTabs Press
        </span>
        <span
          style={{
            font: "700 clamp(24px,1.8vw,30px)/1.08 'Lobster Two',cursive",
            letterSpacing: 0,
            color: p.coverFg,
            textWrap: "balance",
          }}
        >
          {p.title}
        </span>
      </button>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1, padding: "0 2px" }}>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
          <span style={pill}>{p.type}</span>
          <span style={pill}>Ages {p.age}</span>
        </div>
        <button
          data-cur
          onClick={() => onOpen(p.id)}
          className="pc-title"
          style={{
            cursor: "pointer",
            background: "none",
            border: "none",
            padding: 0,
            textAlign: "left",
            font: "700 22px/1.12 'Lobster Two',cursive",
            letterSpacing: 0,
            color: "#1B1510",
          }}
        >
          {p.title}
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ color: "#FF4E1F", fontSize: 13, letterSpacing: "1.5px" }}>★★★★★</span>
          <span style={{ font: "700 12px 'Space Mono',monospace", color: "#1B1510" }}>{p.rating}</span>
          <span style={{ font: "400 12px 'Space Mono',monospace", color: "#8d8375" }}>({p.reviews})</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginTop: "auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ font: "600 26px/1 'Jost',sans-serif", color: "#1B1510" }}>${p.price}</span>
            {hasCompare && (
              <span style={{ font: "700 14px 'Space Mono',monospace", color: "#b3a893", textDecoration: "line-through" }}>
                ${p.compare}
              </span>
            )}
          </div>
          <button
            data-cur
            onClick={(e) => {
              e.stopPropagation();
              onAdd(p.id);
            }}
            aria-label="Add to cart"
            className="pc-add"
            style={{
              cursor: "pointer",
              width: 52,
              height: 52,
              flex: "none",
              borderRadius: 999,
              background: "#FF4E1F",
              color: "#FFF4E4",
              border: "3px solid #1B1510",
              boxShadow: "4px 4px 0 #1B1510",
              font: "500 26px/1 'Jost',sans-serif",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              paddingBottom: 2,
            }}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

const pill: React.CSSProperties = {
  font: "700 10px/1 'Space Mono',monospace",
  letterSpacing: ".06em",
  textTransform: "uppercase",
  border: "2px solid #1B1510",
  borderRadius: 999,
  padding: "5px 10px",
  background: "#FFF4E4",
};
