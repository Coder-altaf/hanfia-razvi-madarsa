import Link from "next/link";

import {
  ChevronRight,
  HandHeart,
} from "lucide-react";

import {
  donationPageData,
} from "@/data/donations";

export default function DonationHero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary-dark">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/banners/islamic-corner-pattern.png')] bg-right-top bg-no-repeat opacity-20"
      />

      <div className="site-container py-5 text-center sm:py-7 lg:py-8">

        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex items-center justify-center gap-2 text-xs"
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
            Donations
          </span>

        </nav>

        <HandHeart
          size={29}
          className="mx-auto mb-2 text-secondary"
        />

        <h1 className="font-serif text-2xl font-bold text-white sm:text-3xl lg:text-4xl">

          {donationPageData.title}

        </h1>

        <div className="mx-auto my-3 h-0.5 w-10 bg-secondary" />

        <p className="mx-auto max-w-xl text-xs leading-5 text-white/80 sm:text-sm">

          {donationPageData.description}

        </p>

      </div>

    </section>
  );
}