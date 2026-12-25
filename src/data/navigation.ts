import { products } from "./products";

export interface NavLink {
  label: string;
  href: string;
}

export const productLinks: NavLink[] = products.map(({ menuLabel, href }) => ({
  label: menuLabel,
  href,
}));

/** Header links. An item without an href opens the product menu. Contact is a separate button. */
export const navigation: { label: string; href?: string }[] = [
  { label: "Home", href: "/" },
  { label: "Products" },
  { label: "Pricing", href: "/pricing" },
  { label: "Hardware", href: "/hardware" },
  { label: "About Us", href: "/about" },
];
