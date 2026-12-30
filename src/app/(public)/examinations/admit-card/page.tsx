import type { Metadata } from "next";

import ExamHero from "@/features/examinations/components/ExamHero";

import AdmitCardSearch from "@/features/examinations/components/AdmitCardSearch";

export const metadata: Metadata = {
  title: "Admit Card | MAKTAB HANFIA RAZWIA",
  description:
    "Search and print examination admit cards.",
};

export default function AdmitCardPage() {
  return (
    <>

      <ExamHero
        title="Examination Admit Card"
        description="Search your admit card using your examination details."
      />

      <section className="bg-background py-5 sm:py-7">

        <div className="site-container">

          <AdmitCardSearch />

        </div>

      </section>

    </>
  );
}