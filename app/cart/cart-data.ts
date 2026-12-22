import { products, type Product } from "../products/catalog";

export type CartItem = {
  product: Product;
  quantity: number;
};

const cartChanged = "sain-store:cart-changed";

// A custom event updates this tab. The storage event updates other tabs.
export function subscribeToCart(refresh: () => void) {
  window.addEventListener(cartChanged, refresh);
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", refresh);

  return () => {
    window.removeEventListener(cartChanged, refresh);
    window.removeEventListener("storage", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

function cartKey(productId: string) {
  return `sain-store:cart:${productId}`;
}

// A missing product means zero. A blocked browser store means unavailable.
export function readQuantity(productId: string): number | null {
  try {
    const quantity = Number(localStorage.getItem(cartKey(productId)) ?? "0");
    return Number.isSafeInteger(quantity) && quantity > 0 ? quantity : 0;
  } catch {
    return null;
  }
}

// Every cart edit uses this function so the badge always gets the update.
export function saveQuantity(productId: string, quantity: number) {
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    throw new RangeError("Cart quantities must be whole numbers of zero or more.");
  }

  if (quantity === 0) {
    localStorage.removeItem(cartKey(productId));
  } else {
    localStorage.setItem(cartKey(productId), String(quantity));
  }

  window.dispatchEvent(new Event(cartChanged));
}

export function calculateCartTotal(items: CartItem[]): number {
  let total = 0;

  for (const item of items) {
    total += item.product.priceAED * item.quantity;
  }

  return total;
}

export function readCart(): CartItem[] | "unavailable" {
  const items: CartItem[] = [];

  for (const product of products) {
    const quantity = readQuantity(product.id);
    if (quantity === null) return "unavailable";

    if (quantity > 0) {
      items.push({ product, quantity });
    }
  }

  return items;
}
