"use client";

import { useSyncExternalStore } from "react";
import { products, type Product } from "../products/catalog";

// Store only product IDs. The catalog always supplies the current names and prices.
const wishlistKey = "sain-store:wishlist";
const wishlistChanged = "sain-store:wishlist-changed";

function subscribeToWishlist(refresh: () => void) {
  // Our event updates this tab. The browser's storage event updates other tabs.
  window.addEventListener(wishlistChanged, refresh);
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", refresh);

  return () => {
    window.removeEventListener(wishlistChanged, refresh);
    window.removeEventListener("storage", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

// React can compare two strings directly, so read the text before parsing it.
function readWishlist(): string | null {
  try {
    return localStorage.getItem(wishlistKey) ?? "[]";
  } catch {
    return null;
  }
}

function savedProducts(text: string): Product[] {
  try {
    const ids: unknown = JSON.parse(text);
    if (!Array.isArray(ids)) return [];

    // Filtering the catalog ignores duplicates and products that no longer exist.
    return products.filter((product) => ids.includes(product.id));
  } catch {
    return [];
  }
}

export function useWishlist() {
  // The server has no browser storage. Wait until the page opens to read it.
  const text = useSyncExternalStore(
    subscribeToWishlist,
    readWishlist,
    () => undefined,
  );

  return {
    items: savedProducts(text ?? "[]"),
    loading: text === undefined,
    unavailable: text === null,
  };
}

export function toggleWishlist(productId: string) {
  // Read again at click time so we include recent changes from other tabs.
  const text = readWishlist();
  if (text === null) throw new Error("Browser storage is unavailable.");

  const ids = savedProducts(text).map((product) => product.id);
  const updated = ids.includes(productId)
    ? ids.filter((id) => id !== productId)
    : [...ids, productId];

  localStorage.setItem(wishlistKey, JSON.stringify(updated));
  window.dispatchEvent(new Event(wishlistChanged));
}
