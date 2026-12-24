import Image from "next/image";
import Link from "next/link";
import { WishlistButton } from "../wishlist/WishlistControls";
import AddToCartButton from "./[id]/AddToCartButton";
import type { Product } from "./catalog";

// The catalog and wishlist use the same photo, price, heart and cart counter.
export default function ProductCard({ product }: { product: Product }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
      <div className="group relative grow">
        <div className="relative aspect-4/3 overflow-hidden bg-slate-100 sm:aspect-square">
          <Image
            src={`/product-images/${product.id}.jpg`}
            alt=""
            fill
            sizes="(min-width: 1152px) 355px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-has-[a:hover]:scale-105"
          />
          <WishlistButton product={product} />
        </div>

        <div className="px-5 pt-4 sm:pt-5">
          <p className="text-xs font-semibold tracking-widest text-sky-800 uppercase">
            {product.category}
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight">
            {/* Extend the link over the photo. The heart sits above it as a separate button. */}
            <Link
              href={`/products/${product.id}`}
              className="hover:text-sky-800 focus-visible:outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-sky-700"
            >
              {product.name}
            </Link>
          </h2>
          <p className="mt-2 text-lg font-bold">AED {product.priceAED}</p>
        </div>
      </div>

      <div role="group" aria-label={product.name} className="px-5 pb-3 sm:pb-4">
        <AddToCartButton productId={product.id} />
      </div>
    </li>
  );
}
