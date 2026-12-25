import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { company } from "@/data/company";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return <PageHero title={`About ${company.name}`} description={company.description} />;
}
