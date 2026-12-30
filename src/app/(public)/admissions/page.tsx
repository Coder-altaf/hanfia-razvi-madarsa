import type { Metadata } from "next";

import Link from "next/link";

import {
  ChevronRight,
  ClipboardList,
} from "lucide-react";

import ApplicationTracking from "@/features/admissions/components/ApplicationTracking";

export const metadata: Metadata = {

  title:
    "Track Application | MAKTAB HANFIA RAZWIA",

  description:
    "Check the admission application tracking preview and document verification status.",

};

export default function TrackApplicationPage() {

  return (
    <>

      {/* Page Hero */}

      <section className="relative overflow-hidden bg-primary-dark">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[url('/images/banners/islamic-corner-pattern.png')] bg-right-top bg-no-repeat opacity-20"
        />

        <div className="site-container relative py-5 text-center sm:py-7">

          {/* Breadcrumb */}

          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex flex-wrap items-center justify-center gap-2 text-xs"
          >

            <Link
              href="/"
              className="text-white/80 hover:text-secondary"
            >

              Home

            </Link>

            <ChevronRight
              size={13}
              className="text-white/50"
            />

            <Link
              href="/admissions"
              className="text-white/80 hover:text-secondary"
            >

              Admissions

            </Link>

            <ChevronRight
              size={13}
              className="text-white/50"
            />

            <span
              aria-current="page"
              className="text-secondary"
            >

              Track Application

            </span>

          </nav>

          <ClipboardList
            size={27}
            className="mx-auto mb-2 text-secondary"
          />

          <h1 className="font-serif text-2xl font-bold text-white sm:text-3xl">

            Track Application

          </h1>

          <p className="mt-2 text-xs text-white/80 sm:text-sm">

            Check your admission application status.

          </p>

        </div>

      </section>

      {/* Application Tracking */}

      <section className="bg-[#f7f5ec] py-5 sm:py-7 lg:py-8">

        <div className="site-container">

          <ApplicationTracking />

        </div>

      </section>

    </>
  );
}