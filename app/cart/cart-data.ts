import { products, type Product } from "../products/catalog";

export type CartItem = {
  product: Product;
  quantity: number;
};

export function calculateCartTotal(items: CartItem[]): number {
  let total = 0;

  for (const item of items) {
    total += item.product.priceAED * item.quantity;
  }

  return total;
}

export function readCart(): CartItem[] | "unavailable" {
  try {
    const items: CartItem[] = [];

    for (const product of products) {
      const key = `sain-store:cart:${product.id}`;
      const quantity = Number(localStorage.getItem(key) ?? "0");

      if (Number.isSafeInteger(quantity) && quantity > 0) {
        items.push({ product, quantity });
      }
    }

    return items;
  } catch {
    return "unavailable";
  }
}