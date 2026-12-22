"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  calculateCartTotal,
  readCart,
  readQuantity,
  saveQuantity,
  type CartItem,
} from "./cart-data";

type CartState = "loading" | "unavailable" | CartItem[];

const quantityButtonClass =
  "h-10 w-10 rounded-lg border border-slate-300 text-lg font-semibold hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-700 disabled:cursor-not-allowed disabled:opacity-40";

export default function CartPage() {
  const [cart, setCart] = useState<CartState>("loading");
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    function refreshCart() {
      setCart(readCart());
    }

    const frame = window.requestAnimationFrame(refreshCart);
    window.addEventListener("storage", refreshCart);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("storage", refreshCart);
    };
  }, []);

  function changeQuantity(productId: string, change: -1 | 1) {
    setSaveError("");

    try {
      const current = readQuantity(productId);
      if (current === null) {
        setCart("unavailable");
        return;
      }
      const next = current + change;

      if (current > 0 && Number.isSafeInteger(next) && next >= 1) {
        saveQuantity(productId, next);
      }

      setCart(readCart());
    } catch {
      setSaveError("Your browser could not save the new quantity. Please try again.");
    }
  }

  function removeProduct(productId: string) {
    setSaveError("");

    try {
      saveQuantity(productId, 0);
      setCart(readCart());
    } catch {
      setSaveError("Your browser could not remove this item. Please try again.");
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Shopping cart
      </h1>

      {saveError && (
        <p role="alert" className="mt-4 text-red-700">{saveError}</p>
      )}

      {cart === "loading" ? (
        <p role="status" className="mt-6">Loading your cart…</p>
      ) : cart === "unavailable" ? (
        <p role="alert" className="mt-6">
          Your browser could not read your saved cart. Try refreshing the page.
        </p>
      ) : cart.length === 0 ? (
        <section className="mt-6 rounded-2xl border border-slate-200 p-8 text-center">
          <h2 className="text-xl font-semibold">Your cart is empty</h2>
          <p className="mt-2 text-slate-600">
            Browse the collection to find something for your cart.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-700"
          >
            Browse products
          </Link>
        </section>
      ) : (
        <ul className="mt-6 space-y-3">
          {cart.map(({ product, quantity }) => (
            <li
              key={product.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-5"
            >
              <div>
                <h2 className="text-xl font-semibold">{product.name}</h2>
                <p className="mt-1 text-slate-600">AED {product.priceAED} each</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${product.name}`}
                  disabled={quantity === 1}
                  onClick={() => changeQuantity(product.id, -1)}
                  className={quantityButtonClass}
                >
                  −
                </button>

                <span aria-live="polite" className="font-medium tabular-nums">
                  Quantity: {quantity}
                </span>

                <button
                  type="button"
                  aria-label={`Increase quantity of ${product.name}`}
                  disabled={quantity === Number.MAX_SAFE_INTEGER}
                  onClick={() => changeQuantity(product.id, 1)}
                  className={quantityButtonClass}
                >
                  +
                </button>

                <button
                  type="button"
                  aria-label={`Remove ${product.name} from cart`}
                  onClick={() => removeProduct(product.id)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-700"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {Array.isArray(cart) && (
        <div className="mt-6">
          <p
            role="status"
            className="flex items-center justify-between rounded-xl bg-slate-100 p-5 text-xl font-semibold"
          >
            <span>Cart total</span>
            <span className="tabular-nums">AED {calculateCartTotal(cart)}</span>
          </p>

          {cart.length > 0 && (
            <Link
              href="/checkout"
              className="mt-4 block rounded-lg bg-slate-900 px-5 py-3 text-center font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 sm:ml-auto sm:w-fit"
            >
              Proceed to checkout
            </Link>
          )}
        </div>
      )}
    </main>
  );
}
