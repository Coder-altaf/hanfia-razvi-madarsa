import Link from "next/link";

import {
  ChevronRight,
  HeartHandshake,
} from "lucide-react";

import {
  sponsorshipPageData,
} from "@/data/sponsorship";

export default function SponsorshipHero() {

  return (
    <section className="relative isolate overflow-hidden bg-primary-dark">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/banners/islamic-corner-pattern.png')] bg-right-top bg-no-repeat opacity-20"
      />

      <div className="site-container py-5 text-center sm:py-7 lg:py-8">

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

          <span
            aria-current="page"
            className="text-secondary"
          >
            Student Sponsorship
          </span>

        </nav>

        <HeartHandshake
          size={30}
          className="mx-auto mb-2 text-secondary"
        />

        <h1 className="font-serif text-2xl font-bold text-white sm:text-3xl lg:text-4xl">

          {sponsorshipPageData.title}

        </h1>

        <div className="mx-auto my-3 h-0.5 w-10 bg-secondary" />

        <p className="mx-auto max-w-xl text-xs leading-5 text-white/80 sm:text-sm">

          {sponsorshipPageData.description}

        </p>

        <a
          href="#sponsorship-form"
          className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-secondary px-4 py-2 text-xs font-semibold text-primary-dark hover:bg-secondary-light sm:text-sm"
        >

          <HeartHandshake size={17} />

          Sponsorship Enquiry

        </a>

      </div>

    </section>
  );
}