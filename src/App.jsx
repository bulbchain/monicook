import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import LandingPage from "./Components/LandingPage";
import FlavorDetails from "./Components/FlavorDetails";
import Flavors from "./Components/pages/Flavors";
import BoxBuilder from "./Components/pages/BoxBuilder";
import Cart from "./Components/pages/Cart";
import Checkout from "./Components/pages/Checkout";
import Header from "./Components/Header";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<Flavors />} />
        <Route path="/flavors/:slug" element={<FlavorDetails />} />
        <Route path="/flavors" element={<Flavors />} />
        <Route path="/box-builder" element={<BoxBuilder />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/shop" element={<Flavors />} />
      </Routes>
    </Router>
  );
}

export default App;
