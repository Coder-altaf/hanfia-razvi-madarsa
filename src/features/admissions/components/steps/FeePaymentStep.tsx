import Link from "next/link";

import {
  Wallet,
  ReceiptText,
  CreditCard,
  ShieldCheck,
  Info,
  Phone,
  LockKeyhole,
} from "lucide-react";

import {
  admissionApplicationFees,
} from "@/data/admission-application";

// ==========================================
// CURRENCY FORMATTER
// ==========================================

const formatCurrency = (amount: number) => {

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function FeePaymentStep() {

  return (
    <div className="space-y-4">

      {/* Heading */}

      <div className="flex items-start gap-3">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

          <Wallet size={22} />

        </div>

        <div>

          <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl">

            Admission Fee & Payment

          </h2>

          <p className="mt-1 text-xs leading-5 text-gray-500">

            Review applicable admission fees and payment information.

          </p>

        </div>

      </div>

      {/* Fee Details */}

      <section className="overflow-hidden rounded-xl border border-border bg-surface">

        <div className="flex items-center gap-2 bg-primary px-3 py-3 text-white sm:px-4">

          <ReceiptText size={19} />

          <h3 className="text-sm font-semibold">

            Fee Structure

          </h3>

        </div>

        <div className="divide-y divide-border">

          {admissionApplicationFees.map((fee) => (

            <div
              key={fee.id}
              className="flex items-center justify-between gap-3 p-3 sm:p-4"
            >

              <div className="min-w-0">

                <h4 className="text-sm font-semibold text-primary">

                  {fee.title}

                </h4>

                <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">

                  {fee.frequency}

                </p>

              </div>

              <div className="shrink-0 text-right">

                {fee.amount !== null ? (

                  <span className="text-sm font-bold text-primary">

                    {formatCurrency(fee.amount)}

                  </span>

                ) : (

                  <span className="text-xs font-medium text-gray-500">

                    Contact Office

                  </span>

                )}

              </div>

            </div>

          ))}

          {admissionApplicationFees.length === 0 && (

            <div className="p-5 text-center text-sm text-gray-500">

              Fee details are not available yet.

            </div>

          )}

        </div>

        {/* Total Payable */}

        <div className="flex items-center justify-between gap-3 border-t border-border bg-primary/5 p-3 sm:p-4">

          <span className="text-sm font-bold text-primary">

            Total Payable

          </span>

          <span className="text-sm font-semibold text-primary">

            Not Confirmed

          </span>

        </div>

      </section>

      {/* Important Fee Information */}

      <div className="flex items-start gap-2 rounded-lg border border-secondary/20 bg-[#fcf5e1] p-3">

        <Info
          size={18}
          className="mt-0.5 shrink-0 text-primary"
        />

        <p className="text-xs leading-5 text-gray-600">

          Final fees depend on the selected educational
          program, applicable charges and accommodation
          requirements. Please confirm the payable amount
          with the madarsa office.

        </p>

      </div>

      {/* Payment Information */}

      <section className="rounded-xl border border-border bg-surface p-3 sm:p-4">

        <div className="mb-4 flex items-center gap-2 text-primary">

          <CreditCard size={20} />

          <h3 className="text-sm font-semibold">

            Payment Information

          </h3>

        </div>

        {/* Office Payment */}

        <div className="rounded-xl border border-border p-3">

          <div className="flex items-start gap-3">

            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

              <Wallet size={20} />

            </div>

            <div>

              <h4 className="text-sm font-semibold text-primary">

                Payment Through Madarsa Office

              </h4>

              <p className="mt-1 text-xs leading-5 text-gray-500">

                Contact the admission office for the
                approved fee amount and payment instructions.

              </p>

            </div>

          </div>

          <Link
            href="/contact"
            className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary-dark"
          >

            <Phone size={15} />

            Contact Office

          </Link>

        </div>

        {/* Online Payment */}

        <div className="mt-3 rounded-xl border border-border bg-gray-50 p-3">

          <div className="flex items-start gap-3">

            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gray-200 text-gray-500">

              <CreditCard size={20} />

            </div>

            <div className="min-w-0 flex-1">

              <div className="flex flex-wrap items-center gap-2">

                <h4 className="text-sm font-semibold text-gray-600">

                  Online Payment

                </h4>

                <span className="rounded bg-amber-100 px-2 py-1 text-[10px] font-semibold text-amber-800">

                  Not Available

                </span>

              </div>

              <p className="mt-1 text-xs leading-5 text-gray-500">

                Online fee payment will be available after
                payment gateway integration.

              </p>

            </div>

          </div>

          <button
            type="button"
            disabled
            className="mt-3 flex min-h-10 w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-gray-200 px-3 py-2 text-xs font-semibold text-gray-500"
          >

            <LockKeyhole size={15} />

            Pay Admission Fee

          </button>

        </div>

      </section>

      {/* Payment Safety */}

      <div className="flex items-start gap-2 rounded-lg bg-primary/5 p-3">

        <ShieldCheck
          size={19}
          className="mt-0.5 shrink-0 text-primary"
        />

        <p className="text-xs leading-5 text-gray-600">

          Make payments only through officially approved
          payment methods. No payment is collected through
          this frontend preview.

        </p>

      </div>

    </div>
  );
}