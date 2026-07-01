import { useStore } from "../store";
import { ageChipDefs, products, typeChipDefs } from "../data";
import ProductCard from "../components/ProductCard";

const label: React.CSSProperties = {
  font: "700 11px 'Space Mono',monospace",
  letterSpacing: ".12em",
  textTransform: "uppercase",
  color: "#8d8375",
  marginRight: 5,
};

export default function Shop() {
  const {
    open,
    add,
    ageFilter,
    typeFilter,
    setAgeFilter,
    setTypeFilter,
    shopList,
  } = useStore();

  const chipStyle = (active: boolean): React.CSSProperties => ({
    cursor: "pointer",
    background: active ? "#1B1510" : "#FFF4E4",
    color: active ? "#FFF4E4" : "#1B1510",
    border: "2.5px solid #1B1510",
    borderRadius: 999,
    font: "600 14px/1 'Jost',sans-serif",
    padding: "11px 17px",
    boxShadow: "3px 3px 0 #1B1510",
  });

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 22px 40px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
        <div>
          <span style={{ display: "inline-block", background: "#FFB92E", border: "2.5px solid #1B1510", borderRadius: 999, padding: "8px 14px", font: "700 11px/1 'Space Mono',monospace", letterSpacing: ".14em", textTransform: "uppercase", transform: "rotate(-2deg)", boxShadow: "3px 3px 0 #1B1510" }}>
            The shelf
          </span>
          <h1 style={{ font: "700 clamp(48px,8vw,110px)/1 'Lobster Two',cursive", letterSpacing: 0, margin: "16px 0 0" }}>
            All the<br />good stuff<span style={{ color: "#FF4E1F" }}>.</span>
          </h1>
        </div>
        <span style={{ font: "700 13px 'Space Mono',monospace", letterSpacing: ".08em", color: "#8d8375", paddingBottom: 10 }}>
          {products.length} books &amp; kits
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, margin: "48px 0 30px" }}>
        <div style={{ display: "flex", gap: 9, flexWrap: "wrap", alignItems: "center" }}>
          <span style={label}>Age</span>
          {ageChipDefs.map((c) => (
            <button key={c.key} data-cur onClick={() => setAgeFilter(c.key)} className="tt-hop" style={chipStyle(ageFilter === c.key)}>
              {c.label}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 9, flexWrap: "wrap", alignItems: "center" }}>
          <span style={label}>Type</span>
          {typeChipDefs.map((c) => (
            <button key={c.key} data-cur onClick={() => setTypeFilter(c.key)} className="tt-hop" style={chipStyle(typeFilter === c.key)}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {shopList.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 24 }}>
          {shopList.map((item) => (
            <ProductCard key={item.id} product={item} onOpen={open} onAdd={add} />
          ))}
        </div>
      ) : (
        <div style={{ border: "3px dashed #1B1510", borderRadius: 22, padding: 50, textAlign: "center", font: "600 20px 'Jost',sans-serif" }}>
          Nothing on this shelf — try a wider age or type!
        </div>
      )}
    </div>
  );
}
