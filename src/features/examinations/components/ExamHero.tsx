import Link from "next/link";

import {
  Home,
  ChevronRight,
} from "lucide-react";

interface ExamHeroProps {
  title: string;
  description: string;
  isOverview?: boolean;
}

export default function ExamHero({
  title,
  description,
  isOverview = false,
}: ExamHeroProps) {
  return (
    <section className="
      relative isolate overflow-hidden
      bg-primary-dark
    ">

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
        py-5 text-center sm:py-7 lg:py-9
      ">

        <nav
          aria-label="Breadcrumb"
          className="
            mb-3 flex flex-wrap
            items-center justify-center
            gap-2 text-xs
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
            className="text-white/50"
          />

          {!isOverview && (
            <>
              <Link
                href="/examinations"
                className="text-white/80 hover:text-secondary"
              >
                Examinations
              </Link>

              <ChevronRight
                size={13}
                className="text-white/50"
              />
            </>
          )}

          <span
            aria-current="page"
            className="text-secondary"
          >
            {title}
          </span>

        </nav>

        <h1 className="
          font-serif text-2xl font-bold
          text-white sm:text-3xl
        ">
          {title}
        </h1>

        <div className="
          mx-auto my-3 h-0.5
          w-10 bg-secondary
        " />

        <p className="
          mx-auto max-w-xl
          text-xs leading-6
          text-white/80 sm:text-sm
        ">
          {description}
        </p>

      </div>

    </section>
  );
}