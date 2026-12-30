import type { Metadata } from "next";

import ManagementHero from "@/features/about/components/ManagementHero";

import ManagementCommittee from "@/features/about/components/ManagementCommittee";

import ManagementResponsibilities from "@/features/about/components/ManagementResponsibilities";

import AboutCTA from "@/features/about/components/AboutCTA";

export const metadata: Metadata = {
  title:
    "Management Committee | MAKTAB HANFIA RAZWIA",

  description:
    "Learn about the management committee, institutional leadership and administrative responsibilities of Maktab Hanfia Razwia.",
};

export default function ManagementPage() {
  return (
    <>
      <ManagementHero />

      <ManagementCommittee />

      <ManagementResponsibilities />

      <AboutCTA />
    </>
  );
}