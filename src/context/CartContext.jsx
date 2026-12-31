import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { allProducts } from "../data/flavors";

const CartContext = createContext();
const STORAGE_KEY = "monilas_cookies_cart_v1";

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const addToCart = (id, qtyToAdd = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id && !item.isCustomBox);
      if (existing) {
        return prev.map((item) =>
          item.id === id && !item.isCustomBox
            ? { ...item, qty: item.qty + qtyToAdd }
            : item
        );
      }

      const product = allProducts.find((p) => p.id === id);
      if (!product) return prev;
      return [...prev, { ...product, qty: qtyToAdd }];
    });
  };

  const addCustomBox = (boxItem) => {
    setCart((prev) => [
      ...prev,
      {
        ...boxItem,
        id: `box-${Date.now()}`,
        isCustomBox: true,
        qty: 1,
      },
    ]);
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  const count = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        addCustomBox,
        removeItem,
        increaseQty,
        decreaseQty,
        clearCart,
        subtotal,
        count,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);