import Link from "next/link";

import {
  Home,
  ChevronRight,
} from "lucide-react";

interface GalleryHeroProps {
  title: string;
  description: string;
}

export default function GalleryHero({
  title,
  description,
}: GalleryHeroProps) {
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
        relative mx-auto w-full
        max-w-[1200px] px-4
        py-5 text-center
        sm:px-6 md:py-7
      ">

        {/* Breadcrumb */}

        <nav
          aria-label="Breadcrumb"
          className="
            mb-2 flex flex-wrap
            items-center justify-center
            gap-1.5 text-[11px]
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
            size={12}
            className="text-white/50"
          />

          <span className="text-white/80">
            Gallery
          </span>

          <ChevronRight
            size={12}
            className="text-white/50"
          />

          <span
            aria-current="page"
            className="text-secondary"
          >
            {title}
          </span>

        </nav>

        {/* Heading */}

        <h1 className="
          font-serif text-[26px]
          font-bold leading-tight text-white
          md:text-[32px]
        ">
          {title}
        </h1>

        <div className="
          mx-auto my-2.5 h-[2px]
          w-10 rounded-full bg-secondary
        " />

        <p className="
          mx-auto max-w-lg
          text-xs leading-5 text-white/80
          sm:text-sm sm:leading-6
        ">
          {description}
        </p>

      </div>

    </section>
  );
}