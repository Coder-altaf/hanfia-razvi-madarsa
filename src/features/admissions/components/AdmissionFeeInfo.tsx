
import {
  Wallet,
  Info,
} from "lucide-react";

import {
  admissionGuidelinesData,
} from "@/data/admission-guidelines";

export default function AdmissionFeeInfo() {
  return (
    <section className="bg-background py-5 md:py-7">

      <div className="mx-auto w-full max-w-[900px] px-3 sm:px-6">

        <div className="rounded-xl border border-border bg-surface p-3 sm:p-4">

          {/* Heading */}

          <div className="mb-4 flex items-center gap-2.5">

            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Wallet size={21} />
            </div>

            <h2 className="font-serif text-lg font-bold text-primary md:text-xl">
              Admission Fee Information
            </h2>

          </div>

          {/* Responsive Table */}

          <div className="overflow-hidden rounded-lg border border-border">

            <table className="w-full table-fixed text-left text-xs sm:text-sm">

              <colgroup>
                <col className="w-[38%]" />
                <col className="w-[28%]" />
                <col className="w-[34%]" />
              </colgroup>

              <thead className="bg-primary text-white">

                <tr>

                  <th
                    scope="col"
                    className="px-2 py-2.5 font-medium sm:px-3"
                  >
                    Fee Type
                  </th>

                  <th
                    scope="col"
                    className="px-2 py-2.5 font-medium sm:px-3"
                  >
                    Frequency
                  </th>

                  <th
                    scope="col"
                    className="px-2 py-2.5 text-right font-medium sm:px-3"
                  >
                    Amount
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-border">

                {admissionGuidelinesData.fees.map((fee) => (

                  <tr
                    key={fee.id}
                    className="hover:bg-[#f7f5ec]"
                  >

                    <td className="break-words px-2 py-2.5 font-medium text-primary sm:px-3">
                      {fee.title}
                    </td>

                    <td className="break-words px-2 py-2.5 text-gray-600 sm:px-3">
                      {fee.frequency}
                    </td>

                    <td className="break-words px-2 py-2.5 text-right font-semibold text-primary sm:px-3">

                      {fee.amount !== null
                        ? new Intl.NumberFormat("en-IN", {
                            style: "currency",
                            currency: "INR",
                            maximumFractionDigits: 0,
                          }).format(fee.amount)
                        : "Contact Office"}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* Fee Information */}

          <div className="mt-3 flex items-start gap-2 rounded-lg bg-[#fcf5e1] p-3">

            <Info
              size={17}
              className="shrink-0 text-primary"
            />

            <p className="text-xs leading-5 text-gray-600 sm:text-sm">
              Listed fee categories are for guidance.
              Confirm actual applicable fees and payment
              instructions with the madarsa office.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
