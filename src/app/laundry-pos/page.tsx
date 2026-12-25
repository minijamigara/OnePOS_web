import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { laundryPos } from "@/data/products";

export const metadata: Metadata = {
  title: laundryPos.name,
  description: laundryPos.summary,
};

export default function LaundryPosPage() {
  return <PageHero title={laundryPos.name} description={laundryPos.summary} />;
}
