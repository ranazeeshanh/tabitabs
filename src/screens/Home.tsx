import { useStore } from "../store";
import {
  ageBands,
  bundleMinis,
  findProduct,
  heroFanDef,
  marqueeRots,
  products,
  reviews,
} from "../data";
import ProductCard from "../components/ProductCard";
import TabiCat from "../components/TabiCat";
import {
  Burst,
  CurlyArrow,
  Heart,
  Loop,
  Paw,
  Sparkle,
  Squiggle,
  Zigzag,
} from "../components/Doodles";

const chip: React.CSSProperties = {
  display: "inline-block",
  background: "#FFF4E4",
  border: "2.5px solid #1B1510",
  borderRadius: 999,
  padding: "8px 14px",
  font: "700 11px/1 'Space Mono',monospace",
  letterSpacing: ".14em",
  textTransform: "uppercase",
  boxShadow: "3px 3px 0 #1B1510",
};

export default function Home() {
  const {
    open,
    shopAll,
    openLibrary,
    goToBand,
    add,
    email,
    setEmail,
    subscribed,
    subscribe,
  } = useStore();

  const heroFan = heroFanDef.map((f, i) => ({
    ...f,
    p: findProduct(f.id)!,
    delay: (0.1 + i * 0.07).toFixed(2) + "s",
  }));

  const marqueeBooks = products.map((p, i) => ({
    p,
    rot: marqueeRots[i % marqueeRots.length],
  }));

  const bestsellers = products.slice(0, 4);

  return (
    <div>
      {/* ============ HERO ============ */}
      <section
        style={{
          position: "relative",
          maxWidth: 1280,
          margin: "0 auto",
          padding: "36px 22px 18px",
          minHeight: "min(calc(100vh - 250px), 620px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))",
          gap: 44,
          alignItems: "stretch",
        }}
      >
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Sparkle wiggle size={30} color="#FF4E1F" style={{ position: "absolute", top: 2, right: "14%", transform: "rotate(12deg)" }} />
          <Sparkle size={18} color="#FFB92E" style={{ position: "absolute", top: 40, right: "8%", transform: "rotate(-8deg)" }} />
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "#FFF4E4",
              border: "2.5px solid #1B1510",
              borderRadius: 999,
              padding: "9px 15px",
              font: "700 11px/1 'Space Mono',monospace",
              letterSpacing: ".14em",
              textTransform: "uppercase",
              transform: "rotate(-2deg)",
              boxShadow: "3px 3px 0 #1B1510",
              animation: "tt-pop .6s .02s cubic-bezier(.2,.7,.2,1) backwards",
            }}
          >
            <span style={{ color: "#FF4E1F" }}>✦</span>Storybooks &amp; learning kits · Ages 0–5
          </span>
          <h1 style={{ font: "700 clamp(50px,6.4vw,92px)/1.08 'Lobster Two',cursive", letterSpacing: 0, margin: "18px 0 0" }}>
            <span className="hero-word" data-cur style={{ animation: "tt-pop .7s .08s cubic-bezier(.2,.7,.2,1) backwards", ["--hc" as string]: "#FF4E1F" }}>
              Big
            </span>{" "}
            <span className="hero-word" data-cur style={{ animation: "tt-pop .7s .16s cubic-bezier(.2,.7,.2,1) backwards", ["--hc" as string]: "#2B4BFF" }}>
              ideas
            </span>
            <br />
            <span className="hero-word" data-cur style={{ animation: "tt-pop .7s .24s cubic-bezier(.2,.7,.2,1) backwards", ["--hc" as string]: "#23A25D" }}>
              for
            </span>{" "}
            <span
              className="hero-sticker"
              data-cur
              style={{
                background: "#FFB92E",
                border: "3px solid #1B1510",
                borderRadius: 20,
                padding: "0 20px 6px",
                boxShadow: "5px 5px 0 #1B1510",
                animation: "tt-pop .7s .34s cubic-bezier(.2,.7,.2,1) backwards",
              }}
            >
              small hands.
            </span>
          </h1>
          <p style={{ margin: "18px 0 0", maxWidth: "40ch", font: "500 17px/1.5 'Space Grotesk',sans-serif", color: "#4a4437" }}>
            Made with early-childhood experts, loved by 40,000 families —{" "}
            <span style={{ font: "600 21px 'Caveat',cursive", color: "#FF4E1F" }}>and built to survive the 400th read!</span>
          </p>
          <div style={{ display: "flex", gap: 13, flexWrap: "wrap", marginTop: 26, animation: "tt-pop .6s .42s cubic-bezier(.2,.7,.2,1) backwards" }}>
            <button data-cur onClick={shopAll} className="tt-lift" style={{ cursor: "pointer", background: "#FF4E1F", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, font: "600 17px/1 'Jost',sans-serif", padding: "18px 28px" }}>
              Shop bestsellers →
            </button>
            <button data-cur onClick={openLibrary} className="tt-lift" style={{ cursor: "pointer", background: "#FFF4E4", color: "#1B1510", border: "3px solid #1B1510", borderRadius: 999, font: "600 17px/1 'Jost',sans-serif", padding: "18px 28px" }}>
              The Starter Library
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginTop: 22, animation: "tt-pop .6s .5s cubic-bezier(.2,.7,.2,1) backwards" }}>
            <span style={{ color: "#FF4E1F", fontSize: 18, letterSpacing: "2px" }}>★★★★★</span>
            <span style={{ font: "700 13px 'Space Mono',monospace" }}>4.9 · 3,200+ verified parent reviews</span>
          </div>
          <Squiggle size={84} color="#FFB92E" style={{ marginTop: 14 }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "relative", width: "100%", maxWidth: 660, height: "min(60vw,560px)", margin: "0 auto" }}>
            <Burst wiggle size={34} color="#2B4BFF" style={{ position: "absolute", top: "4%", left: "1%", zIndex: 44 }} />
            <Paw size={26} color="#1B1510" style={{ position: "absolute", bottom: "16%", left: "2%", zIndex: 44, transform: "rotate(-24deg)", opacity: 0.85 }} />
            <Paw size={20} color="#1B1510" style={{ position: "absolute", bottom: "5%", left: "9%", zIndex: 44, transform: "rotate(14deg)", opacity: 0.7 }} />
            {heroFan.map((f) => (
              <button
                key={f.id}
                data-cur
                onClick={() => open(f.id)}
                className="hero-cover"
                style={{
                  cursor: "pointer",
                  position: "absolute",
                  left: "50%",
                  bottom: "2%",
                  width: "54%",
                  aspectRatio: "4/5",
                  transformOrigin: "50% 135%",
                  zIndex: f.z,
                  background: f.p.coverBg,
                  backgroundImage: f.p.pattern,
                  backgroundSize: f.p.patternSize,
                  border: "3px solid #1B1510",
                  borderRadius: 18,
                  boxShadow: "6px 6px 0 #1B1510",
                  padding: 16,
                  display: "flex",
                  alignItems: "flex-end",
                  textAlign: "left",
                  animation: `tt-fan .65s ${f.delay} cubic-bezier(.2,.7,.2,1) backwards`,
                  ["--rot" as string]: f.rot,
                }}
              >
                <span style={{ position: "absolute", top: 13, left: 15, font: "700 8.5px/1 'Space Mono',monospace", letterSpacing: ".2em", textTransform: "uppercase", color: f.p.coverFg, opacity: 0.75 }}>
                  TabiTabs Press
                </span>
                <span style={{ font: "700 clamp(17px,1.8vw,24px)/1.1 'Lobster Two',cursive", color: f.p.coverFg, textWrap: "balance" }}>
                  {f.p.title}
                </span>
              </button>
            ))}
            <span
              style={{
                ["--r" as string]: "6deg",
                position: "absolute",
                top: 0,
                right: "2%",
                zIndex: 45,
                background: "#FF8FC5",
                border: "3px solid #1B1510",
                borderRadius: 999,
                boxShadow: "4px 4px 0 #1B1510",
                padding: "11px 16px",
                font: "700 12px/1 'Space Mono',monospace",
                letterSpacing: ".1em",
                textTransform: "uppercase",
                transform: "rotate(6deg)",
                animation: "tt-bob 3.6s .4s ease-in-out infinite alternate",
              }}
            >
              Chew-proof ✓
            </span>
            <div style={{ position: "absolute", right: -8, bottom: "-2%", width: 124, height: 124, zIndex: 46 }}>
              <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, animation: "tt-spin 14s linear infinite" }} aria-hidden="true">
                <defs>
                  <path id="tt-circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text style={{ font: "700 10.5px 'Space Mono',monospace", letterSpacing: ".24em", fill: "#1B1510" }}>
                  <textPath href="#tt-circ">READ · PLAY · GROW · REPEAT · </textPath>
                </text>
              </svg>
              <div style={{ position: "absolute", inset: 28, background: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, padding: 4, boxShadow: "3px 3px 0 #1B1510" }}>
                <TabiCat style={{ width: "100%", height: "100%" }} />
              </div>
            </div>
          </div>
        </div>
        <div style={{ gridColumn: "1/-1", display: "flex", justifyContent: "center", marginTop: 2 }}>
          <span style={{ font: "700 11px 'Space Mono',monospace", letterSpacing: ".3em", textTransform: "uppercase", color: "#8d8375", display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            Scroll
            <span style={{ animation: "tt-cue 1.6s ease-in-out infinite", fontSize: 16 }}>↓</span>
          </span>
        </div>
      </section>

      {/* ============ COVER MARQUEE ============ */}
      <section className="tt-marquee" style={{ borderTop: "3px solid #1B1510", borderBottom: "3px solid #1B1510", background: "#2B4BFF", overflow: "hidden", padding: "30px 0" }}>
        <div className="tt-marquee-track" style={{ display: "flex", width: "max-content", animation: "tt-marq 36s linear infinite" }}>
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: "flex", gap: 22, padding: "0 11px" }} aria-hidden={dup === 1 ? true : undefined}>
              {marqueeBooks.map(({ p, rot }) => (
                <button
                  key={p.id}
                  data-cur={dup === 0 ? "" : undefined}
                  tabIndex={dup === 1 ? -1 : undefined}
                  onClick={() => open(p.id)}
                  className="marquee-cover"
                  style={{
                    cursor: "pointer",
                    width: 168,
                    aspectRatio: "4/5",
                    flex: "none",
                    background: p.coverBg,
                    backgroundImage: p.pattern,
                    backgroundSize: p.patternSize,
                    border: "3px solid #1B1510",
                    borderRadius: 16,
                    boxShadow: "6px 6px 0 #1B1510",
                    padding: 14,
                    display: "flex",
                    alignItems: "flex-end",
                    textAlign: "left",
                    ["--rot" as string]: rot,
                  }}
                >
                  <span style={{ font: "700 18px/1.08 'Lobster Two',cursive", color: p.coverFg, textWrap: "balance" }}>{p.title}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ============ AGE BANDS ============ */}
      <section>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 22px 26px" }} data-reveal>
          <span style={{ ...chip, transform: "rotate(-2deg)" }}>01 — Shop by age</span>
          <h2 style={{ font: "700 clamp(40px,6vw,84px)/1.05 'Lobster Two',cursive", letterSpacing: 0, margin: "18px 0 0" }}>
            Where are they<br />right now?
          </h2>
          <Squiggle size={120} color="#FF4E1F" style={{ marginTop: 12 }} />
        </div>
        <div style={{ borderTop: "3px solid #1B1510" }}>
          {ageBands.map((a) => (
            <button
              key={a.band}
              data-cur
              onClick={() => goToBand(a.band)}
              className="age-band"
              style={{
                cursor: "pointer",
                display: "block",
                width: "100%",
                textAlign: "left",
                background: a.bg,
                color: a.fg,
                border: "none",
                borderBottom: "3px solid #1B1510",
                padding: 0,
              }}
            >
              <span style={{ maxWidth: 1280, margin: "0 auto", padding: "26px 22px", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 26, alignItems: "center" }}>
                <span style={{ font: "700 clamp(54px,8vw,110px)/1 'Lobster Two',cursive", letterSpacing: 0 }}>{a.range}</span>
                <span style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
                  <span style={{ font: "700 clamp(22px,2.6vw,34px)/1.06 'Lobster Two',cursive" }}>{a.label}</span>
                  <span style={{ font: "500 15px/1.35 'Space Grotesk',sans-serif", opacity: 0.85 }}>{a.desc}</span>
                </span>
                <span style={{ width: 60, height: 60, borderRadius: 999, border: "3px solid currentColor", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flex: "none" }}>→</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ============ BESTSELLERS ============ */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 22px 10px" }}>
        <div data-reveal style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 18, flexWrap: "wrap", marginBottom: 28 }}>
          <div>
            <span style={{ ...chip, background: "#FFB92E", transform: "rotate(2deg)" }}>02 — Fresh off the press</span>
            <h2 style={{ font: "700 clamp(40px,6vw,84px)/1.05 'Lobster Two',cursive", letterSpacing: 0, margin: "18px 0 0" }}>
              The hits<span style={{ color: "#FF4E1F" }}>.</span>
              <Sparkle wiggle size={28} color="#7A5CFF" style={{ marginLeft: 14, verticalAlign: "super" }} />
            </h2>
          </div>
          <button data-cur onClick={shopAll} className="tt-lift np" style={{ cursor: "pointer", background: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, font: "600 15px 'Jost',sans-serif", padding: "14px 20px", ["--sh" as string]: "4px", ["--sh-h" as string]: "6px" }}>
            See all 8 →
          </button>
        </div>
        <div data-reveal style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 24 }}>
          {bestsellers.map((item) => (
            <ProductCard key={item.id} product={item} onOpen={open} onAdd={add} />
          ))}
        </div>
      </section>

      {/* ============ MANIFESTO ============ */}
      <section style={{ position: "relative", maxWidth: 1100, margin: "0 auto", padding: "80px 22px 60px", textAlign: "center" }} data-reveal>
        <Heart wiggle size={34} color="#FF8FC5" style={{ position: "absolute", left: "5%", top: 70, transform: "rotate(-12deg)" }} />
        <Loop size={38} color="#23A25D" style={{ position: "absolute", right: "5%", top: 92, transform: "rotate(10deg)" }} />
        <CurlyArrow size={54} color="#8d8375" style={{ position: "absolute", left: "9%", bottom: 90, transform: "rotate(64deg)" }} />
        <p style={{ margin: 0, font: "700 clamp(30px,4.6vw,58px)/1.22 'Lobster Two',cursive", letterSpacing: 0, textWrap: "balance" }}>
          Books that survive{" "}
          <span className="manifesto-word" style={{ background: "#FFB92E", border: "2.5px solid #1B1510", borderRadius: 12, padding: "0 14px", ["--rot" as string]: "-1.5deg" }}>
            bedtime
          </span>
          , bathtime, snacktime,{" "}
          <span className="manifesto-word" style={{ background: "#FF8FC5", border: "2.5px solid #1B1510", borderRadius: 12, padding: "0 14px", ["--rot" as string]: "1.5deg" }}>
            tantrum-time
          </span>{" "}
          &amp; every time after that<span style={{ color: "#FF4E1F" }}>.</span>
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap", marginTop: 34 }}>
          {[
            { t: "Made with educators", r: "-2deg" },
            { t: "Chew-safe inks", r: "1.5deg" },
            { t: "Ships in 24h", r: "-1deg" },
          ].map((s) => (
            <span key={s.t} style={{ background: "#FFF4E4", border: "2.5px solid #1B1510", borderRadius: 999, boxShadow: "3px 3px 0 #1B1510", padding: "11px 17px", font: "700 12px/1 'Space Mono',monospace", letterSpacing: ".08em", textTransform: "uppercase", transform: `rotate(${s.r})` }}>
              {s.t}
            </span>
          ))}
        </div>
        <div style={{ font: "600 24px 'Caveat',cursive", color: "#8d8375", marginTop: 26, transform: "rotate(-2deg)" }}>
          — the 400th read hits different, promise. 🐾 Tabi
        </div>
      </section>

      {/* ============ BUNDLE POSTER ============ */}
      <section style={{ background: "#1B1510", borderTop: "3px solid #1B1510", borderBottom: "3px solid #1B1510", color: "#FFF4E4", overflow: "hidden" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 22px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))", gap: 44, alignItems: "center" }}>
          <div data-reveal>
            <span style={{ display: "inline-block", background: "#FFB92E", color: "#1B1510", border: "2.5px solid #FFF4E4", borderRadius: 999, padding: "9px 15px", font: "700 11px/1 'Space Mono',monospace", letterSpacing: ".12em", textTransform: "uppercase", transform: "rotate(-3deg)" }}>
              ◉ Only 12 boxes this week
            </span>
            <h2 style={{ font: "700 clamp(44px,6vw,86px)/1.02 'Lobster Two',cursive", letterSpacing: 0, margin: "20px 0 0" }}>
              The Starter<br />Library<span style={{ color: "#FF4E1F" }}>.</span>
            </h2>
            <p style={{ font: "400 17px/1.5 'Space Grotesk',sans-serif", color: "#d8cdbb", maxWidth: "44ch", margin: "16px 0 0" }}>
              Ten best-loved books in one keepsake box — a complete first shelf, newborn nights to pre-K mornings.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginTop: 24 }}>
              <span style={{ font: "600 54px/1 'Jost',sans-serif" }}>$99</span>
              <span style={{ font: "700 20px 'Space Mono',monospace", color: "#8d8375", textDecoration: "line-through" }}>$148</span>
              <span style={{ background: "#FF4E1F", border: "2.5px solid #FFF4E4", borderRadius: 999, padding: "9px 14px", font: "700 12px/1 'Space Mono',monospace", letterSpacing: ".08em", textTransform: "uppercase", transform: "rotate(2deg)" }}>
                Save $49
              </span>
            </div>
            <button data-cur onClick={openLibrary} className="tt-lift" style={{ cursor: "pointer", marginTop: 26, background: "#FF4E1F", color: "#FFF4E4", border: "3px solid #FFF4E4", borderRadius: 999, font: "600 18px/1 'Jost',sans-serif", padding: "19px 30px", ["--sc" as string]: "#FFB92E" }}>
              Get the box →
            </button>
          </div>
          <div data-reveal style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, transform: "rotate(2deg)" }}>
            {bundleMinis.map((b) => (
              <div key={b.title} style={{ aspectRatio: "4/5", background: b.bg, backgroundImage: b.pattern, backgroundSize: b.patternSize, border: "3px solid #FFF4E4", borderRadius: 16, boxShadow: "6px 6px 0 rgba(255,244,228,.25)", padding: 14, display: "flex", alignItems: "flex-end", transform: `rotate(${b.rot})` }}>
                <span style={{ font: "700 17px/1.08 'Lobster Two',cursive", color: b.fg }}>{b.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ REVIEWS ============ */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 22px 20px" }}>
        <div data-reveal>
          <span style={{ ...chip, background: "#FF8FC5", transform: "rotate(-2deg)" }}>03 — Grown-ups agree</span>
          <h2 style={{ font: "700 clamp(40px,6vw,84px)/1.05 'Lobster Two',cursive", letterSpacing: 0, margin: "18px 0 6px" }}>
            4.9 stars, 3,200 reviews<span style={{ color: "#FF4E1F" }}>.</span>
            <Heart wiggle size={30} color="#FF4E1F" style={{ marginLeft: 14, verticalAlign: "baseline" }} />
          </h2>
        </div>
        <div data-reveal style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 26, marginTop: 30 }}>
          {reviews.map((r) => (
            <div key={r.name} className="review-card" style={{ position: "relative", background: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 18, boxShadow: "7px 7px 0 #1B1510", padding: "28px 24px 22px", ["--rot" as string]: r.rot }}>
              <span style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%) rotate(-2deg)", width: 92, height: 26, background: r.tape, border: "2.5px solid #1B1510", borderRadius: 6, opacity: 0.95 }} />
              <span style={{ color: "#FF4E1F", fontSize: 16, letterSpacing: "2px" }}>★★★★★</span>
              <p style={{ font: "500 16px/1.5 'Space Grotesk',sans-serif", margin: "12px 0 16px" }}>"{r.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 36, height: 36, flex: "none", background: r.bg, border: "2.5px solid #1B1510", borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", font: "600 15px 'Jost',sans-serif", color: "#FFF4E4" }}>
                  {r.initial}
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
                  <span style={{ font: "600 14px 'Jost',sans-serif" }}>{r.name}</span>
                  <span style={{ font: "400 11px 'Space Mono',monospace", color: "#8d8375" }}>Verified · {r.meta}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ NEWSLETTER ============ */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 22px 70px" }}>
        <div data-reveal style={{ background: "#23A25D", border: "3px solid #1B1510", borderRadius: 26, boxShadow: "8px 8px 0 #1B1510", padding: "44px 34px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))", gap: 30, alignItems: "center", position: "relative", overflow: "hidden" }}>
          <Zigzag size={70} color="#FFF4E4" style={{ position: "absolute", top: 20, right: 26, opacity: 0.9 }} />
          <Sparkle size={22} color="#FFB92E" style={{ position: "absolute", bottom: 22, right: "38%", transform: "rotate(14deg)" }} />
          <div>
            <h2 style={{ font: "700 clamp(32px,4.4vw,54px)/1.04 'Lobster Two',cursive", letterSpacing: 0, color: "#FFF4E4", margin: 0 }}>
              Get 10% off your first order<span style={{ color: "#FFB92E" }}>.</span>
            </h2>
            <p style={{ font: "400 16px/1.5 'Space Grotesk',sans-serif", color: "#EAF7EF", margin: "12px 0 0", maxWidth: "44ch" }}>
              New-release first looks, age-by-age reading tips, and a welcome code — straight to your inbox.
            </p>
          </div>
          {subscribed ? (
            <div style={{ background: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 18, boxShadow: "5px 5px 0 #1B1510", padding: 22, font: "600 18px 'Jost',sans-serif", transform: "rotate(-1deg)" }}>
              You're in! 🎉 Code <span style={{ font: "700 16px 'Space Mono',monospace", color: "#FF4E1F" }}>HELLO10</span> is flying to your inbox.
            </div>
          ) : (
            <form onSubmit={subscribe} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                placeholder="you@email.com"
                aria-label="Email address"
                className="tt-input"
                style={{ flex: 1, minWidth: 200, background: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, padding: "17px 20px", font: "700 15px 'Space Mono',monospace", color: "#1B1510" }}
              />
              <button data-cur type="submit" className="tt-lift np" style={{ cursor: "pointer", background: "#FFB92E", color: "#1B1510", border: "3px solid #1B1510", borderRadius: 999, font: "600 16px/1 'Jost',sans-serif", padding: "17px 24px", ["--sh" as string]: "4px", ["--sh-h" as string]: "6px" }}>
                Send my code →
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
