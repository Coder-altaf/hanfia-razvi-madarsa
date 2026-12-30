import type { Metadata } from "next";

import ResultHero from "@/features/results/components/ResultHero";
import ResultSearch from "@/features/results/components/ResultSearch";

export const metadata: Metadata = {
  title: "Examination Results | MAKTAB HANFIA RAZWIA",

  description:
    "Search examination results and view subject-wise marksheets from Maktab Hanfia Razwia.",
};

export default function ResultsPage() {
  return (
    <>
      <ResultHero />

      <section className="bg-background py-4 sm:py-5 lg:py-7">

        <div className="mx-auto w-full max-w-[1050px] px-3 sm:px-5 lg:px-6">

          <ResultSearch />

        </div>

      </section>
    </>
  );
}