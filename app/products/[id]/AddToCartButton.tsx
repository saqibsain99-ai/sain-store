"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { readQuantity, saveQuantity, subscribeToCart } from "../../cart/cart-data";
import { products } from "../catalog";

type AddToCartButtonProps = {
  productId: string;
};

const addClass =
  "h-full w-full cursor-pointer rounded-lg bg-slate-900 px-5 font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700";

const counterClass =
  "flex h-full w-full cursor-pointer items-center justify-center rounded-md text-2xl font-semibold leading-none hover:bg-blue-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-40";

export default function AddToCartButton({ productId }: AddToCartButtonProps) {
  const name = products.find((item) => item.id === productId)?.name ?? "item";
  const addButton = useRef<HTMLButtonElement>(null);
  const [error, setError] = useState("");

  // React reads the current quantity on the client and after each cart change.
  // The server starts at zero because only the browser has localStorage.
  const quantity = useSyncExternalStore(
    subscribeToCart,
    () => readQuantity(productId),
    () => 0,
  );
  const inCart = quantity !== null && quantity > 0;

  // TypeScript restricts each click to adding or removing one unit.
  function changeQuantity(change: 1 | -1) {
    const current = readQuantity(productId);
    if (current === null) {
      setError("Please enable browser storage to use the cart.");
      return;
    }

    const next = Math.max(0, current + change);
    if (!Number.isSafeInteger(next)) {
      setError("This item has reached its maximum quantity.");
      return;
    }

    try {
      saveQuantity(productId, next);
      if (next === 0) {
        // Move keyboard focus back to the button when minus disappears.
        addButton.current?.focus({ preventScroll: true });
      }
      setError("");
    } catch {
      setError("Your browser could not save this change. Please try again.");
    }
  }

  return (
    <div className="mt-6 w-40 max-w-full in-[li]:w-full">
      {/* Both states occupy the same 48-pixel-high space. */}
      <div
        role={inCart ? "group" : undefined}
        aria-label={inCart ? `Quantity of ${name}` : undefined}
        className={
          inCart
            ? "grid h-12 grid-cols-[3rem_minmax(0,1fr)_3rem] items-center rounded-lg border border-blue-600 bg-white text-center text-blue-600"
            : "h-12"
        }
      >
        {inCart && (
          <>
            <button
              type="button"
              aria-label={
                quantity === 1
                  ? `Remove ${name} from cart`
                  : `Decrease quantity of ${name}`
              }
              onClick={() => changeQuantity(-1)}
              className={counterClass}
            >
              −
            </button>
            <span className="overflow-x-auto text-lg font-bold tabular-nums">
              {quantity}
            </span>
          </>
        )}

        {/* The original button becomes the plus button after the first click. */}
        <button
          ref={addButton}
          type="button"
          aria-label={inCart ? `Increase quantity of ${name}` : undefined}
          onClick={() => changeQuantity(1)}
          disabled={quantity === Number.MAX_SAFE_INTEGER}
          className={inCart ? counterClass : addClass}
        >
          {inCart ? "+" : "Add to cart"}
        </button>
      </div>

      {/* Announce the quantity to screen readers without adding a visible row. */}
      <span role="status" className="sr-only">
        {name} in cart: {quantity ?? 0}
      </span>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
