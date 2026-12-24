"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "../products/catalog";
import { toggleWishlist, useWishlist } from "./wishlist-data";

type HeartProps = {
  filled?: boolean;
  className: string;
};

export function Heart({ filled = false, className }: HeartProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20.5 4.9a5.4 5.4 0 0 0-7.6 0l-.9.9-.9-.9a5.4 5.4 0 0 0-7.6 7.7L12 21l8.5-8.4a5.4 5.4 0 0 0 0-7.7Z" />
    </svg>
  );
}

export function WishlistButton({ product }: { product: Product }) {
  const { items, loading } = useWishlist();
  const [error, setError] = useState("");
  const saved = items.some((item) => item.id === product.id);
  const action = saved
    ? `Remove ${product.name} from wishlist`
    : `Save ${product.name} to wishlist`;

  function handleClick() {
    try {
      toggleWishlist(product.id);
      setError("");
    } catch {
      setError("Could not update your wishlist. Check browser storage and try again.");
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label={action}
        title={action}
        aria-pressed={saved}
        disabled={loading}
        onClick={handleClick}
        className="absolute bottom-3 left-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-slate-900 shadow-md ring-1 ring-black/5 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sky-600 aria-pressed:text-rose-600 motion-safe:active:scale-95"
      >
        <Heart filled={saved} className="size-6" />
      </button>

      {error && (
        <p
          role="alert"
          className="absolute inset-x-2 top-2 z-10 rounded-lg bg-slate-900 p-3 text-sm text-white"
        >
          {error}
        </p>
      )}
    </>
  );
}

export function WishlistLink({ className }: { className: string }) {
  const { items } = useWishlist();
  const count = items.length;
  const label = `Wishlist, ${count} saved ${count === 1 ? "product" : "products"}`;
  const badgeStyle = count > 0
    ? "flex bg-rose-200 text-slate-950"
    : "hidden bg-slate-700 text-slate-100 sm:flex";

  return (
    <Link
      href="/wishlist"
      aria-label={label}
      title="Wishlist"
      className={`${className} relative min-w-11 justify-center`}
    >
      <Heart
        filled={count > 0}
        className={count > 0 ? "size-5 text-rose-300" : "size-5"}
      />
      <span className="hidden sm:inline">Wishlist</span>
      <span className={`absolute top-0.5 right-0.5 h-4 min-w-4 items-center justify-center rounded-full px-1 text-xs font-bold tabular-nums sm:static sm:h-6 sm:min-w-6 sm:px-1.5 ${badgeStyle}`}>
        {count > 99 ? "99+" : count}
      </span>
    </Link>
  );
}
