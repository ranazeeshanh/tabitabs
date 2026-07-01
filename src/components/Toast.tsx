import { useStore } from "../store";

/** Add-to-cart confirmation toast, docked above the nav. */
export default function Toast() {
  const { flash, goCart } = useStore();
  if (!flash) return null;
  return (
    <div
      style={{
        position: "fixed",
        left: "50%",
        bottom: 100,
        transform: "translateX(-50%) rotate(-1deg)",
        zIndex: 1100,
        background: "#1B1510",
        color: "#FFF4E4",
        border: "3px solid #FFF4E4",
        borderRadius: 999,
        boxShadow: "5px 5px 0 #FF4E1F",
        padding: "13px 20px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        animation: "tt-pop .35s cubic-bezier(.2,.7,.2,1) both",
      }}
    >
      <span style={{ font: "600 15px 'Jost',sans-serif" }}>
        <span style={{ color: "#FFB92E" }}>✓</span> {flash} added!
      </span>
      <button
        data-cur
        onClick={goCart}
        style={{
          cursor: "pointer",
          background: "#FF4E1F",
          color: "#FFF4E4",
          border: "2px solid #FFF4E4",
          borderRadius: 999,
          font: "600 13px 'Jost',sans-serif",
          padding: "8px 13px",
        }}
      >
        View cart →
      </button>
    </div>
  );
}
