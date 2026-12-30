import type { Metadata } from "next";

import FeeHero from "@/features/fees/components/FeeHero";

import FeePortal from "@/features/fees/components/FeePortal";

export const metadata: Metadata = {
  title: "Pay Fees | MAKTAB HANFIA RAZWIA",
};

export default function PayFeesPage() {
  return (
    <>

      <FeeHero
        title="Online Fee Payment"
        description="Search your demo student account and view pending fee information."
      />

      <section className="bg-background py-5 sm:py-8">

        <div className="site-container">

          <FeePortal mode="pay" />

        </div>

      </section>

    </>
  );
}