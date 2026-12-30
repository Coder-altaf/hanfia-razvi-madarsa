import type { Metadata } from "next";

import TeachersHero from "@/features/about/components/TeachersHero";

import TeacherDirectory from "@/features/about/components/TeacherDirectory";

import AboutCTA from "@/features/about/components/AboutCTA";

export const metadata: Metadata = {
  title:
    "Teachers & Staff | MAKTAB HANFIA RAZWIA",

  description:
    "Explore the educators, academic departments and administrative staff of Maktab Hanfia Razwia.",
};

export default function TeachersPage() {
  return (
    <>
      <TeachersHero />

      <TeacherDirectory />

      <AboutCTA />
    </>
  );
}