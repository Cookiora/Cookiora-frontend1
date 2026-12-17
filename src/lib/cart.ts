import type { MenuItem } from "@/lib/menu";

export const COLOMBO_DELIVERY_FEE = 400;

export type Fulfillment = "pickup" | "delivery";

export type CartLine = {
  item: MenuItem;
  quantity: number;
};

export function getCartSubtotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
}

export function getDeliveryFee(fulfillment: Fulfillment, lines: CartLine[]) {
  return fulfillment === "delivery" && lines.length > 0 ? COLOMBO_DELIVERY_FEE : 0;
}

export function getCartTotal(lines: CartLine[], fulfillment: Fulfillment) {
  return getCartSubtotal(lines) + getDeliveryFee(fulfillment, lines);
}

export function withQuantity(lines: CartLine[], itemId: string, quantity: number): CartLine[] {
  if (quantity <= 0) {
    return lines.filter((line) => line.item.id !== itemId);
  }

  return lines.map((line) => (line.item.id === itemId ? { ...line, quantity } : line));
}
