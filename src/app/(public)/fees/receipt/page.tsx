import type { Metadata } from "next";

import FeeHero from "@/features/fees/components/FeeHero";

import FeePortal from "@/features/fees/components/FeePortal";

export const metadata: Metadata = {
  title: "Fee Receipt | MAKTAB HANFIA RAZWIA",
};

export default function FeeReceiptPage() {
  return (
    <>

      <FeeHero
        title="Fee Receipt"
        description="View, print and save your demo fee receipt."
      />

      <section className="bg-background py-5 sm:py-8">

        <div className="site-container">

          <FeePortal mode="receipt" />

        </div>

      </section>

    </>
  );
}