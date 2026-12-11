import Image from "next/image";
import Link from "next/link";
import { products } from "./catalog";

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        All products
      </h1>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <li key={product.id}>
            <Link
              href={`/products/${product.id}`}
              className="block h-full overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-sky-600 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              <div className="relative aspect-[4/3] bg-slate-50">
                <Image
                  src={`/product-images/${product.id}.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 1152px) 360px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>

              <div className="p-6">
                <p className="text-sm text-slate-600">{product.category}</p>
                <h2 className="mt-1 text-xl font-semibold">{product.name}</h2>
                <p className="mt-4 font-semibold">AED {product.priceAED}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}