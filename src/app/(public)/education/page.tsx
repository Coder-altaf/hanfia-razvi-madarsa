import type { Metadata } from "next";

import EducationHero from "@/features/education/components/EducationHero";

import ProgramsSection from "@/features/education/components/ProgramsSection";

import EducationApproach from "@/features/education/components/EducationApproach";

import AboutCTA from "@/features/about/components/AboutCTA";

export const metadata: Metadata = {
  title: "Education | MAKTAB HANFIA RAZWIA",

  description:
    "Explore educational programs, Islamic studies, language learning and academic education at Maktab Hanfia Razwia.",
};

export default function EducationPage() {
  return (
    <>
      <EducationHero />

      <ProgramsSection />

      <EducationApproach />

      <AboutCTA />
    </>
  );
}