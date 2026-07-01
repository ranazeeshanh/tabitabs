import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  findProduct,
  products,
  type Band,
  type ProductType,
} from "./data";

export type Screen = "home" | "shop" | "product" | "cart" | "brand";

const FREE_SHIP_AT = 35;
const SHIP_COST = 4.95;

function scrollTop() {
  if (typeof window !== "undefined")
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
}

export interface CartLine {
  id: string;
  product: ReturnType<typeof findProduct>;
  qty: number;
  lineTotal: number;
}

export function useStoreValue() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedId, setSelectedId] = useState("moon");
  const [ageFilter, setAgeFilter] = useState<Band | "all">("all");
  const [typeFilter, setTypeFilter] = useState<ProductType | "all">("all");
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);
  const [ambientMotion, setAmbientMotion] = useState(true);

  const flashTimer = useRef<ReturnType<typeof setTimeout>>();

  const go = useCallback((next: Screen) => {
    setScreen(next);
    setOrderPlaced(false);
    scrollTop();
  }, []);

  const flashAdd = useCallback((id: string) => {
    const p = findProduct(id);
    setFlash(p ? p.title : "Book");
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), 2400);
  }, []);

  const open = useCallback(
    (id: string) => {
      setSelectedId(id);
      setQty(1);
      go("product");
    },
    [go],
  );

  const add = useCallback(
    (id: string) => {
      setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
      flashAdd(id);
    },
    [flashAdd],
  );

  const shopAll = useCallback(() => {
    setAgeFilter("all");
    setTypeFilter("all");
    go("shop");
  }, [go]);

  const openLibrary = useCallback(() => {
    setSelectedId("library");
    setQty(1);
    go("product");
  }, [go]);

  const goToBand = useCallback(
    (band: Band) => {
      setAgeFilter(band);
      setTypeFilter("all");
      go("shop");
    },
    [go],
  );

  const cur = useMemo(
    () => findProduct(selectedId) || products[0],
    [selectedId],
  );

  const lines: CartLine[] = useMemo(
    () =>
      Object.keys(cart)
        .filter((id) => cart[id] > 0)
        .map((id) => {
          const product = findProduct(id)!;
          const q = cart[id];
          return { id, product, qty: q, lineTotal: product.price * q };
        }),
    [cart],
  );

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((t, l) => t + l.product!.price * l.qty, 0);
  const discount = promoApplied ? +(subtotal * 0.1).toFixed(2) : 0;
  const afterDisc = subtotal - discount;
  const shipFree = afterDisc >= FREE_SHIP_AT;
  const shipCost = shipFree || count === 0 ? 0 : SHIP_COST;
  const total = +(afterDisc + shipCost).toFixed(2);
  const remain = Math.max(0, FREE_SHIP_AT - afterDisc);
  const shipPct = Math.min(100, Math.round((afterDisc / FREE_SHIP_AT) * 100)) + "%";
  const shipMsg = shipFree
    ? "✓ Free shipping unlocked!"
    : `Add $${remain.toFixed(2)} more for free shipping`;
  const shipLabel = shipFree || count === 0 ? "FREE" : "$4.95";

  const shopList = useMemo(
    () =>
      products.filter(
        (p) =>
          (ageFilter === "all" ||
            p.band === ageFilter ||
            p.band === "all") &&
          (typeFilter === "all" || p.type === typeFilter),
      ),
    [ageFilter, typeFilter],
  );

  const related = useMemo(() => {
    const base = products.filter(
      (p) =>
        p.id !== cur.id &&
        (p.band === cur.band || p.band === "all" || cur.band === "all"),
    );
    const primary = base.slice(0, 4);
    return primary.length >= 3
      ? primary
      : products.filter((p) => p.id !== cur.id).slice(0, 4);
  }, [cur]);

  const incQty = useCallback(() => setQty((q) => q + 1), []);
  const decQty = useCallback(() => setQty((q) => Math.max(1, q - 1)), []);

  const addCurrent = useCallback(() => {
    setCart((c) => ({ ...c, [cur.id]: (c[cur.id] || 0) + qty }));
    flashAdd(cur.id);
  }, [cur.id, qty, flashAdd]);

  const buyNow = useCallback(() => {
    setCart((c) => ({ ...c, [cur.id]: (c[cur.id] || 0) + qty }));
    go("cart");
  }, [cur.id, qty, go]);

  const lineActions = useMemo(
    () => ({
      openItem: (id: string) => {
        setSelectedId(id);
        setQty(1);
        go("product");
      },
      remove: (id: string) =>
        setCart((c) => {
          const next = { ...c };
          delete next[id];
          return next;
        }),
      inc: (id: string) => setCart((c) => ({ ...c, [id]: c[id] + 1 })),
      dec: (id: string) =>
        setCart((c) => ({ ...c, [id]: Math.max(1, c[id] - 1) })),
    }),
    [go],
  );

  const applyPromo = useCallback(() => {
    if ((promo || "").trim().toUpperCase() === "HELLO10") setPromoApplied(true);
  }, [promo]);

  const placeOrder = useCallback(() => {
    setOrderPlaced(true);
    setCart({});
    scrollTop();
  }, []);

  const subscribe = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  }, []);

  return {
    // routing
    screen,
    go,
    goHome: () => go("home"),
    goCart: () => go("cart"),
    goBrand: () => go("brand"),
    shopAll,
    openLibrary,
    goToBand,
    open,
    add,
    // cart / commerce
    cart,
    count,
    lines,
    subtotal,
    discount,
    total,
    shipPct,
    shipMsg,
    shipLabel,
    lineActions,
    // filters
    ageFilter,
    typeFilter,
    setAgeFilter,
    setTypeFilter,
    shopList,
    // product
    cur,
    qty,
    incQty,
    decQty,
    addCurrent,
    buyNow,
    related,
    // newsletter
    email,
    setEmail,
    subscribed,
    subscribe,
    // promo
    promo,
    setPromo,
    promoApplied,
    applyPromo,
    // order
    orderPlaced,
    placeOrder,
    // ui
    flash,
    ambientMotion,
    setAmbientMotion,
  };
}

export type Store = ReturnType<typeof useStoreValue>;

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const value = useStoreValue();
  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
