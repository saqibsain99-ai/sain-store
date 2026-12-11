export type Product = {
  id: string;
  name: string;
  category: "Home" | "Tech" | "Travel";
  priceAED: number;
};

export const products: Product[] = [
  {
    id: "ceramic-mug",
    name: "Ceramic Mug",
    category: "Home",
    priceAED: 35,
  },
  {
    id: "wireless-mouse",
    name: "Wireless Mouse",
    category: "Tech",
    priceAED: 89,
  },
  {
    id: "canvas-tote",
    name: "Canvas Tote",
    category: "Travel",
    priceAED: 49,
  },
];