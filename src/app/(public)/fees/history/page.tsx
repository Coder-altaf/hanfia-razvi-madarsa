import type { Metadata } from "next";

import FeeHero from "@/features/fees/components/FeeHero";

import FeePortal from "@/features/fees/components/FeePortal";

export const metadata: Metadata = {
  title: "Fee Payment History | MAKTAB HANFIA RAZWIA",
};

export default function FeeHistoryPage() {
  return (
    <>

      <FeeHero
        title="Payment History"
        description="View demo fee payment records saved in this browser."
      />

      <section className="bg-background py-5 sm:py-8">

        <div className="site-container">

          <FeePortal mode="history" />

        </div>

      </section>

    </>
  );
}