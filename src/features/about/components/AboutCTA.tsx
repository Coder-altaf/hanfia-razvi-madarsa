import Link from "next/link";

import {
  GraduationCap,
  ArrowRight,
  Phone,
} from "lucide-react";

import { aboutPageData } from "@/data/about";

export default function AboutCTA() {

  const { cta } = aboutPageData;

  return (
    <section className="bg-background pb-5 sm:pb-7 lg:pb-8">

      <div className="site-container">

        <div className="
          relative isolate mx-auto
          max-w-6xl overflow-hidden
          rounded-xl bg-primary-dark
          p-4 sm:p-5 lg:p-6
        ">

          {/* Background Pattern */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0
              bg-[url('/images/banners/islamic-corner-pattern.png')]
              bg-right-top bg-no-repeat opacity-15
            "
          />

          <div className="
            relative flex flex-col
            items-center justify-between
            gap-4 text-center
            lg:flex-row lg:text-start
          ">

            {/* Content */}

            <div className="min-w-0">

              <h2 className="
                font-serif text-xl
                font-bold text-white
                sm:text-2xl
              ">

                {cta.title}

              </h2>

              <p className="
                mx-auto mt-2 max-w-lg
                text-xs leading-6
                text-white/80
                sm:text-sm lg:mx-0
              ">

                {cta.description}

              </p>

            </div>

            {/* Buttons */}

            <div className="
              grid w-full grid-cols-1
              gap-2
              min-[480px]:w-auto
              min-[480px]:grid-cols-2
              lg:shrink-0
            ">

              <Link
                href={cta.primaryButton.href}
                className="
                  inline-flex min-h-11
                  items-center justify-center
                  gap-1.5 rounded-lg
                  bg-secondary px-4 py-2
                  text-xs font-semibold
                  text-primary-dark
                  transition-colors
                  hover:bg-secondary-light
                  sm:text-sm
                "
              >

                <GraduationCap
                  size={17}
                  className="shrink-0"
                />

                {cta.primaryButton.label}

                <ArrowRight
                  size={14}
                  className="shrink-0"
                />

              </Link>

              <Link
                href={cta.secondaryButton.href}
                className="
                  inline-flex min-h-11
                  items-center justify-center
                  gap-1.5 rounded-lg
                  border border-white/40
                  px-4 py-2
                  text-xs font-semibold
                  text-white
                  transition-colors
                  hover:bg-white/10
                  sm:text-sm
                "
              >

                <Phone
                  size={16}
                  className="shrink-0"
                />

                {cta.secondaryButton.label}

              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}