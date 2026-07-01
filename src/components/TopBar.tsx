import { useStore } from "../store";
import TabiCat from "./TabiCat";

/** Sticky top bar: logo → home, tagline aside, cart button with count. */
export default function TopBar() {
  const { goHome, goCart, count } = useStore();
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 900,
        background: "#FFF4E4",
        borderBottom: "3px solid #1B1510",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "10px 22px",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <button
          data-cur
          onClick={goHome}
          className="tt-logo"
          style={{
            cursor: "pointer",
            background: "none",
            border: "none",
            padding: 0,
            display: "flex",
            alignItems: "center",
            gap: 11,
            marginRight: "auto",
          }}
        >
          <span
            style={{
              width: 46,
              height: 46,
              flex: "none",
              background: "#FFB92E",
              border: "3px solid #1B1510",
              borderRadius: 14,
              boxShadow: "3px 3px 0 #1B1510",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: "rotate(-4deg)",
            }}
          >
            <TabiCat style={{ width: 34, height: 34 }} />
          </span>
          <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1 }}>
            <span style={{ font: "700 24px/1 'Lobster Two',cursive", letterSpacing: 0 }}>TabiTabs</span>
            <span style={{ font: "700 9px/1 'Space Mono',monospace", letterSpacing: ".44em", color: "#FF4E1F", marginTop: 3 }}>
              PRESS
            </span>
          </span>
        </button>
        <span style={{ font: "600 16px 'Caveat',cursive", color: "#8d8375", transform: "rotate(-2deg)" }}>
          big ideas for small hands ↴
        </span>
        <button
          data-cur
          onClick={goCart}
          className="tt-lift"
          style={{
            cursor: "pointer",
            background: "#1B1510",
            color: "#FFF4E4",
            border: "3px solid #1B1510",
            borderRadius: 999,
            font: "600 14px/1 'Jost',sans-serif",
            letterSpacing: ".02em",
            padding: "12px 18px",
            display: "flex",
            alignItems: "center",
            gap: 9,
            // shadow-lift variant: tomato shadow, 3→5px, softer press
            ["--sc" as string]: "#FF4E1F",
            ["--sh" as string]: "3px",
            ["--sh-h" as string]: "5px",
            ["--press-x" as string]: "2px",
            ["--press-y" as string]: "2px",
          }}
        >
          Cart
          <span
            style={{
              background: "#FF4E1F",
              border: "2px solid #FFF4E4",
              borderRadius: 999,
              minWidth: 22,
              height: 22,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 5px",
              font: "700 11px 'Space Mono',monospace",
            }}
          >
            {count}
          </span>
        </button>
      </div>
    </header>
  );
}
