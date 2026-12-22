"use client";

import { useSyncExternalStore } from "react";
import { readCart, subscribeToCart } from "./cart-data";

// Two mugs and one mouse count as three items, even though there are two products.
function readItemCount(): number | null {
  const items = readCart();
  if (items === "unavailable") return null;

  let count = 0;
  for (const item of items) {
    count += item.quantity;
  }
  return count;
}

export default function CartBadge() {
  // The server cannot see localStorage. React reads it when the page opens.
  const count = useSyncExternalStore(subscribeToCart, readItemCount, () => null);

  // Reserve the space so the navigation stays still while the count loads.
  if (count === null) {
    return <span aria-hidden="true" className="w-6" />;
  }

  const label = `${count} ${count === 1 ? "item" : "items"}`;
  const colors = count > 0
    ? "bg-sky-300 text-slate-950"
    : "bg-slate-700 text-slate-100";

  return (
    <span
      title={label}
      className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-bold tabular-nums transition-colors ${colors}`}
    >
      <span aria-hidden="true">{count > 99 ? "99+" : count}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
