import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { Policies } from "@/components/about/Policies";
import { Principles } from "@/components/about/Principles";
import { CallToAction } from "@/components/sections/CallToAction";
import { aboutHero } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description: aboutHero.description,
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <Principles />
      <Policies />
      <CallToAction />
    </>
  );
}
