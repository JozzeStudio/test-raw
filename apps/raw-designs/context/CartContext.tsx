"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type CartItem = { slug: string; quantity: number };

type CartContextValue = {
  items: CartItem[];
  count: number;
  add: (slug: string) => void;
  remove: (slug: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

// In-memory cart for the skeleton. Replace with the real store/checkout provider.
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = (slug: string) =>
    setItems((current) => {
      const existing = current.find((item) => item.slug === slug);
      if (existing) {
        return current.map((item) =>
          item.slug === slug ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { slug, quantity: 1 }];
    });

  const remove = (slug: string) =>
    setItems((current) => current.filter((item) => item.slug !== slug));

  const count = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, add, remove }}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
