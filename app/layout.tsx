import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sain Store",
};

type LayoutProps = {
  children: ReactNode;
};

const navLinkClass =
  "rounded-md px-3 py-2 font-medium transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-white";

function StoreNavigation() {
  return (
    <header className="bg-slate-900 text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6"
      >
        <span className="text-xl font-bold">Sain Store</span>

        <div className="flex items-center gap-1">
          <Link href="/" className={navLinkClass}>
            Home
          </Link>
          <Link href="/products" className={navLinkClass}>
            Products
          </Link>
          <Link href="/cart" className={navLinkClass}>
            Cart
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <StoreNavigation />
        {children}
      </body>
    </html>
  );
}