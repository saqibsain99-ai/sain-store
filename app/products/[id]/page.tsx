import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "../catalog";
import { WishlistButton } from "../../wishlist/WishlistControls";
import AddToCartButton from "./AddToCartButton";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-6 md:grid-cols-2 md:items-center md:gap-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-50">
          <Image
            src={`/product-images/${product.id}.jpg`}
            alt={product.name}
            fill
            sizes="(min-width: 1152px) 536px, (min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
          <WishlistButton product={product} />
        </div>

        <div>
          <p className="text-sm font-medium text-slate-600">
            {product.category}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold">
            AED {product.priceAED}
          </p>
          <AddToCartButton key={product.id} productId={product.id} />
        </div>
      </div>
    </main>
  );
}