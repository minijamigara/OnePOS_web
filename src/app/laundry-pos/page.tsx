import type { Metadata } from "next";
import { Faq } from "@/components/common/Faq";
import { LaundryIllustration } from "@/components/products/LaundryIllustration";
import { LaundryTicket } from "@/components/products/LaundryTicket";
import { ProductAreas } from "@/components/products/ProductAreas";
import { ProductBanner } from "@/components/products/ProductBanner";
import { ProductClosing } from "@/components/products/ProductClosing";
import { ProductComparison } from "@/components/products/ProductComparison";
import { ProductFeatures } from "@/components/products/ProductFeatures";
import { ProductHero } from "@/components/products/ProductHero";
import { ProductSteps } from "@/components/products/ProductSteps";
import { ProductSupport } from "@/components/products/ProductSupport";
import {
  laundryAreas,
  laundryBanner,
  laundryClosing,
  laundryFaq,
  laundryFeatures,
  laundryHero,
  laundrySteps,
  laundrySupport,
  laundryVersus,
} from "@/data/laundry-pos";
import { laundryPos } from "@/data/products";

export const metadata: Metadata = {
  title: laundryPos.menuLabel,
  description: laundryPos.summary,
};

export default function LaundryPosPage() {
  return (
    <>
      <ProductHero label={laundryPos.name} {...laundryHero}>
        <LaundryIllustration />
      </ProductHero>
      <ProductFeatures label={laundryPos.name} {...laundryFeatures} />
      <ProductAreas {...laundryAreas} />
      <ProductBanner {...laundryBanner} />
      <ProductSteps label={laundryPos.name} {...laundrySteps} />
      <ProductComparison {...laundryVersus} />
      <ProductSupport {...laundrySupport} />
      <Faq {...laundryFaq} background="white" />
      <ProductClosing label={laundryPos.name} {...laundryClosing}>
        <LaundryTicket />
      </ProductClosing>
    </>
  );
}
