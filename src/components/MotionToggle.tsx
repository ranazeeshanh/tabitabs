import { useStore } from "../store";

/**
 * Ambient-motion switch (the one exposed "tweak"). When off, all ambient
 * animation pauses via the `data-motion="off"` attribute on the app root.
 */
export default function MotionToggle() {
  const { ambientMotion, setAmbientMotion } = useStore();
  return (
    <button
      data-cur
      onClick={() => setAmbientMotion((v) => !v)}
      aria-pressed={ambientMotion}
      title="Toggle ambient motion"
      style={{
        position: "fixed",
        left: 18,
        bottom: 18,
        zIndex: 1000,
        cursor: "pointer",
        background: "#FFF4E4",
        color: "#1B1510",
        border: "3px solid #1B1510",
        borderRadius: 999,
        boxShadow: "4px 4px 0 #1B1510",
        padding: "10px 14px",
        font: "700 10px/1 'Space Mono',monospace",
        letterSpacing: ".1em",
        textTransform: "uppercase",
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      <span
        style={{
          width: 9,
          height: 9,
          borderRadius: 999,
          background: ambientMotion ? "#23A25D" : "#8d8375",
          border: "1.5px solid #1B1510",
        }}
      />
      Motion {ambientMotion ? "on" : "off"}
    </button>
  );
}
