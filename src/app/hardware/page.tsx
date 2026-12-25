import type { Metadata } from "next";
import { DeviceDetails } from "@/components/hardware/DeviceDetails";
import { HardwareHero } from "@/components/hardware/HardwareHero";
import { hardwareHero } from "@/data/hardware";

export const metadata: Metadata = {
  title: "Hardware",
  description: hardwareHero.description,
};

export default function HardwarePage() {
  return (
    <>
      <HardwareHero />
      <DeviceDetails />
    </>
  );
}
