import { useStore } from "../store";
import { trustBadges } from "../data";
import ProductCard from "../components/ProductCard";

export default function Product() {
  const {
    cur,
    qty,
    incQty,
    decQty,
    addCurrent,
    buyNow,
    related,
    shopAll,
    open,
    add,
  } = useStore();

  const curHasCompare = cur.compare != null;
  const curLineTotal = cur.price * qty;

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 22px 40px" }}>
      <button
        data-cur
        onClick={shopAll}
        className="link-tomato"
        style={{ cursor: "pointer", background: "none", border: "none", padding: 0, font: "700 12px 'Space Mono',monospace", letterSpacing: ".1em", textTransform: "uppercase", color: "#8d8375", marginBottom: 22 }}
      >
        ← Back to the shelf
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: 48, alignItems: "start" }}>
        <div style={{ position: "sticky", top: 100 }}>
          <div style={{ position: "relative", background: cur.coverBg, backgroundImage: cur.pattern, backgroundSize: cur.patternSize, border: "3px solid #1B1510", borderRadius: 26, boxShadow: "10px 10px 0 #1B1510", aspectRatio: "4/5", display: "flex", alignItems: "flex-end", padding: 34, transform: "rotate(-1.5deg)" }}>
            {cur.tag && (
              <span style={{ position: "absolute", top: 20, right: 18, background: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, boxShadow: "3px 3px 0 #1B1510", padding: "10px 16px", font: "700 12px/1 'Space Mono',monospace", letterSpacing: ".08em", textTransform: "uppercase", transform: "rotate(6deg)" }}>
                {cur.tag}
              </span>
            )}
            <span style={{ position: "absolute", top: 24, left: 30, font: "700 10px/1 'Space Mono',monospace", letterSpacing: ".24em", textTransform: "uppercase", color: cur.coverFg, opacity: 0.75 }}>
              TabiTabs Press
            </span>
            <span style={{ font: "700 clamp(38px,4vw,58px)/1.06 'Lobster Two',cursive", letterSpacing: 0, color: cur.coverFg, textWrap: "balance" }}>
              {cur.title}
            </span>
          </div>
        </div>

        <div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span style={{ font: "700 11px/1 'Space Mono',monospace", letterSpacing: ".08em", textTransform: "uppercase", border: "2.5px solid #1B1510", borderRadius: 999, padding: "8px 13px", background: "#FFF4E4" }}>{cur.type}</span>
            <span style={{ font: "700 11px/1 'Space Mono',monospace", letterSpacing: ".08em", textTransform: "uppercase", border: "2.5px solid #1B1510", borderRadius: 999, padding: "8px 13px", background: "#FFB92E" }}>Ages {cur.age}</span>
          </div>
          <h1 style={{ font: "700 clamp(40px,5.4vw,72px)/1.04 'Lobster Two',cursive", letterSpacing: 0, margin: "16px 0 0" }}>{cur.title}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
            <span style={{ color: "#FF4E1F", fontSize: 18, letterSpacing: "2px" }}>★★★★★</span>
            <span style={{ font: "700 13px 'Space Mono',monospace" }}>{cur.rating}</span>
            <span style={{ font: "400 13px 'Space Mono',monospace", color: "#8d8375" }}>({cur.reviews} reviews)</span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 18 }}>
            <span style={{ font: "600 52px/1 'Jost',sans-serif" }}>${cur.price}</span>
            {curHasCompare && (
              <span style={{ font: "700 20px 'Space Mono',monospace", color: "#b3a893", textDecoration: "line-through" }}>${cur.compare}</span>
            )}
          </div>
          <p style={{ font: "400 17px/1.55 'Space Grotesk',sans-serif", color: "#4a4437", maxWidth: "52ch", margin: "18px 0 0" }}>{cur.blurb}</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "24px 0 0" }}>
            {cur.inside.map((b) => (
              <div key={b} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ width: 26, height: 26, flex: "none", background: "#23A25D", color: "#FFF4E4", border: "2.5px solid #1B1510", borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", font: "700 13px 'Space Mono',monospace" }}>✓</span>
                <span style={{ font: "500 15.5px 'Space Grotesk',sans-serif" }}>{b}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 14, alignItems: "stretch", margin: "28px 0 0", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", border: "3px solid #1B1510", borderRadius: 999, background: "#FFF4E4", overflow: "hidden" }}>
              <button data-cur onClick={decQty} aria-label="Decrease quantity" className="qty-btn" style={{ cursor: "pointer", background: "none", border: "none", font: "600 24px 'Jost',sans-serif", padding: "0 20px", alignSelf: "stretch" }}>–</button>
              <span style={{ font: "700 18px 'Space Mono',monospace", minWidth: 44, textAlign: "center" }}>{qty}</span>
              <button data-cur onClick={incQty} aria-label="Increase quantity" className="qty-btn" style={{ cursor: "pointer", background: "none", border: "none", font: "600 24px 'Jost',sans-serif", padding: "0 20px", alignSelf: "stretch" }}>+</button>
            </div>
            <button data-cur onClick={addCurrent} className="tt-lift" style={{ cursor: "pointer", flex: 1, minWidth: 230, background: "#FF4E1F", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, font: "600 19px/1 'Jost',sans-serif", padding: "19px 24px" }}>
              Add to cart · ${curLineTotal}
            </button>
          </div>
          <button data-cur onClick={buyNow} className="buy-now" style={{ cursor: "pointer", width: "100%", background: "#1B1510", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, font: "600 16px/1 'Jost',sans-serif", padding: 17, marginTop: 14 }}>
            Buy it now →
          </button>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginTop: 22 }}>
            {trustBadges.map((t) => (
              <div key={t.h} style={{ border: "2.5px solid #1B1510", borderRadius: 16, background: "#FFF4E4", padding: "13px 12px", display: "flex", flexDirection: "column", gap: 3 }}>
                <span style={{ font: "600 13px 'Jost',sans-serif" }}>{t.h}</span>
                <span style={{ font: "400 10.5px/1.35 'Space Mono',monospace", color: "#8d8375" }}>{t.s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 64 }}>
        <h2 style={{ font: "700 clamp(30px,4vw,52px)/1.06 'Lobster Two',cursive", letterSpacing: 0, margin: "0 0 24px" }}>
          Frequently read together<span style={{ color: "#FF4E1F" }}>.</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 24 }}>
          {related.map((item) => (
            <ProductCard key={item.id} product={item} onOpen={open} onAdd={add} />
          ))}
        </div>
      </div>
    </div>
  );
}
