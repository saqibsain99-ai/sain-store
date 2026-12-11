"use client";

import { useState } from "react";

type AddToCartButtonProps = {
  productId: string;
};

export default function AddToCartButton({ productId }: AddToCartButtonProps) {
  const [message, setMessage] = useState("");

  function addToCart() {
    const storageKey = `sain-store:cart:${productId}`;

    try {
      const savedQuantity = localStorage.getItem(storageKey);
      const nextQuantity = Number(savedQuantity ?? "0") + 1;

      if (!Number.isSafeInteger(nextQuantity) || nextQuantity < 1) {
        setMessage("The saved quantity for this item is invalid.");
        return;
      }

      localStorage.setItem(storageKey, String(nextQuantity));
      setMessage(`Added to cart. Quantity of this item: ${nextQuantity}.`);
    } catch {
      setMessage("Your browser could not save this item. Please try again.");
    }
  }

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={addToCart}
        className="rounded-lg bg-slate-900 px-5 py-3 font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
      >
        Add to cart
      </button>
      <p role="status" className="mt-2 text-sm text-slate-700">
        {message}
      </p>
    </div>
  );
}