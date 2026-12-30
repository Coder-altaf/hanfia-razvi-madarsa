import Link from "next/link";

import {
  Home,
  ChevronRight,
} from "lucide-react";

import {
  facilitiesData,
} from "@/data/facilities";

export default function FacilitiesHero() {
  return (
    <section
      className="
        relative isolate overflow-hidden
        bg-primary-dark
      "
    >

      {/* ==================================
          ISLAMIC BACKGROUND PATTERN
      ================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0
          bg-[url('/images/banners/islamic-corner-pattern.png')]
          bg-right-top bg-no-repeat
          opacity-20
        "
      />

      {/* ==================================
          HERO CONTENT
      ================================== */}

      <div
        className="
          relative mx-auto w-full
          max-w-[1200px]
          px-4 py-5 text-center
          sm:px-6 md:py-7
        "
      >

        {/* Breadcrumb */}

        <nav
          aria-label="Breadcrumb"
          className="
            mb-2 flex items-center
            justify-center gap-1.5
            text-[11px]
          "
        >

          <Link
            href="/"
            className="
              flex items-center gap-1
              text-white/80
              hover:text-secondary
            "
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

            Facilities

          </span>

        </nav>

        {/* Heading */}

        <h1
          className="
            font-serif text-[26px]
            font-bold leading-tight
            text-white
            md:text-[32px]
          "
        >

          {facilitiesData.hero.title}

        </h1>

        {/* Decorative Divider */}

        <div
          className="
            my-2.5 flex items-center
            justify-center gap-2
          "
        >

          <span className="h-px w-8 bg-secondary" />

          <span className="size-1.5 rotate-45 border border-secondary" />

          <span className="h-px w-8 bg-secondary" />

        </div>

        {/* Description */}

        <p
          className="
            mx-auto max-w-lg
            text-xs leading-5
            text-white/80
            sm:text-sm sm:leading-6
          "
        >

          {facilitiesData.hero.description}

        </p>

      </div>

    </section>
  );
}