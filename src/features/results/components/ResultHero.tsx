import Link from "next/link";

import {
  Home,
  ChevronRight,
  GraduationCap,
} from "lucide-react";

export default function ResultHero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary-dark">

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[url('/images/banners/islamic-corner-pattern.png')]
          bg-right-top bg-no-repeat opacity-20
        "
      />

      <div className="site-container relative py-6 text-center sm:py-9">

        {/* Breadcrumb */}

        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex items-center justify-center gap-2 text-xs"
        >

          <Link
            href="/"
            className="flex items-center gap-1.5 text-white/80 hover:text-secondary"
          >

            <Home size={14} />

            Home

          </Link>

          <ChevronRight
            size={14}
            className="text-white/50"
          />

          <span
            aria-current="page"
            className="text-secondary"
          >

            Results

          </span>

        </nav>

        <GraduationCap
          size={34}
          className="mx-auto mb-3 text-secondary"
        />

        <h1 className="font-serif text-2xl font-bold text-white sm:text-3xl">

          Examination Results

        </h1>

        <p className="mt-2 text-xs text-white/80 sm:text-sm">

          MAKTAB HANFIA RAZWIA

        </p>

      </div>

    </section>
  );
}