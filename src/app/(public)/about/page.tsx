import type { Metadata } from "next";

import AboutHero from "@/features/about/components/AboutHero";
import AboutOverview from "@/features/about/components/AboutOverview";
import MissionVision from "@/features/about/components/MissionVision";
import CoreValues from "@/features/about/components/CoreValues";
import AboutCTA from "@/features/about/components/AboutCTA";

export const metadata: Metadata = {
  title: "About Us | MAKTAB HANFIA RAZWIA",

  description:
    "Learn about Maktab Hanfia Razwia, our educational mission, vision and Islamic values.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      <AboutOverview />

      <MissionVision />

      <CoreValues />

      <AboutCTA />
    </>
  );
}