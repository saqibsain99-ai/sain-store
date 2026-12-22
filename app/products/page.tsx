"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { products, type Product } from "./catalog";
import AddToCartButton from "./[id]/AddToCartButton";

// Product["category"] reuses the allowed category names from catalog.ts.
// "All" lets shoppers browse every category.
type Category = "All" | Product["category"];

// A Set keeps each category once, even when several products share it.
const categories: Category[] = [
  "All",
  ...new Set(products.map((product) => product.category)),
];

// Record gives each category a matching SVG icon for the desktop sidebar.
const icons: Record<Category, string> = {
  All: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  Home: "M3 10l9-7 9 7v11h-7v-7h-4v7H3z",
  Tech: "M2 4h20v13H2z M12 17v4 M8 21h8",
  Travel: "M4 7h16v13H4z M9 7V4h6v3 M8 7v13 M16 7v13",
};

// This component displays one product. It uses the same cart button as the detail page.
// The product prop must match the Product type, including its numeric priceAED.
function ProductCard({ product }: { product: Product }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
      <Link
        href={`/products/${product.id}`}
        className="group grow focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-700"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 sm:aspect-square">
          <Image
            src={`/product-images/${product.id}.jpg`}
            alt=""
            fill
            sizes="(min-width: 1152px) 272px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
          />
        </div>
        <div className="px-5 pt-4 sm:pt-5">
          <p className="text-xs font-semibold tracking-widest text-sky-800 uppercase">
            {product.category}
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight group-hover:text-sky-800">
            {product.name}
          </h2>
          <p className="mt-2 text-lg font-bold">AED {product.priceAED}</p>
        </div>
      </Link>

      {/* Keep the button outside the link so adding an item stays on this page. */}
      <div
        role="group"
        aria-label={product.name}
        className="px-5 pb-3 sm:pb-4 [&_button]:w-full [&_button]:cursor-pointer"
      >
        <AddToCartButton productId={product.id} />
      </div>
    </li>
  );
}

export default function ProductsPage() {
  // Each fresh visit starts with a clean search. Back restores the previous one.
  const router = useRouter();

  // Wait for the URL before showing results for a specific category.
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p role="status" className="text-slate-600">Loading products…</p>
        </main>
      }
    >
      <ProductBrowser key={router.bfcacheId} />
    </Suspense>
  );
}

function ProductBrowser() {
  const router = useRouter();
  // A link like /products?category=tech selects Tech, even after a refresh.
  const searchParams = useSearchParams();
  const requested = searchParams.get("category")?.trim().toLowerCase();
  const category =
    categories.find((item) => item.toLowerCase() === requested) ?? "All";

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  // Keep the URL and the selected category together. Back and Forward work too.
  function selectCategory(next: Category) {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "All") {
      params.delete("category");
    } else {
      params.set("category", next.toLowerCase());
    }

    const query = params.toString();
    if (query === searchParams.toString()) return;

    const href = query ? `/products?${query}` : "/products";
    router.push(href, { scroll: false });
  }

  // Match every search word, ignoring capitals and extra spaces.
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  // With no search words, every product passes this test.
  const matches = products.filter((product) => {
    const text = `${product.name} ${product.category}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  // Apply the category to the search matches. filter() creates a new array.
  const results = matches.filter(
    (product) => category === "All" || product.category === category,
  );

  // Sort only the results. "Featured" keeps the original catalog order.
  if (sort === "low") {
    results.sort((a, b) => a.priceAED - b.priceAED);
  } else if (sort === "high") {
    results.sort((a, b) => b.priceAED - a.priceAED);
  } else if (sort === "name") {
    results.sort((a, b) => a.name.localeCompare(b.name, "en"));
  }

  function resetFilters() {
    setSearch("");
    selectCategory("All");
    setSort("featured");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-8">
      {/* Search and sorting share a row when there is enough space. */}
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-5 sm:border-b sm:border-slate-200 sm:pb-6">
        <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-300 bg-slate-50 px-4 focus-within:ring-2 focus-within:ring-sky-700">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-5 shrink-0 text-slate-500"
          >
            <circle cx="10.5" cy="10.5" r="7" />
            <path d="m16 16 5 5" />
          </svg>
          <span className="sr-only">Search products</span>
          <input
            type="search"
            placeholder="Search by name or category"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-11 w-full min-w-0 outline-none sm:h-12 placeholder:text-slate-500"
          />
        </label>

        <label className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 text-sm focus-within:ring-2 focus-within:ring-sky-700">
          <span className="text-slate-600">Sort by</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="h-11 grow cursor-pointer bg-white font-semibold outline-none sm:h-12"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to high</option>
            <option value="high">Price: High to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </label>
      </div>

      {/* The sidebar moves above the results on small screens. */}
      <div className="mt-4 flex flex-col gap-4 sm:mt-6 sm:gap-6 md:flex-row lg:gap-8">
        <aside
          aria-label="Product categories"
          className="md:w-48 md:shrink-0 md:border-r md:border-slate-200 md:pr-5 lg:w-56"
        >
          <h2 className="text-base font-semibold sm:text-lg md:leading-9">
            Categories
          </h2>
          <div className="mt-2 flex flex-wrap gap-2 md:mt-5 md:flex-col md:gap-1">
            {categories.map((item) => {
              // Counts show what each category would return for the current search.
              const count = matches.filter(
                (product) => item === "All" || item === product.category,
              ).length;

              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => selectCategory(item)}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl bg-slate-50 px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-700 aria-pressed:bg-sky-100 aria-pressed:font-semibold aria-pressed:text-sky-900 md:bg-transparent md:text-base"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    className="hidden size-5 md:block"
                  >
                    <path d={icons[item]} />
                  </svg>
                  {item}
                  <span
                    aria-hidden="true"
                    className="ml-auto hidden text-sm tabular-nums md:block"
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <section aria-labelledby="results-heading" className="min-w-0 flex-1">
          <div className="mb-3 flex min-h-9 flex-wrap items-center gap-x-3 gap-y-1 sm:mb-5">
            <h1
              id="results-heading"
              className="text-xl font-bold tracking-tight sm:text-3xl"
            >
              {category === "All" ? "All products" : category}
            </h1>
            <p role="status" className="text-sm text-slate-600">
              {results.length} {results.length === 1 ? "result" : "results"}
            </p>
            {(search || category !== "All" || sort !== "featured") && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto cursor-pointer py-2 text-sm font-semibold text-sky-800 hover:underline"
              >
                Reset all
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 px-5 py-16 text-center">
              <h2 className="text-xl font-semibold">No matching products</h2>
              <p className="mt-2 text-slate-600">
                Try another search, choose a different category, or select Reset
                all.
              </p>
            </div>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* Start with one column, then use two on tablets and three on desktops. */}
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
