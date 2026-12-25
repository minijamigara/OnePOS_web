import type { Metadata } from "next";
import { ContactSection } from "@/features/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to the OnePOS team about your business.",
};

export default function ContactPage() {
  return <ContactSection />;
}
