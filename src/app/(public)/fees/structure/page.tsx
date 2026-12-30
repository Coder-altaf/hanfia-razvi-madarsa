import type { Metadata } from "next";

import Link from "next/link";

import {
  Wallet,
  Info,
  ArrowRight,
} from "lucide-react";

import FeeHero from "@/features/fees/components/FeeHero";

import {
  feeStructure,
  formatFee,
} from "@/data/fees";

export const metadata: Metadata = {
  title: "Fee Structure | MAKTAB HANFIA RAZWIA",
};

export default function FeeStructurePage() {
  return (
    <>

      <FeeHero
        title="Fee Structure"
        description="Explore registration, tuition and other fee categories."
      />

      <section className="bg-background py-5 sm:py-8">

        <div className="site-container">

          <div className="
            mx-auto max-w-4xl
            rounded-xl border border-border
            bg-surface p-3 sm:p-5
          ">

            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

              <div className="flex items-center gap-2 text-primary">

                <Wallet size={21} />

                <h2 className="font-serif text-lg font-bold sm:text-xl">
                  Fee Details
                </h2>

              </div>

              <span className="rounded bg-amber-50 px-2 py-1 text-xs text-amber-700">
                Sample Fees
              </span>

            </div>

            <div className="overflow-hidden rounded-lg border border-border">

              <table className="w-full table-fixed text-left text-xs sm:text-sm">

                <thead className="bg-primary text-white">

                  <tr>

                    <th scope="col" className="w-[42%] px-2 py-3 sm:px-4">
                      Fee Type
                    </th>

                    <th scope="col" className="px-2 py-3 sm:px-4">
                      Frequency
                    </th>

                    <th scope="col" className="px-2 py-3 text-right sm:px-4">
                      Amount
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-border">

                  {feeStructure.map((item) => (

                    <tr key={item.id} className="hover:bg-primary/5">

                      <td className="break-words px-2 py-3 font-medium text-primary sm:px-4">

                        {item.title}

                      </td>

                      <td className="break-words px-2 py-3 text-gray-600 sm:px-4">

                        {item.frequency}

                      </td>

                      <td className="px-2 py-3 text-right font-semibold text-primary sm:px-4">

                        {formatFee(item.amount)}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            <div className="mt-4 flex items-start gap-2 rounded-lg bg-[#fcf5e1] p-3">

              <Info size={17} className="shrink-0 text-primary" />

              <p className="text-xs leading-5 text-gray-600">
                These amounts are illustrative only.
                Actual fees depend on the selected course
                and applicable institutional requirements.
              </p>

            </div>

            <Link
              href="/fees/pay"
              className="
                mt-4 inline-flex min-h-10
                items-center justify-center
                gap-2 rounded-lg bg-primary
                px-4 py-2 text-sm
                font-semibold text-white
                hover:bg-primary-dark
              "
            >
              Pay Fees

              <ArrowRight size={16} />
            </Link>

          </div>

        </div>

      </section>

    </>
  );
}