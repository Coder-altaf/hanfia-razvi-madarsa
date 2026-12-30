
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import {
  ChevronRight,
  GraduationCap,
  MessageCircle,
} from "lucide-react";

import AdmissionForm from "@/features/admissions/components/AdmissionForm";

import { admissionData } from "@/data/admissions";

// ==========================================
// METADATA
// ==========================================

export const metadata: Metadata = {
  title: "Apply Online | MAKTAB HANFIA RAZWIA",

  description:
    "Complete the online admission application form for Maktab Hanfia Razwia.",
};

// ==========================================
// PAGE PROPS
// ==========================================

interface ApplyPageProps {
  searchParams: Promise<{
    program?: string | string[];
  }>;
}

// ==========================================
// APPLICATION CONTENT
// ==========================================

async function ApplicationContent({
  searchParams,
}: ApplyPageProps) {
  const params = await searchParams;

  const initialProgramId = (
    Array.isArray(params.program)
      ? params.program[0]
      : params.program
  ) || "";

  return (
    <AdmissionForm
      initialProgramId={initialProgramId}
    />
  );
}

// ==========================================
// MAIN PAGE
// ==========================================

export default function ApplyPage({
  searchParams,
}: ApplyPageProps) {

  const isOpen = admissionData.status === "open";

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

        <div className="relative mx-auto max-w-[1100px] px-4 py-4 text-center md:py-5">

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
              Apply Online
            </span>

          </nav>

          {/* Page Heading */}

          <div className="flex items-center justify-center gap-2">

            <GraduationCap
              size={25}
              className="shrink-0 text-secondary"
            />

            <h1 className="
              font-serif text-[24px] font-bold
              leading-tight text-white
              md:text-[28px]
            ">
              Online Admission
            </h1>

          </div>

          <p className="mt-1.5 text-[11px] text-white/80 sm:text-xs">
            MAKTAB HANFIA RAZWIA
          </p>

        </div>

      </section>

      {/* ==================================
          APPLICATION FORM
      ================================== */}

      <section className="bg-background py-4 md:py-5">

        <div className="mx-auto w-full max-w-[840px] px-3 sm:px-5">

          {isOpen ? (

            <Suspense
              fallback={
                <div
                  role="status"
                  className="rounded-lg border border-border bg-surface p-4 text-center text-sm text-primary"
                >
                  Loading admission form...
                </div>
              }
            >

              <ApplicationContent
                searchParams={searchParams}
              />

            </Suspense>

          ) : (

            /* Admission Closed */

            <div className="mx-auto max-w-md rounded-xl border border-border bg-surface p-5 text-center">

              <GraduationCap
                size={30}
                className="mx-auto mb-2 text-primary"
              />

              <h2 className="font-serif text-xl font-bold text-primary">
                Admissions Closed
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Contact the madarsa office for details
                regarding the next admission session.
              </p>

              <Link
                href="/admissions/enquiry"
                className="
                  mt-4 inline-flex min-h-10
                  items-center justify-center gap-2
                  rounded-lg bg-primary
                  px-4 py-2 text-xs font-semibold
                  text-white hover:bg-primary-dark
                "
              >
                <MessageCircle size={16} />

                Admission Enquiry
              </Link>

            </div>

          )}

        </div>

      </section>

    </>
  );
}
