import { useStore, type Screen } from "../store";

const dockDef: { label: string; scr: Screen }[] = [
  { label: "Home", scr: "home" },
  { label: "Shop", scr: "shop" },
  { label: "Brand", scr: "brand" },
];

/** Floating bottom dock — the "unconventional but accessible" thumb nav. */
export default function DockNav() {
  const { screen, go, goCart, count } = useStore();
  return (
    <nav
      aria-label="Main"
      style={{
        position: "fixed",
        left: "50%",
        bottom: 18,
        transform: "translateX(-50%)",
        zIndex: 1000,
        background: "#FFF4E4",
        border: "3px solid #1B1510",
        borderRadius: 999,
        boxShadow: "6px 6px 0 #1B1510",
        padding: 8,
        display: "flex",
        gap: 6,
        alignItems: "center",
      }}
    >
      {dockDef.map((d) => {
        const active = screen === d.scr;
        return (
          <button
            key={d.scr}
            data-cur
            onClick={() => go(d.scr)}
            className="dock-btn"
            style={{
              cursor: "pointer",
              background: active ? "#1B1510" : "transparent",
              color: active ? "#FFF4E4" : "#1B1510",
              border: "none",
              borderRadius: 999,
              font: "600 15px/1 'Jost',sans-serif",
              padding: "13px 18px",
            }}
          >
            {d.label}
          </button>
        );
      })}
      <button
        data-cur
        onClick={goCart}
        className="dock-btn"
        style={{
          cursor: "pointer",
          background: "#FF4E1F",
          color: "#FFF4E4",
          border: "none",
          borderRadius: 999,
          font: "600 15px/1 'Jost',sans-serif",
          padding: "13px 18px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        Cart
        <span
          style={{
            background: "#1B1510",
            borderRadius: 999,
            minWidth: 21,
            height: 21,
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
    </nav>
  );
}
