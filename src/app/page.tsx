import { ButtonLink } from "@/components/common/ButtonLink";
import { PageHero } from "@/components/common/PageHero";
import { ProductList } from "@/components/products/ProductList";
import { company } from "@/data/company";

export default function HomePage() {
  return (
    <>
      <PageHero title={company.name} description={company.description}>
        <ButtonLink href="/products">Explore products</ButtonLink>
      </PageHero>
      <ProductList />
    </>
  );
}
