import { palette } from "../data";
import TabiCat from "../components/TabiCat";
import { doodleCatalog, Squiggle } from "../components/Doodles";

const sectionLabel: React.CSSProperties = {
  font: "700 11px 'Space Mono',monospace",
  letterSpacing: ".16em",
  textTransform: "uppercase",
  color: "#8d8375",
  marginBottom: 16,
};

const specimen: React.CSSProperties = {
  background: "#FFF4E4",
  border: "3px solid #1B1510",
  borderRadius: 22,
  boxShadow: "6px 6px 0 #1B1510",
  padding: 24,
};

export default function Brand() {
  return (
    <div>
      <section style={{ background: "#1B1510", color: "#FFF4E4", borderBottom: "3px solid #1B1510", overflow: "hidden" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 22px", position: "relative" }}>
          <span style={{ display: "inline-block", background: "#FFB92E", color: "#1B1510", border: "2.5px solid #FFF4E4", borderRadius: 999, padding: "9px 15px", font: "700 11px/1 'Space Mono',monospace", letterSpacing: ".14em", textTransform: "uppercase", transform: "rotate(-2deg)" }}>
            The brand system
          </span>
          <h1 style={{ font: "700 clamp(52px,9vw,128px)/.98 'Lobster Two',cursive", letterSpacing: 0, margin: "20px 0 0" }}>
            TabiTabs<br />Press<span style={{ color: "#FF4E1F" }}>.</span>
          </h1>
          <p style={{ font: "400 18px/1.5 'Space Grotesk',sans-serif", color: "#d8cdbb", maxWidth: "50ch", margin: "20px 0 0" }}>
            Sticker-bright, chunky, and impossible to ignore. A playful identity with honest ink outlines — built for messy hands and the grown-ups who love them.
          </p>
          <div style={{ position: "absolute", right: "4%", bottom: -30, width: 190, height: 190, transform: "rotate(6deg)", opacity: 0.98 }}>
            <TabiCat style={{ width: "100%", height: "100%" }} />
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "50px 22px 40px", display: "flex", flexDirection: "column", gap: 52 }}>
        {/* 01 Logo lockup */}
        <div data-reveal>
          <div style={sectionLabel}>01 / Logo lockup</div>
          <div style={{ background: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 26, boxShadow: "9px 9px 0 #1B1510", padding: 44, display: "flex", alignItems: "center", gap: 26, flexWrap: "wrap" }}>
            <span style={{ width: 104, height: 104, flex: "none", background: "#FFB92E", border: "3px solid #1B1510", borderRadius: 24, boxShadow: "5px 5px 0 #1B1510", display: "flex", alignItems: "center", justifyContent: "center", transform: "rotate(-4deg)" }}>
              <TabiCat style={{ width: 78, height: 78 }} />
            </span>
            <span style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{ font: "700 clamp(40px,6vw,72px)/1 'Lobster Two',cursive", letterSpacing: 0 }}>TabiTabs</span>
              <span style={{ font: "700 clamp(13px,2vw,19px)/1 'Space Mono',monospace", letterSpacing: ".5em", color: "#FF4E1F", marginTop: 8 }}>PRESS</span>
            </span>
            <span style={{ marginLeft: "auto", background: "#FF4E1F", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, boxShadow: "4px 4px 0 #1B1510", padding: "13px 20px", font: "700 14px/1 'Space Mono',monospace", letterSpacing: ".26em", transform: "rotate(6deg)" }}>PRESS</span>
          </div>
        </div>

        {/* 02 Mascot + 03 Type */}
        <div data-reveal style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))", gap: 20 }}>
          <div>
            <div style={sectionLabel}>02 / Mascot — Tabi</div>
            <div style={{ background: "#FFB92E", border: "3px solid #1B1510", borderRadius: 26, boxShadow: "7px 7px 0 #1B1510", padding: 34, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, height: "calc(100% - 30px)" }}>
              <div style={{ width: 170, height: 170, background: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: 22 }}>
                <TabiCat style={{ width: "100%", height: "100%" }} />
              </div>
              <p style={{ font: "500 14.5px/1.5 'Space Grotesk',sans-serif", margin: 0, textAlign: "center", maxWidth: "36ch" }}>
                A curious tabby (the name is the whole joke). Flat shapes, thick outlines — scales from favicon to tote bag.
              </p>
            </div>
          </div>
          <div>
            <div style={sectionLabel}>03 / Type</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "calc(100% - 30px)" }}>
              <div style={{ ...specimen, flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ font: "700 15px 'Lobster Two',cursive" }}>Lobster Two</span>
                  <span style={{ font: "400 11px 'Space Mono',monospace", color: "#8d8375" }}>Display · headings</span>
                </div>
                <div style={{ font: "700 44px/1.05 'Lobster Two',cursive", marginTop: 10 }}>Read me a story!</div>
              </div>
              <div style={{ ...specimen, flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ font: "600 15px 'Jost',sans-serif" }}>Jost</span>
                  <span style={{ font: "400 11px 'Space Mono',monospace", color: "#8d8375" }}>UI · buttons &amp; numbers</span>
                </div>
                <div style={{ font: "600 44px/.98 'Jost',sans-serif", letterSpacing: "-.02em", marginTop: 10 }}>Add to cart · $16</div>
              </div>
              <div style={specimen}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ font: "600 15px 'Space Grotesk',sans-serif" }}>Space Grotesk</span>
                  <span style={{ font: "400 11px 'Space Mono',monospace", color: "#8d8375" }}>Body</span>
                </div>
                <p style={{ font: "400 15px/1.5 'Space Grotesk',sans-serif", margin: "10px 0 0" }}>Warm, legible copy for grown-ups shopping at 10pm.</p>
              </div>
              <div style={{ background: "#1B1510", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 22, boxShadow: "6px 6px 0 #FFB92E", padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ font: "700 14px 'Space Mono',monospace" }}>Space Mono</span>
                  <span style={{ font: "400 11px 'Space Mono',monospace", color: "#8d8375" }}>Labels · stickers</span>
                </div>
                <p style={{ font: "400 13px/1.6 'Space Mono',monospace", margin: "10px 0 0" }}>AGES 0–5 · $16.00 · SHIPS 24H</p>
              </div>
              <div style={{ ...specimen, padding: "20px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ font: "600 20px 'Caveat',cursive" }}>Caveat</span>
                  <span style={{ font: "400 11px 'Space Mono',monospace", color: "#8d8375" }}>Annotations</span>
                </div>
                <div style={{ font: "600 24px 'Caveat',cursive", color: "#FF4E1F", marginTop: 6, transform: "rotate(-2deg)" }}>little handwritten asides! ↴</div>
              </div>
            </div>
          </div>
        </div>

        {/* 04 Palette */}
        <div data-reveal>
          <div style={sectionLabel}>04 / Palette</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 14 }}>
            {palette.map((c) => (
              <div key={c.name} className="swatch" style={{ border: "3px solid #1B1510", borderRadius: 18, boxShadow: "5px 5px 0 #1B1510", overflow: "hidden" }}>
                <div style={{ background: c.hex, height: 92, borderBottom: "3px solid #1B1510" }} />
                <div style={{ padding: "11px 13px", background: "#FFF4E4" }}>
                  <div style={{ font: "600 14px 'Jost',sans-serif" }}>{c.name}</div>
                  <div style={{ font: "400 10.5px 'Space Mono',monospace", color: "#8d8375" }}>{c.hex}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 05 Doodlography */}
        <div data-reveal>
          <div style={sectionLabel}>05 / Doodlography</div>
          <div style={{ background: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 26, boxShadow: "9px 9px 0 #1B1510", padding: "30px 30px 34px" }}>
            <p style={{ font: "500 15px/1.5 'Space Grotesk',sans-serif", margin: "0 0 6px", maxWidth: "56ch" }}>
              The hand-drawn layer. Ink-pen doodles scribble energy between the blocks —
              <span style={{ font: "600 20px 'Caveat',cursive", color: "#FF4E1F" }}> drawn wobbly on purpose, like a kid got to the layout first!</span>
            </p>
            <Squiggle size={110} color="#FFB92E" style={{ marginBottom: 20 }} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 14 }}>
              {doodleCatalog.map(({ name, role, Comp }) => (
                <div key={name} className="swatch" style={{ border: "3px solid #1B1510", borderRadius: 18, boxShadow: "5px 5px 0 #1B1510", overflow: "hidden", background: "#FFF4E4" }}>
                  <div style={{ height: 96, borderBottom: "3px solid #1B1510", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFF4E4" }}>
                    <Comp size={name === "Squiggle" || name === "Scribble ring" ? 76 : name === "Curly arrow" || name === "Zigzag" ? 60 : 42} />
                  </div>
                  <div style={{ padding: "11px 13px" }}>
                    <div style={{ font: "600 14px 'Jost',sans-serif" }}>{name}</div>
                    <div style={{ font: "400 10.5px/1.4 'Space Mono',monospace", color: "#8d8375" }}>{role}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 22 }}>
              <span style={{ font: "700 11px/1 'Space Mono',monospace", letterSpacing: ".08em", textTransform: "uppercase", border: "2.5px solid #1B1510", borderRadius: 999, padding: "8px 13px", background: "#FFF4E4" }}>Ink stroke · 4–5px round</span>
              <span style={{ font: "700 11px/1 'Space Mono',monospace", letterSpacing: ".08em", textTransform: "uppercase", border: "2.5px solid #1B1510", borderRadius: 999, padding: "8px 13px", background: "#FFB92E" }}>Any palette color</span>
              <span style={{ font: "700 11px/1 'Space Mono',monospace", letterSpacing: ".08em", textTransform: "uppercase", border: "2.5px solid #1B1510", borderRadius: 999, padding: "8px 13px", background: "#FFF4E4" }}>Decorative only — never UI</span>
            </div>
          </div>
        </div>

        {/* Do / Don't */}
        <div data-reveal style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))", gap: 20 }}>
          <div style={{ background: "#23A25D", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 22, boxShadow: "7px 7px 0 #1B1510", padding: 28 }}>
            <div style={{ font: "700 22px 'Lobster Two',cursive", marginBottom: 12 }}>✓ Do</div>
            <ul style={{ margin: 0, paddingLeft: 20, font: "400 15px/1.8 'Space Grotesk',sans-serif" }}>
              <li>Go oversized — type is the imagery</li>
              <li>Thick 3px ink outlines + hard offset shadows</li>
              <li>Stickers, tilt, and one loud accent per moment</li>
            </ul>
          </div>
          <div style={{ background: "#FF4E1F", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 22, boxShadow: "7px 7px 0 #1B1510", padding: 28 }}>
            <div style={{ font: "700 22px 'Lobster Two',cursive", marginBottom: 12 }}>✕ Don't</div>
            <ul style={{ margin: 0, paddingLeft: 20, font: "400 15px/1.8 'Space Grotesk',sans-serif" }}>
              <li>No gradients, no blur, no soft pastels</li>
              <li>Don't recolor Tabi outside the palette</li>
              <li>Never shrink the headline — cut words instead</li>
            </ul>
          </div>
        </div>

        {/* Tagline */}
        <div data-reveal style={{ background: "#FFB92E", border: "3px solid #1B1510", borderRadius: 26, boxShadow: "9px 9px 0 #1B1510", padding: 46, textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ font: "700 11px 'Space Mono',monospace", letterSpacing: ".2em", textTransform: "uppercase" }}>The tagline</div>
          <div style={{ font: "700 clamp(38px,6.4vw,80px)/1.02 'Lobster Two',cursive", letterSpacing: 0, marginTop: 14 }}>
            Big ideas for<br /><span style={{ color: "#FF4E1F" }}>small hands.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
