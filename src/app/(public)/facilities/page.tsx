import type { Metadata } from "next";

import FacilitiesHero from "@/features/facilities/components/FacilitiesHero";

import FacilitiesSection from "@/features/facilities/components/FacilitiesSection";

import FacilitiesCTA from "@/features/facilities/components/FacilitiesCTA";

export const metadata: Metadata = {
  title:
    "Campus & Facilities | MAKTAB HANFIA RAZWIA",

  description:
    "Explore the campus, classrooms and educational facilities at Maktab Hanfia Razwia.",
};

export default function FacilitiesPage() {
  return (
    <>
      <FacilitiesHero />

      <FacilitiesSection />

      <FacilitiesCTA />
    </>
  );
}