import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";

import Link from "next/link";

import {
  ClipboardList,
  Wallet,
  History,
  ReceiptText,
  ArrowRight,
  Info,
} from "lucide-react";

import FeeHero from "@/features/fees/components/FeeHero";

import { feeServices } from "@/data/fees";

export const metadata: Metadata = {
  title: "Fees | MAKTAB HANFIA RAZWIA",
  description:
    "Explore fee structure, fee payments and receipts.",
};

const icons: Record<string, LucideIcon> = {
  ClipboardList,
  Wallet,
  History,
  ReceiptText,
};

export default function FeesPage() {
  return (
    <>

      <FeeHero
        title="Fees & Payments"
        description="Access fee information, payment history and fee receipts."
        isOverview
      />

      <section className="bg-background py-5 sm:py-8">

        <div className="site-container">

          <div className="mx-auto max-w-6xl">

            <h2 className="mb-4 font-serif text-xl font-bold text-primary sm:text-2xl">
              Fee Services
            </h2>

            <div className="
              grid grid-cols-2
              gap-2.5 sm:gap-4
              lg:grid-cols-4
            ">

              {feeServices.map((item) => {

                const Icon =
                  icons[item.icon] ?? Wallet;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="
                      group flex min-w-0
                      flex-col rounded-xl
                      border border-border
                      bg-surface p-3
                      transition-colors
                      hover:border-secondary
                      sm:p-4
                    "
                  >

                    <div className="
                      mb-3 flex size-10
                      items-center justify-center
                      rounded-lg bg-primary/10
                      text-primary
                    ">
                      <Icon size={22} />
                    </div>

                    <h3 className="text-sm font-bold text-primary sm:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-1 flex-1 text-xs leading-5 text-gray-500">
                      {item.description}
                    </p>

                    <span className="
                      mt-3 flex items-center gap-1
                      text-xs font-semibold
                      text-primary
                    ">
                      Open

                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>

                  </Link>
                );
              })}

            </div>

            <div className="
              mt-5 flex items-start gap-2
              rounded-lg border
              border-secondary/30
              bg-[#fcf5e1] p-3
            ">

              <Info
                size={18}
                className="shrink-0 text-primary"
              />

              <p className="text-xs leading-5 text-gray-600">
                Fee services are currently in demo mode.
                Contact the madarsa office for official
                fee amounts and payment instructions.
              </p>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}