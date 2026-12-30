
import Link from "next/link";

import {
  Home,
  ChevronRight,
} from "lucide-react";

import {
  admissionGuidelinesData,
} from "@/data/admission-guidelines";

export default function GuidelinesHero() {
  const { hero } = admissionGuidelinesData;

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

      <div className="relative mx-auto max-w-[1100px] px-4 py-5 text-center md:py-7">

        {/* Breadcrumb */}

        <nav
          aria-label="Breadcrumb"
          className="mb-2 flex flex-wrap items-center justify-center gap-1.5 text-xs"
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
            Guidelines
          </span>

        </nav>

        <h1 className="font-serif text-[26px] font-bold leading-tight text-white md:text-[32px]">
          {hero.title}
        </h1>

        <div className="my-2.5 flex items-center justify-center gap-2">

          <span className="h-px w-8 bg-secondary" />

          <span className="size-1.5 rotate-45 border border-secondary" />

          <span className="h-px w-8 bg-secondary" />

        </div>

        <p className="mx-auto max-w-xl text-xs leading-6 text-white/80 sm:text-sm">
          {hero.description}
        </p>

      </div>

    </section>
  );
}
