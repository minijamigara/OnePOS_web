import type { Metadata } from "next";
import { ButtonLink } from "@/components/common/ButtonLink";
import { PageHero } from "@/components/common/PageHero";

export const metadata: Metadata = { title: "Pricing" };

// Placeholder until prices are confirmed.
export default function PricingPage() {
  return (
    <PageHero
      title="Pricing"
      description="Contact our team for current pricing. Tell us a little about your business so we can give you the right information."
    >
      <ButtonLink href="/contact">Ask about pricing</ButtonLink>
    </PageHero>
  );
}
