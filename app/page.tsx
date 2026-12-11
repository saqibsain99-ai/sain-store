type Category = {
  name: string;
  description: string;
};

const categories: Category[] = [
  {
    name: "Home",
    description: "Everyday items for your kitchen, desk, and living space.",
  },
  {
    name: "Tech",
    description: "Accessories for the devices you use every day.",
  },
  {
    name: "Travel",
    description: "Bags and essentials for your next trip.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <section
        aria-labelledby="hero-heading"
        className="rounded-2xl bg-sky-50 px-6 py-12 sm:px-12 sm:py-20"
      >
        <h1
          id="hero-heading"
          className="max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl"
        >
          Everyday essentials for home and on the go.
        </h1>

        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">
          Explore the Sain Store collection and find something that fits
          your daily routine.
        </p>
      </section>

      <section aria-labelledby="categories-heading" className="py-10">
        <h2
          id="categories-heading"
          className="text-2xl font-bold text-slate-900"
        >
          Product categories
        </h2>

        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {categories.map((category) => (
            <li
              key={category.name}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <h3 className="text-xl font-semibold text-slate-900">
                {category.name}
              </h3>
              <p className="mt-2 text-slate-600">
                {category.description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}