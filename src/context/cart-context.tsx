"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  getCartSubtotal,
  getCartTotal,
  getDeliveryFee,
  withQuantity,
  type CartLine,
  type Fulfillment,
} from "@/lib/cart";
import type { MenuItem } from "@/lib/menu";

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  fulfillment: Fulfillment;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  setFulfillment: (fulfillment: Fulfillment) => void;
  addItem: (item: MenuItem) => void;
  setQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getQuantity: (itemId: string) => number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [fulfillment, setFulfillment] = useState<Fulfillment>("pickup");
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
      subtotal: getCartSubtotal(lines),
      deliveryFee: getDeliveryFee(fulfillment, lines),
      total: getCartTotal(lines, fulfillment),
      fulfillment,
      isOpen,
      setIsOpen,
      setFulfillment,
      addItem: (item) => {
        setLines((current) => {
          const existing = current.find((line) => line.item.id === item.id);
          return existing
            ? withQuantity(current, item.id, existing.quantity + 1)
            : [...current, { item, quantity: 1 }];
        });
      },
      setQuantity: (itemId, quantity) => {
        setLines((current) => withQuantity(current, itemId, quantity));
      },
      clearCart: () => setLines([]),
      getQuantity: (itemId) => lines.find((line) => line.item.id === itemId)?.quantity ?? 0,
    }),
    [fulfillment, isOpen, lines],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
