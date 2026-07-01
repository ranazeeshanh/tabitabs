import { useStore } from "../store";
import TabiCat from "../components/TabiCat";

const colHead: React.CSSProperties = {
  font: "700 11px 'Space Mono',monospace",
  letterSpacing: ".12em",
  textTransform: "uppercase",
  color: "#FFB92E",
  marginBottom: 12,
};
const colWrap: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 9,
  font: "500 14px 'Space Grotesk',sans-serif",
  color: "#d8cdbb",
  alignItems: "flex-start",
};
const linkBtn: React.CSSProperties = {
  cursor: "pointer",
  background: "none",
  border: "none",
  padding: 0,
  color: "inherit",
  font: "inherit",
};

const MarqueeText = ({ hidden }: { hidden?: boolean }) => (
  <span
    aria-hidden={hidden || undefined}
    style={{ font: "700 clamp(60px,9vw,120px)/1.25 'Lobster Two',cursive", letterSpacing: 0, padding: "10px 0" }}
  >
    TabiTabs Press <span style={{ color: "#FF4E1F" }}>✦</span> Big ideas for small hands <span style={{ color: "#FFB92E" }}>✦</span>&nbsp;
  </span>
);

export default function Footer() {
  const { shopAll, openLibrary, goBrand } = useStore();
  return (
    <footer style={{ background: "#1B1510", color: "#FFF4E4", borderTop: "3px solid #1B1510", paddingBottom: 96 }}>
      <div style={{ overflow: "hidden", whiteSpace: "nowrap", borderBottom: "2px solid #3d362b" }}>
        <div style={{ display: "inline-flex", animation: "tt-marq 32s linear infinite", willChange: "transform" }}>
          <MarqueeText />
          <MarqueeText hidden />
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "38px 22px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 28 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <span style={{ width: 46, height: 46, background: "#FFB92E", border: "2.5px solid #FFF4E4", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", transform: "rotate(-4deg)" }}>
              <TabiCat style={{ width: 34, height: 34 }} />
            </span>
            <span style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{ font: "700 22px 'Lobster Two',cursive" }}>TabiTabs</span>
              <span style={{ font: "700 8px 'Space Mono',monospace", letterSpacing: ".44em", color: "#FFB92E", marginTop: 3 }}>PRESS</span>
            </span>
          </div>
          <p style={{ font: "400 13px/1.55 'Space Grotesk',sans-serif", color: "#b3a893", margin: "14px 0 0", maxWidth: "30ch" }}>
            Storybooks &amp; learning kits for ages 0–5, made with early-childhood experts.
          </p>
        </div>
        <div>
          <div style={colHead}>Shop</div>
          <div style={colWrap}>
            <button data-cur onClick={shopAll} className="link-tomato" style={linkBtn}>All books</button>
            <button data-cur onClick={openLibrary} className="link-tomato" style={linkBtn}>The Starter Library</button>
            <button data-cur onClick={shopAll} className="link-tomato" style={linkBtn}>Shop by age</button>
          </div>
        </div>
        <div>
          <div style={colHead}>Company</div>
          <div style={colWrap}>
            <button data-cur onClick={goBrand} className="link-tomato" style={linkBtn}>Our brand</button>
            <span>Our experts</span>
            <span>Contact</span>
          </div>
        </div>
        <div>
          <div style={colHead}>Help</div>
          <div style={colWrap}>
            <span>Shipping</span>
            <span>Returns · 30 days</span>
            <span>FAQ</span>
          </div>
        </div>
      </div>
      <div style={{ borderTop: "2px solid #3d362b", padding: "16px 22px", textAlign: "center", font: "400 11px 'Space Mono',monospace", color: "#8d8375", letterSpacing: ".08em" }}>
        © 2026 TABITABS PRESS · MADE FOR MESSY HANDS &amp; CURIOUS MINDS
      </div>
    </footer>
  );
}
