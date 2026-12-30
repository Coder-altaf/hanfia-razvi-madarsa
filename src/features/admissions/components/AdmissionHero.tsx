
import Link from "next/link";

import {
  Home,
  ChevronRight,
  GraduationCap,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

import { admissionData } from "@/data/admissions";

export default function AdmissionHero() {
  const isOpen = admissionData.status === "open";

  return (
    <section className="relative isolate overflow-hidden bg-primary-dark">

      {/* Background Pattern */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[url('/images/banners/islamic-corner-pattern.png')]
          bg-right-top bg-no-repeat opacity-20
        "
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-4 py-5 text-center sm:px-6 md:py-7">

        {/* Breadcrumb */}

        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex items-center justify-center gap-1.5 text-xs"
        >

          <Link
            href="/"
            className="flex items-center gap-1 text-white/80 hover:text-secondary"
          >
            <Home size={13} />
            Home
          </Link>

          <ChevronRight
            size={12}
            className="text-white/50"
          />

          <span
            aria-current="page"
            className="text-secondary"
          >
            Admissions
          </span>

        </nav>

        {/* Admission Status and Session */}

        <div className="flex flex-wrap items-center justify-center gap-2">

          <span
            className={`
              inline-flex items-center gap-1.5
              rounded-full border px-2.5 py-1
              text-[11px] font-semibold
              ${
                isOpen
                  ? "border-green-400/30 bg-green-400/10 text-green-200"
                  : "border-white/20 bg-white/10 text-white/80"
              }
            `}
          >

            <span
              className={`size-1.5 rounded-full ${
                isOpen
                  ? "bg-green-400"
                  : "bg-gray-400"
              }`}
            />

            {isOpen
              ? "Admissions Open"
              : "Admissions Closed"}

          </span>

          {admissionData.academicSession && (

            <span className="text-xs text-secondary">

              Academic Session:{" "}
              {admissionData.academicSession}

            </span>

          )}

        </div>

        {/* Heading */}

        <h1 className="
          mx-auto mt-3 max-w-3xl
          font-serif text-[26px] font-bold
          leading-tight text-white
          md:text-[32px]
        ">
          {admissionData.hero.title}
        </h1>

        <div className="mx-auto my-2.5 h-0.5 w-10 rounded-full bg-secondary" />

        {/* Description */}

        <p className="mx-auto max-w-xl text-xs leading-6 text-white/80 sm:text-sm">

          {isOpen
            ? admissionData.hero.description
            : "Contact the madarsa office for information about the next admission session."}

        </p>

        {/* Buttons */}

        <div className="mt-4 flex flex-wrap justify-center gap-2">

          {isOpen && (

            <Link
              href="/admissions/apply"
              className="
                inline-flex min-h-10 items-center
                justify-center gap-1.5
                rounded-lg bg-secondary
                px-3.5 py-2 text-xs
                font-semibold text-primary-dark
                hover:bg-secondary-light sm:text-sm
              "
            >
              <GraduationCap size={17} />

              Apply for Admission

              <ArrowRight
                size={14}
                className="hidden sm:block"
              />
            </Link>

          )}

          <Link
            href="/admissions/enquiry"
            className="
              inline-flex min-h-10 items-center
              justify-center gap-1.5
              rounded-lg border border-white/40
              px-3.5 py-2 text-xs font-semibold
              text-white hover:bg-white/10
              sm:text-sm
            "
          >
            <MessageCircle size={16} />

            Admission Enquiry
          </Link>

        </div>

      </div>

    </section>
  );
}
