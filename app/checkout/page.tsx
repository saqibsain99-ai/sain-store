"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { calculateCartTotal, readCart, type CartItem } from "../cart/cart-data";

type CheckoutCart = "loading" | "unavailable" | CartItem[];

const fieldClass =
  "mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-sky-700 focus:outline-2 focus:outline-sky-700";

function OrderSummary({ items }: { items: CartItem[] }) {
  return (
    <section
      aria-labelledby="summary-heading"
      className="rounded-2xl bg-slate-50 p-6"
    >
      <h2 id="summary-heading" className="text-xl font-semibold">
        Order summary
      </h2>

      <ul className="mt-4 divide-y divide-slate-200">
        {items.map(({ product, quantity }) => (
          <li
            key={product.id}
            className="flex items-start justify-between gap-4 py-3"
          >
            <div>
              <p className="font-medium">{product.name}</p>
              <p className="mt-1 text-sm text-slate-600">
                {quantity} × AED {product.priceAED}
              </p>
            </div>
            <p className="whitespace-nowrap font-medium tabular-nums">
              AED {product.priceAED * quantity}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-2 flex justify-between gap-4 border-t border-slate-300 pt-4 text-lg font-bold">
        <span>Order total</span>
        <span className="tabular-nums">AED {calculateCartTotal(items)}</span>
      </p>
    </section>
  );
}

export default function CheckoutPage() {
  const [cart, setCart] = useState<CheckoutCart>("loading");
  const [message, setMessage] = useState("");
  const [confirmedTotal, setConfirmedTotal] = useState<number | null>(null);

  useEffect(() => {
    function refreshCart() {
      const savedCart = readCart();
      setCart(savedCart);

      if (Array.isArray(savedCart) && savedCart.length > 0) {
        setConfirmedTotal(null);
      }
    }

    const frame = window.requestAnimationFrame(refreshCart);
    window.addEventListener("storage", refreshCart);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("storage", refreshCart);
    };
  }, []);

  function placeDemoOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!Array.isArray(cart) || cart.length === 0) {
      return;
    }

    const details = new FormData(event.currentTarget);
    const fullName = String(details.get("fullName") ?? "").trim();
    const address = String(details.get("address") ?? "").trim();

    if (!fullName || !address) {
      setMessage("Please enter a name and delivery address using more than spaces.");
      return;
    }

    const savedCart = readCart();

    if (savedCart === "unavailable") {
      setMessage("Your browser could not read your cart. Please try again.");
      return;
    }

    const cartChanged =
      savedCart.length !== cart.length ||
      savedCart.some((item, index) =>
        item.product.id !== cart[index].product.id ||
        item.quantity !== cart[index].quantity
      );

    if (cartChanged) {
      setCart(savedCart);
      setMessage("Your cart changed. Please review the updated summary.");
      return;
    }

    const total = calculateCartTotal(savedCart);

    try {
      for (const item of savedCart) {
        localStorage.removeItem(`sain-store:cart:${item.product.id}`);
      }
    } catch {
      setCart(readCart());
      setMessage("Your browser could not finish checkout. Please review your cart.");
      return;
    }

    setConfirmedTotal(total);
    setCart([]);
    setMessage("");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/cart"
        className="text-sm font-medium text-sky-800 underline underline-offset-4"
      >
        Back to cart
      </Link>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        Checkout
      </h1>

      {confirmedTotal !== null ? (
        <section
          role="status"
          className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6"
        >
          <h2 className="text-2xl font-semibold">Demo order placed</h2>
          <p className="mt-2">Order total: AED {confirmedTotal}</p>
          <Link
            href="/products"
            className="mt-4 inline-block font-medium text-sky-800 underline"
          >
            Continue shopping
          </Link>
        </section>
      ) : cart === "loading" ? (
        <p role="status" className="mt-6">Loading your order summary…</p>
      ) : cart === "unavailable" ? (
        <p role="alert" className="mt-6">
          Your browser could not read your cart. Try refreshing the page.
        </p>
      ) : cart.length === 0 ? (
        <p className="mt-6">
          Your cart is empty.{" "}
          <Link href="/products" className="text-sky-800 underline">
            Browse products
          </Link>
        </p>
      ) : (
        <div className="mt-6 grid items-start gap-6 md:grid-cols-2">
          <OrderSummary items={cart} />

          <form onSubmit={placeDemoOrder} onChange={() => setMessage("")}>
            <fieldset className="space-y-5 rounded-2xl border border-slate-200 p-6">
              <legend className="px-2 text-xl font-semibold">Delivery details</legend>

              <div>
                <label htmlFor="full-name" className="font-medium">Full name</label>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="email" className="font-medium">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="address" className="font-medium">Delivery address</label>
                <textarea
                  id="address"
                  name="address"
                  autoComplete="street-address"
                  rows={3}
                  required
                  className={fieldClass}
                />
              </div>
            </fieldset>

            <button
              type="submit"
              className="mt-5 rounded-lg bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              Place demo order
            </button>
            <p role="status" className="mt-3 text-sm text-slate-700">{message}</p>
          </form>
        </div>
      )}
    </main>
  );
}