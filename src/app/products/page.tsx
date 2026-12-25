import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { ProductList } from "@/components/products/ProductList";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <>
      <PageHero title="Products" description="Explore the OnePOS product portfolio." />
      <ProductList />
    </>
  );
}
