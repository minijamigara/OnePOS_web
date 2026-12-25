import type { Product } from "@/types/product";

export const laundryPos: Product = {
  name: "Laundry POS",
  menuLabel: "Laundry POS System",
  summary: "Point of sale software for laundry businesses.",
  href: "/laundry-pos",
};

/** Every product listed here appears in the header menu and footer. */
export const products: Product[] = [laundryPos];
