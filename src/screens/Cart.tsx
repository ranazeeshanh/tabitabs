import { useStore } from "../store";
import TabiCat from "../components/TabiCat";

const field: React.CSSProperties = {
  background: "#FFF4E4",
  border: "3px solid #1B1510",
  borderRadius: 16,
  padding: "15px 17px",
  font: "500 15px 'Space Grotesk',sans-serif",
  minWidth: 0,
};
const monoField: React.CSSProperties = {
  ...field,
  font: "600 15px 'Space Mono',monospace",
};

export default function Cart() {
  const {
    orderPlaced,
    shopAll,
    count,
    lines,
    lineActions,
    subtotal,
    discount,
    total,
    shipPct,
    shipMsg,
    shipLabel,
    promo,
    setPromo,
    promoApplied,
    applyPromo,
    placeOrder,
  } = useStore();

  if (orderPlaced) {
    return (
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "40px 22px 40px" }}>
        <div style={{ border: "3px solid #1B1510", borderRadius: 26, boxShadow: "9px 9px 0 #1B1510", background: "#FFF4E4", padding: "54px 40px", display: "flex", flexDirection: "column", alignItems: "center", gap: 18, textAlign: "center", maxWidth: 620, margin: "30px auto" }}>
          <div style={{ width: 110, height: 110, background: "#FFB92E", border: "3px solid #1B1510", borderRadius: 999, boxShadow: "5px 5px 0 #1B1510", display: "flex", alignItems: "center", justifyContent: "center", padding: 12, transform: "rotate(-4deg)" }}>
            <TabiCat style={{ width: "100%", height: "100%" }} />
          </div>
          <h1 style={{ font: "700 clamp(34px,5vw,52px)/1.04 'Lobster Two',cursive", letterSpacing: 0, margin: 0 }}>
            Box packed<span style={{ color: "#FF4E1F" }}>!</span>
          </h1>
          <p style={{ font: "400 16px/1.5 'Space Grotesk',sans-serif", color: "#4a4437", margin: 0, maxWidth: "40ch" }}>
            Tabi is taping it up right now. Confirmation is on its way — your books ship within 24 hours.
          </p>
          <button data-cur onClick={shopAll} className="tt-lift np" style={{ cursor: "pointer", background: "#FF4E1F", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, font: "600 17px/1 'Jost',sans-serif", padding: "17px 26px", marginTop: 6 }}>
            Keep browsing →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1140, margin: "0 auto", padding: "40px 22px 40px" }}>
      <span style={{ display: "inline-block", background: "#FF8FC5", border: "2.5px solid #1B1510", borderRadius: 999, padding: "8px 14px", font: "700 11px/1 'Space Mono',monospace", letterSpacing: ".14em", textTransform: "uppercase", transform: "rotate(-2deg)", boxShadow: "3px 3px 0 #1B1510" }}>
        Almost theirs
      </span>
      <h1 style={{ font: "700 clamp(48px,8vw,100px)/1 'Lobster Two',cursive", letterSpacing: 0, margin: "14px 0 34px" }}>
        Your stack<span style={{ color: "#FF4E1F" }}>.</span>
      </h1>

      {count === 0 ? (
        <div style={{ border: "3px solid #1B1510", borderRadius: 26, boxShadow: "8px 8px 0 #1B1510", background: "#FFF4E4", padding: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 16, textAlign: "center", maxWidth: 560 }}>
          <div style={{ width: 104, height: 104 }}>
            <TabiCat style={{ width: 104, height: 104 }} />
          </div>
          <div style={{ font: "700 28px 'Lobster Two',cursive" }}>The stack is empty!</div>
          <p style={{ font: "400 15px 'Space Grotesk',sans-serif", color: "#4a4437", margin: 0 }}>
            Tabi's paws are itching to pack a box. Go find their next favorite.
          </p>
          <button data-cur onClick={shopAll} className="tt-lift np" style={{ cursor: "pointer", background: "#FF4E1F", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, font: "600 16px/1 'Jost',sans-serif", padding: "16px 24px" }}>
            Start the stack →
          </button>
        </div>
      ) : (
        <div>
          {/* free-ship progress */}
          <div style={{ background: "#1B1510", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 18, padding: "16px 20px", marginBottom: 26 }}>
            <div style={{ font: "600 15px 'Jost',sans-serif", marginBottom: 10 }}>{shipMsg}</div>
            <div style={{ height: 18, background: "#3d362b", border: "2.5px solid #FFF4E4", borderRadius: 999, overflow: "hidden" }}>
              <div style={{ height: "100%", width: shipPct, background: "#FFB92E", backgroundImage: "repeating-linear-gradient(-45deg,rgba(27,21,16,.25) 0 10px,transparent 10px 28px)", backgroundSize: "56px 100%", borderRadius: 999, animation: "tt-stripe 1.2s linear infinite", transition: "width .4s" }} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: 34, alignItems: "start" }}>
            {/* line items + delivery form */}
            <div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {lines.map((l) => (
                  <div key={l.id} style={{ display: "flex", gap: 16, padding: 16, border: "3px solid #1B1510", borderRadius: 20, background: "#FFF4E4", boxShadow: "5px 5px 0 #1B1510", alignItems: "center" }}>
                    <button data-cur onClick={() => lineActions.openItem(l.id)} style={{ cursor: "pointer", width: 70, height: 88, flex: "none", background: l.product!.coverBg, backgroundImage: l.product!.pattern, backgroundSize: l.product!.patternSize, border: "2.5px solid #1B1510", borderRadius: 12, display: "flex", alignItems: "flex-end", padding: 7, textAlign: "left" }}>
                      <span style={{ font: "700 10px/1.05 'Lobster Two',cursive", color: l.product!.coverFg }}>{l.product!.title}</span>
                    </button>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ font: "700 19px/1.1 'Lobster Two',cursive" }}>{l.product!.title}</div>
                      <div style={{ font: "400 11px 'Space Mono',monospace", color: "#8d8375", marginTop: 4 }}>
                        {l.product!.type} · Ages {l.product!.age}
                      </div>
                      <button data-cur onClick={() => lineActions.remove(l.id)} className="link-remove" style={{ cursor: "pointer", background: "none", border: "none", padding: 0, marginTop: 9, font: "700 11px 'Space Mono',monospace", color: "#FF4E1F", textTransform: "uppercase", letterSpacing: ".06em", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                        Remove
                      </button>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", border: "2.5px solid #1B1510", borderRadius: 999, overflow: "hidden", background: "#FFF4E4" }}>
                      <button data-cur onClick={() => lineActions.dec(l.id)} aria-label="Decrease" className="qty-btn" style={{ cursor: "pointer", background: "none", border: "none", font: "600 18px 'Jost',sans-serif", padding: "7px 13px" }}>–</button>
                      <span style={{ font: "700 14px 'Space Mono',monospace", minWidth: 28, textAlign: "center" }}>{l.qty}</span>
                      <button data-cur onClick={() => lineActions.inc(l.id)} aria-label="Increase" className="qty-btn" style={{ cursor: "pointer", background: "none", border: "none", font: "600 18px 'Jost',sans-serif", padding: "7px 13px" }}>+</button>
                    </div>
                    <div style={{ font: "600 20px 'Jost',sans-serif", minWidth: 64, textAlign: "right" }}>${l.lineTotal}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 30 }}>
                <h2 style={{ font: "700 26px 'Lobster Two',cursive", margin: "0 0 14px" }}>Delivery details</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <input className="tt-input" placeholder="Email address" style={field} />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <input className="tt-input" placeholder="First name" style={field} />
                    <input className="tt-input" placeholder="Last name" style={field} />
                  </div>
                  <input className="tt-input" placeholder="Shipping address" style={field} />
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 12 }}>
                    <input className="tt-input" placeholder="City" style={field} />
                    <input className="tt-input" placeholder="State" style={field} />
                    <input className="tt-input" placeholder="ZIP" style={field} />
                  </div>
                  <input className="tt-input" placeholder="Card number" style={monoField} />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <input className="tt-input" placeholder="MM / YY" style={monoField} />
                    <input className="tt-input" placeholder="CVC" style={monoField} />
                  </div>
                </div>
              </div>
            </div>

            {/* summary */}
            <div style={{ position: "sticky", top: 100, background: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 22, boxShadow: "8px 8px 0 #1B1510", padding: 24 }}>
              <h2 style={{ font: "700 24px 'Lobster Two',cursive", margin: "0 0 16px" }}>Summary</h2>
              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo code" aria-label="Promo code" className="tt-input" style={{ flex: 1, minWidth: 0, background: "#FFF4E4", border: "2.5px solid #1B1510", borderRadius: 999, padding: "12px 15px", font: "700 13px 'Space Mono',monospace", textTransform: "uppercase" }} />
                <button data-cur onClick={applyPromo} style={{ cursor: "pointer", background: "#1B1510", color: "#FFF4E4", border: "2.5px solid #1B1510", borderRadius: 999, font: "600 14px 'Jost',sans-serif", padding: "0 18px" }}>
                  Apply
                </button>
              </div>
              {promoApplied && (
                <div style={{ font: "700 11px 'Space Mono',monospace", color: "#23A25D", textTransform: "uppercase", margin: "-4px 0 12px" }}>
                  ✓ HELLO10 — 10% off applied
                </div>
              )}
              <div style={{ display: "flex", flexDirection: "column", gap: 11, font: "500 15px 'Space Grotesk',sans-serif" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Subtotal</span>
                  <span style={{ font: "700 14px 'Space Mono',monospace" }}>${subtotal}</span>
                </div>
                {promoApplied && (
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#23A25D" }}>
                    <span>Discount (10%)</span>
                    <span style={{ font: "700 14px 'Space Mono',monospace" }}>–${discount}</span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Shipping</span>
                  <span style={{ font: "700 14px 'Space Mono',monospace" }}>{shipLabel}</span>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: "3px solid #1B1510", marginTop: 16, paddingTop: 16 }}>
                <span style={{ font: "600 20px 'Jost',sans-serif" }}>Total</span>
                <span style={{ font: "600 34px 'Jost',sans-serif" }}>${total}</span>
              </div>
              <button data-cur onClick={placeOrder} className="tt-lift" style={{ cursor: "pointer", width: "100%", background: "#FF4E1F", color: "#FFF4E4", border: "3px solid #1B1510", borderRadius: 999, font: "600 19px/1 'Jost',sans-serif", padding: 19, marginTop: 20 }}>
                Place order →
              </button>
              <div style={{ display: "flex", flexDirection: "column", gap: 7, marginTop: 16, font: "400 11px/1.5 'Space Mono',monospace", color: "#6f6759" }}>
                <span>🔒 Secure 256-bit checkout</span>
                <span>↺ 30-day love-it-or-return guarantee</span>
                <span>✦ Ships within 24 hours</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
