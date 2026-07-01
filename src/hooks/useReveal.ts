import { useEffect } from "react";

/**
 * Reveal-on-scroll: any element carrying `data-reveal` fades/slides in the
 * first time it enters the viewport. Re-scans whenever `dep` changes (e.g. a
 * screen switch) so freshly-mounted sections get observed too.
 */
export function useReveal(dep: unknown) {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.setAttribute("data-in", "1");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    // observe on the next frame so newly-rendered nodes exist
    const raf = requestAnimationFrame(() => {
      document
        .querySelectorAll("[data-reveal]:not([data-in])")
        .forEach((el) => io.observe(el));
    });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [dep]);
}
