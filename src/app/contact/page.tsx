import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";

export const metadata: Metadata = { title: "Contact" };

// The contact form will live in src/features/contact.
export default function ContactPage() {
  return <PageHero title="Contact" description="Our contact form is coming soon." />;
}
