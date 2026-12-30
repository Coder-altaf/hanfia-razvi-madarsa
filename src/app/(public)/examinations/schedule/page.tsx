import type { Metadata } from "next";

import ExamHero from "@/features/examinations/components/ExamHero";

import ExamSchedule from "@/features/examinations/components/ExamSchedule";

export const metadata: Metadata = {
  title: "Exam Schedule | MAKTAB HANFIA RAZWIA",
  description:
    "View examination schedules and subject-wise date sheets.",
};

export default function ExamSchedulePage() {
  return (
    <>

      <ExamHero
        title="Exam Schedule"
        description="View examination dates, subject details and timings."
      />

      <section className="bg-background py-5 sm:py-7">

        <div className="site-container">

          <ExamSchedule />

        </div>

      </section>

    </>
  );
}