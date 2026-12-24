import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import CartBadge from "./cart/CartBadge";
import { WishlistLink } from "./wishlist/WishlistControls";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sain Store",
};

type LayoutProps = {
  children: ReactNode;
};

const navLinkClass =
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-sm font-medium transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-white min-[360px]:px-1.5 sm:gap-2 sm:px-3 sm:text-base";

function StoreNavigation() {
  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-1 gap-y-2 px-2 py-2.5 min-[360px]:px-4 sm:px-6"
      >
        <span className="text-sm font-bold min-[360px]:text-lg sm:text-xl">Sain Store</span>

        <div className="flex items-center sm:gap-1">
          <Link href="/" className={navLinkClass}>
            Home
          </Link>
          <Link href="/products" className={navLinkClass}>
            Products
          </Link>
          <WishlistLink className={navLinkClass} />
          <Link href="/cart" className={navLinkClass}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d="M2 3h3l2.4 11.5a2 2 0 0 0 2 1.5H18a2 2 0 0 0 2-1.5L22 7H6" />
              <circle cx="10" cy="20" r="1.25" />
              <circle cx="18" cy="20" r="1.25" />
            </svg>
            <span className="sr-only min-[420px]:not-sr-only">Cart</span>
            <CartBadge />
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en" className="scroll-pt-16 overscroll-y-none">
      <body className="min-h-screen overscroll-y-none bg-white text-slate-900">
        <StoreNavigation />
        {children}
      </body>
    </html>
  );
}
