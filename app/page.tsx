import Image from "next/image";
import Link from "next/link";
import { products, type Product } from "./products/catalog";

type Category = {
  name: Product["category"];
  description: string;
  photoPosition: string;
};

const categories: Category[] = [
  {
    name: "Home",
    description: "Everyday kitchen and desk essentials.",
    photoPosition: "sm:object-bottom",
  },
  {
    name: "Tech",
    description: "Accessories for your everyday devices.",
    photoPosition: "sm:object-center",
  },
  {
    name: "Travel",
    description: "Bags and essentials for your next trip.",
    photoPosition: "sm:object-bottom",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <section
        aria-labelledby="hero-heading"
        className="rounded-2xl bg-sky-50 px-6 py-8 sm:p-12"
      >
        <h1
          id="hero-heading"
          className="max-w-2xl text-3xl font-bold tracking-tight text-balance text-slate-900 sm:text-5xl lg:text-6xl"
        >
          Everyday essentials for home and on the go.
        </h1>

        <p className="mt-4 max-w-xl leading-relaxed text-pretty text-slate-700 sm:text-lg">
          Explore the Sain Store collection and find something that fits
          your daily routine.
        </p>
      </section>

      <section aria-labelledby="categories-heading" className="py-6 sm:py-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="categories-heading"
            className="text-xl font-bold tracking-tight sm:text-2xl"
          >
            Product categories
          </h2>
          <Link
            href="/products"
            className="rounded-md py-2 text-sm font-semibold text-sky-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-sky-700"
          >
            View all products
          </Link>
        </div>

        <ul className="mt-3 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {categories.map(({ name, description, photoPosition }) => {
            // Use the first matching product for the photo. The link shows the whole category.
            const cover = products.find((product) => product.category === name);
            if (!cover) return null;

            return (
              <li key={name}>
                <Link
                  href={`/products?category=${encodeURIComponent(name.toLowerCase())}`}
                  aria-label={`Shop ${name} products`}
                  className="group flex h-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 transition-shadow hover:border-sky-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 sm:flex-col sm:items-stretch sm:gap-0 sm:overflow-hidden sm:p-0"
                >
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:aspect-8/5 sm:h-auto sm:w-full sm:rounded-none">
                    <Image
                      src={`/product-images/${cover.id}.jpg`}
                      alt=""
                      fill
                      sizes="(min-width: 1152px) 355px, (min-width: 640px) 33vw, 80px"
                      className={`object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 ${photoPosition}`}
                    />
                  </div>
                  <div className="flex grow items-center justify-between gap-2 sm:items-start sm:p-4 lg:p-5">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight group-hover:text-sky-800 lg:text-xl">
                        {name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{description}</p>
                    </div>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-800 transition-colors group-hover:bg-sky-800 group-hover:text-white">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-4"
                      >
                        <path d="M4 12h16m-7-7 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
