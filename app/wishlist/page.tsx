"use client";

import Link from "next/link";
import ProductCard from "../products/ProductCard";
import { Heart } from "./WishlistControls";
import { useWishlist } from "./wishlist-data";

export default function WishlistPage() {
  const { items, loading, unavailable } = useWishlist();

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 sm:mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          My wishlist
        </h1>
        <p role="status" className="text-sm text-slate-600">
          {loading && "Loading…"}
          {!loading && !unavailable &&
            `${items.length} ${items.length === 1 ? "item" : "items"}`}
        </p>
        {items.length > 0 && (
          <Link
            href="/products"
            className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-sky-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-sky-700"
          >
            Browse products <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>

      {!loading && items.length === 0 && (
        <div className="flex flex-col items-center rounded-2xl bg-slate-50 px-5 py-16 text-center">
          <div className="grid size-16 place-items-center rounded-full bg-rose-100 text-rose-600">
            <Heart className="size-8" />
          </div>
          <h2 className="mt-5 text-xl font-semibold">
            {unavailable ? "Wishlist unavailable" : "Your wishlist is empty"}
          </h2>
          <p className="mt-2 text-slate-600">
            {unavailable
              ? "Allow browser storage and refresh to see your saved products."
              : "Tap the heart on a product to save it here."}
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-slate-900 px-6 font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            Explore products
          </Link>
        </div>
      )}

      {items.length > 0 && (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      )}
    </main>
  );
}
