import { useEffect, useRef } from "react";

/**
 * Playful cursor follower (desktop only — hidden on touch via CSS). Eases
 * toward the pointer, grows over interactive elements, and squashes on press.
 */
export default function CursorFollower() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const node = ref.current;
    if (!node) return;

    const c = { x: -200, y: -200, tx: -200, ty: -200, s: 1, ts: 1, press: 1 };

    const onMove = (e: MouseEvent) => {
      c.tx = e.clientX;
      c.ty = e.clientY;
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      c.ts = t && t.closest("button,a,input,[data-cur]") ? 2.3 : 1;
    };
    const onDown = () => (c.press = 0.6);
    const onUp = () => (c.press = 1);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });

    let raf = 0;
    const loop = () => {
      c.x += (c.tx - c.x) * 0.16;
      c.y += (c.ty - c.y) * 0.16;
      c.s += (c.ts * c.press - c.s) * 0.18;
      node.style.transform = `translate(${c.x - 10}px,${c.y - 10}px) scale(${c.s})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-tt-cursor
      aria-hidden="true"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: 20,
        height: 20,
        borderRadius: 999,
        background: "#FF4E1F",
        border: "2.5px solid #1B1510",
        pointerEvents: "none",
        zIndex: 2500,
        transform: "translate(-200px,-200px)",
        willChange: "transform",
      }}
    />
  );
}
