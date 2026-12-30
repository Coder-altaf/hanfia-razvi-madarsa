import Link from "next/link";

import {
  Home,
  ChevronRight,
} from "lucide-react";

import { managementData } from "@/data/management";

export default function ManagementHero() {
  return (
    <section className="
      relative isolate overflow-hidden
      bg-primary-dark
    ">

      {/* Background Pattern */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[url('/images/banners/islamic-corner-pattern.png')]
          bg-right-top bg-no-repeat opacity-20
        "
      />

      <div className="
        site-container relative
        py-5 text-center
        sm:py-7 lg:py-8
      ">

        {/* Breadcrumb */}

        <nav
          aria-label="Breadcrumb"
          className="
            mb-3 flex flex-wrap
            items-center justify-center
            gap-1.5 text-xs
          "
        >

          <Link
            href="/"
            className="
              flex items-center gap-1
              text-white/80 hover:text-secondary
            "
          >

            <Home size={13} />

            Home

          </Link>

          <ChevronRight
            size={13}
            className="shrink-0 text-white/50"
          />

          <Link
            href="/about"
            className="text-white/80 hover:text-secondary"
          >

            About Us

          </Link>

          <ChevronRight
            size={13}
            className="shrink-0 text-white/50"
          />

          <span
            aria-current="page"
            className="text-secondary"
          >

            Management Committee

          </span>

        </nav>

        {/* Heading */}

        <h1 className="
          font-serif text-2xl
          font-bold leading-tight
          text-white sm:text-3xl
          lg:text-[32px]
        ">

          {managementData.hero.title}

        </h1>

        {/* Divider */}

        <div className="my-3 flex items-center justify-center gap-2">

          <span className="h-px w-8 bg-secondary" />

          <span className="size-1.5 rotate-45 border border-secondary" />

          <span className="h-px w-8 bg-secondary" />

        </div>

        {/* Description */}

        <p className="
          mx-auto max-w-xl
          text-xs leading-5
          text-white/80
          sm:text-sm sm:leading-6
        ">

          {managementData.hero.description}

        </p>

      </div>

    </section>
  );
}