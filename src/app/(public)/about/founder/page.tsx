import type { Metadata } from "next";

import FounderHero from "@/features/about/components/FounderHero";
import FounderProfile from "@/features/about/components/FounderProfile";
import FounderBiography from "@/features/about/components/FounderBiography";
import FounderVision from "@/features/about/components/FounderVision";

export const metadata: Metadata = {
  title: "Our Founder | MAKTAB HANFIA RAZWIA",

  description:
    "Learn about the founder, educational vision and institutional legacy of Maktab Hanfia Razwia.",
};

export default function FounderPage() {
  return (
    <>
      <FounderHero />

      <FounderProfile />

      <FounderBiography />

      <FounderVision />
    </>
  );
}