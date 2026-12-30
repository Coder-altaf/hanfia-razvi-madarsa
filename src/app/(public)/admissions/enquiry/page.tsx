
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import {
  ChevronRight,
  MessageCircle,
  Info,
} from "lucide-react";

import EnquiryForm from "@/features/admissions/components/EnquiryForm";

import EnquirySidebar from "@/features/admissions/components/EnquirySidebar";

// ==========================================
// METADATA
// ==========================================

export const metadata: Metadata = {
  title: "Admission Enquiry | MAKTAB HANFIA RAZWIA",

  description:
    "Get information about admission, educational programs, eligibility and fees at Maktab Hanfia Razwia.",
};

// ==========================================
// PAGE PROPS
// ==========================================

interface EnquiryPageProps {
  searchParams: Promise<{
    program?: string | string[];
  }>;
}

// ==========================================
// ENQUIRY FORM CONTENT
// ==========================================

async function EnquiryContent({
  searchParams,
}: EnquiryPageProps) {
  const params = await searchParams;

  const initialProgramId = (
    Array.isArray(params.program)
      ? params.program[0]
      : params.program
  ) || "";

  return (
    <EnquiryForm
      initialProgramId={initialProgramId}
    />
  );
}

// ==========================================
// MAIN PAGE
// ==========================================

export default function EnquiryPage({
  searchParams,
}: EnquiryPageProps) {

  return (
    <>

      {/* ==================================
          COMPACT PAGE HEADER
      ================================== */}

      <section className="relative isolate overflow-hidden bg-primary-dark">

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            bg-[url('/images/banners/islamic-corner-pattern.png')]
            bg-right-top bg-no-repeat opacity-20
          "
        />

        <div className="relative mx-auto w-full max-w-[1100px] px-4 py-4 text-center md:py-5">

          {/* Breadcrumb */}

          <nav
            aria-label="Breadcrumb"
            className="
              mb-2 flex flex-wrap items-center
              justify-center gap-1.5 text-[11px]
            "
          >

            <Link
              href="/"
              className="text-white/80 hover:text-secondary"
            >
              Home
            </Link>

            <ChevronRight
              size={12}
              className="text-white/50"
            />

            <Link
              href="/admissions"
              className="text-white/80 hover:text-secondary"
            >
              Admissions
            </Link>

            <ChevronRight
              size={12}
              className="text-white/50"
            />

            <span
              aria-current="page"
              className="text-secondary"
            >
              Enquiry
            </span>

          </nav>

          {/* Page Heading */}

          <div className="flex items-center justify-center gap-2">

            <MessageCircle
              size={24}
              className="shrink-0 text-secondary"
            />

            <h1 className="
              font-serif text-[24px] font-bold
              leading-tight text-white
              md:text-[28px]
            ">
              Admission Enquiry
            </h1>

          </div>

          <p className="mt-1.5 text-[11px] text-white/80 sm:text-xs">
            MAKTAB HANFIA RAZWIA
          </p>

        </div>

      </section>

      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <section className="bg-background py-4 md:py-6">

        <div className="mx-auto w-full max-w-[1050px] px-3 sm:px-5">

          {/* Preview Information */}

          <div className="
            mb-3 flex items-start gap-2
            rounded-lg border border-secondary/25
            bg-[#fcf5e1] px-3 py-2.5
          ">

            <Info
              size={16}
              className="mt-0.5 shrink-0 text-primary"
            />

            <p className="text-xs leading-5 text-gray-600">
              Frontend preview. Please use sample information only
              until online enquiry submission is enabled.
            </p>

          </div>

          {/* Responsive Form and Sidebar */}

          <div className="
            grid grid-cols-1 items-start gap-3
            lg:grid-cols-[minmax(0,1fr)_280px]
            lg:gap-4
          ">

            {/* Enquiry Form */}

            <div className="min-w-0">

              <Suspense
                fallback={
                  <div
                    role="status"
                    className="rounded-lg border border-border bg-surface p-4 text-center text-sm text-primary"
                  >
                    Loading enquiry form...
                  </div>
                }
              >

                <EnquiryContent
                  searchParams={searchParams}
                />

              </Suspense>

            </div>

            {/* Contact Sidebar */}

            <div className="min-w-0">

              <EnquirySidebar />

            </div>

          </div>

        </div>

      </section>

    </>
  );
}
