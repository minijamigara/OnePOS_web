export interface Product {
  name: string;
  /** Longer name shown in the menu and footer. */
  menuLabel: string;
  summary: string;
  /** Path of the product page. */
  href: string;
}
