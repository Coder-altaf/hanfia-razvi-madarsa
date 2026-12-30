import { Suspense } from "react";
import type { Metadata } from "next";

import Link from "next/link";

import {
  HandHeart,
  HeartHandshake,
  Heart,
  GraduationCap,
  Utensils,
  School,
  Landmark,
  Smartphone,
  Info,
  ArrowUpRight,
  Phone,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import appConfig from "@/config/app.config";

import {
  donationPurposes,
  donationBankDetails,
  donationUpiDetails,
  isBankConfigured,
  type DonationCategory,
} from "@/data/donations";

import DonationHero from "@/features/donations/components/DonationHero";

import DonationForm from "@/features/donations/components/DonationForm";

// ==========================================
// METADATA
// ==========================================

export const metadata: Metadata = {

  title: "Donations | MAKTAB HANFIA RAZWIA",

  description:
    "Support Islamic education, student welfare and the development of Maktab Hanfia Razwia.",

};

// ==========================================
// PURPOSE ICONS
// ==========================================

const purposeIcons: Record<
  DonationCategory,
  LucideIcon
> = {

  zakat: HandHeart,

  sadaqah: HeartHandshake,

  lillah: Heart,

  "student-support": GraduationCap,

  "food-support": Utensils,

  development: School,

};

// ==========================================
// PAGE PROPS
// ==========================================

interface DonationsPageProps {
  searchParams: Promise<{
    purpose?: string | string[];
  }>;
}

// ==========================================
// MAIN PAGE
// ==========================================

async function DonationsContent({
  searchParams,
}: DonationsPageProps) {

  const params = await searchParams;

  const requestedPurpose =
    Array.isArray(params.purpose)

      ? params.purpose[0]

      : params.purpose || "";

  const initialPurpose =
    donationPurposes.some(
      (item) => item.id === requestedPurpose
    )
      ? requestedPurpose
      : "";

  const bankItems = [

    {
      label: "Account Holder",
      value: donationBankDetails.accountHolder,
    },

    {
      label: "Bank Name",
      value: donationBankDetails.bankName,
    },

    {
      label: "Account Number",
      value: donationBankDetails.accountNumber,
    },

    {
      label: "IFSC Code",
      value: donationBankDetails.ifsc,
    },

    {
      label: "Branch",
      value: donationBankDetails.branch,
    },

  ];

  return (
    <>

      {/* Donation Hero */}


      {/* Main Section */}

      <section className="bg-background py-5 sm:py-7 lg:py-8">

        <div className="site-container">

          <div className="mx-auto max-w-[1100px]">

            {/* Purpose Heading */}

            <div className="mb-4 text-center">

              <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl">

                Choose Your Donation Purpose

              </h2>

              <div className="mx-auto mt-2 h-0.5 w-10 bg-secondary" />

              <p className="mt-2 text-xs text-gray-500 sm:text-sm">

                Select the cause you wish to support.

              </p>

            </div>

            {/* Donation Purpose Grid */}

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">

              {donationPurposes.map((purpose) => {

                const Icon =
                  purposeIcons[purpose.id] ?? HandHeart;

                const isSelected =
                  initialPurpose === purpose.id;

                return (

                  <Link
                    key={purpose.id}
                    href={`/donations?purpose=${encodeURIComponent(purpose.id)}#donation-form`}
                    aria-current={
                      isSelected ? "true" : undefined
                    }
                    className={`
                      group relative min-w-0
                      rounded-xl border p-3
                      transition-colors
                      ${
                        isSelected

                          ? "border-primary bg-primary/5"

                          : "border-border bg-surface hover:border-secondary"
                      }
                    `}
                  >

                    <ArrowUpRight
                      size={13}
                      className="absolute right-2 top-2 text-gray-400 group-hover:text-primary"
                    />

                    <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">

                      <Icon size={20} />

                    </div>

                    <h3 className="text-xs font-semibold text-primary sm:text-sm">

                      {purpose.title}

                    </h3>

                    <p className="mt-1 text-[11px] leading-5 text-gray-600">

                      {purpose.description}

                    </p>

                  </Link>

                );

              })}

            </div>

            {/* Form & Payment Information */}

            <div className="mt-5 grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">

              {/* Donation Form */}

              <DonationForm
                key={initialPurpose}
                initialPurpose={initialPurpose}
                whatsapp={appConfig.contact.whatsapp || ""}
              />

              {/* Payment Information */}

              <aside className="min-w-0 space-y-3 sm:space-y-4">

                {/* Bank Transfer */}

                <section className="rounded-xl border border-border bg-surface p-3 sm:p-4">

                  <div className="mb-3 flex items-center gap-2 text-primary">

                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">

                      <Landmark size={20} />

                    </div>

                    <h2 className="font-serif text-lg font-bold">

                      Bank Transfer

                    </h2>

                  </div>

                  {isBankConfigured ? (

                    <dl className="divide-y divide-border">

                      {bankItems.map((item) => (

                        <div
                          key={item.label}
                          className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-start gap-2 py-2.5"
                        >

                          <dt className="text-xs text-gray-500">

                            {item.label}

                          </dt>

                          <dd className="break-words text-right text-xs font-semibold text-primary sm:text-sm">

                            {item.value || "â€”"}

                          </dd>

                        </div>

                      ))}

                    </dl>

                  ) : (

                    <p className="rounded-lg bg-primary/5 p-3 text-xs leading-5 text-gray-600">

                      Official bank account details will
                      be available once configured.
                      Contact the madarsa office for
                      verified donation information.

                    </p>

                  )}

                </section>

                {/* UPI Details */}

                <section className="rounded-xl border border-border bg-surface p-3 sm:p-4">

                  <div className="mb-3 flex items-center gap-2 text-primary">

                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">

                      <Smartphone size={20} />

                    </div>

                    <h2 className="font-serif text-lg font-bold">

                      UPI Information

                    </h2>

                  </div>

                  {donationUpiDetails.upiId ? (

                    <div className="rounded-lg border border-primary/10 bg-primary/5 p-3">

                      <p className="text-xs text-gray-500">

                        Configured UPI ID

                      </p>

                      <p className="mt-1 break-all text-sm font-semibold text-primary">

                        {donationUpiDetails.upiId}

                      </p>

                      <p className="mt-2 text-[11px] leading-5 text-gray-500">

                        Confirm the recipient name and UPI ID
                        with the madarsa office before paying.

                      </p>

                    </div>

                  ) : (

                    <p className="text-xs leading-5 text-gray-500">

                      UPI details are not available yet.

                    </p>

                  )}

                </section>

                {/* Important Information */}

                <div className="flex items-start gap-2.5 rounded-xl border border-secondary/25 bg-[#fcf5e1] p-3 sm:p-4">

                  <Info
                    size={19}
                    className="mt-0.5 shrink-0 text-primary"
                  />

                  <div className="min-w-0">

                    <h3 className="text-sm font-semibold text-primary">

                      Important Information

                    </h3>

                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-gray-600">

                      <li>

                        Verify payment details before transferring money.

                      </li>

                      <li>

                        Confirm Zakat eligibility with the madarsa.

                      </li>

                      <li>

                        Contact the office for official donation receipts.

                      </li>

                      <li>

                        Online payment gateway is not enabled yet.

                      </li>

                    </ul>

                  </div>

                </div>

                {/* Contact Support */}

                <section className="rounded-xl bg-primary-dark p-4">

                  <h3 className="font-serif text-lg font-bold text-white">

                    Need Donation Assistance?

                  </h3>

                  <p className="mt-2 text-xs leading-5 text-white/75">

                    Contact the madarsa office for
                    donation and student welfare information.

                  </p>

                  <Link
                    href="/contact"
                    className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-secondary px-3 py-2 text-xs font-semibold text-primary-dark hover:bg-secondary-light"
                  >

                    <Phone size={16} />

                    Contact Office

                  </Link>

                </section>

              </aside>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}


// ==========================================
// DONATIONS LOADING FALLBACK
// ==========================================

function DonationsFallback() {
  return (
    <section
      aria-busy="true"
      className="bg-background py-5 sm:py-7"
    >

      <div className="site-container">

        <div className="mx-auto max-w-[1100px] animate-pulse space-y-4">

          <div className="mx-auto h-7 w-48 rounded bg-gray-200" />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

            {Array.from({ length: 6 }).map((_, index) => (

              <div
                key={index}
                className="h-28 rounded-xl bg-gray-200"
              />

            ))}

          </div>

          <div className="grid gap-4 lg:grid-cols-2">

            <div className="h-80 rounded-xl bg-gray-200" />

            <div className="h-56 rounded-xl bg-gray-200" />

          </div>

        </div>

      </div>

    </section>
  );
}

// ==========================================
// MAIN DONATIONS PAGE
// ==========================================

export default function DonationsPage({
  searchParams,
}: DonationsPageProps) {

  return (
    <>

      <DonationHero />

      <Suspense fallback={<DonationsFallback />}>

        <DonationsContent searchParams={searchParams} />

      </Suspense>

    </>
  );
}
