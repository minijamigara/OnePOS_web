import { Accelerate } from "@/components/sections/Accelerate";
import { Brochure } from "@/components/sections/Brochure";
import { CallToAction } from "@/components/sections/CallToAction";
import { Comparison } from "@/components/sections/Comparison";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Support } from "@/components/sections/Support";
import { Testimonials } from "@/components/sections/Testimonials";
import { Workflow } from "@/components/sections/Workflow";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Workflow />
      <Comparison />
      <Accelerate />
      <Brochure />
      <Testimonials />
      <Support />
      <Faq />
      <CallToAction />
    </>
  );
}
