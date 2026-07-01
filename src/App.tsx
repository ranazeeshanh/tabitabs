import { StoreProvider, useStore } from "./store";
import { useReveal } from "./hooks/useReveal";
import CursorFollower from "./components/CursorFollower";
import Ticker from "./components/Ticker";
import TopBar from "./components/TopBar";
import DockNav from "./components/DockNav";
import Toast from "./components/Toast";
import Footer from "./components/Footer";
import MotionToggle from "./components/MotionToggle";
import Home from "./screens/Home";
import Shop from "./screens/Shop";
import Product from "./screens/Product";
import Cart from "./screens/Cart";
import Brand from "./screens/Brand";

function Shell() {
  const { screen, ambientMotion } = useStore();
  useReveal(screen);

  return (
    <div
      data-motion={ambientMotion ? "on" : "off"}
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <CursorFollower />
      <Ticker />
      <TopBar />

      <main style={{ flex: 1, paddingBottom: 110 }}>
        {screen === "home" && <Home />}
        {screen === "shop" && <Shop />}
        {screen === "product" && <Product />}
        {screen === "cart" && <Cart />}
        {screen === "brand" && <Brand />}
      </main>

      <Footer />
      <DockNav />
      <MotionToggle />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
