import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  GraduationCap,
  BookOpen,
} from "lucide-react";

import { heroData } from "@/data/homepage";

import HeroImageSlider from "./HeroImageSlider";

export default function HeroSection() {
  return (
    <section
      className="
        relative isolate
        overflow-hidden
        bg-primary-dark
      "
    >

      {/* ==================================
          ISLAMIC GEOMETRIC PATTERNS
      ================================== */}

      {/* Top Right Pattern */}

      <Image
        src="/images/banners/islamic-corner-pattern.png"
        alt=""
        aria-hidden="true"
        width={320}
        height={320}
        className="
          pointer-events-none
          absolute -right-6 -top-6
          h-auto w-[180px]
          select-none opacity-30
          sm:w-[240px]
          lg:w-[320px]
        "
      />

      {/* Bottom Left Pattern */}

      <Image
        src="/images/banners/islamic-corner-pattern.png"
        alt=""
        aria-hidden="true"
        width={280}
        height={280}
        className="
          pointer-events-none
          absolute -bottom-10 -left-8
          h-auto w-[160px]
          rotate-180 select-none
          opacity-20
          lg:w-[280px]
        "
      />

      {/* Soft Green Highlight */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-24 -top-24 size-72
          rounded-full
          bg-primary-light/20 blur-3xl
        "
      />

      {/* ==================================
          MAIN CONTAINER
      ================================== */}

      <div className="site-container relative">

        <div
          className="
            grid items-center
            gap-7 py-7
            sm:gap-8 sm:py-9
            lg:grid-cols-[1.04fr_0.96fr]
            lg:gap-10 lg:py-8
            xl:gap-14
          "
        >

          {/* ==================================
              CONTENT SECTION
          ================================== */}

          <div
            className="
              relative z-10 min-w-0
              text-center lg:text-start
            "
          >

            {/* Welcome Text */}

            <div
              className="
                mb-4 flex items-center
                justify-center gap-3
                lg:justify-start
              "
            >

              <span className="h-px w-7 bg-secondary" />

              <p
                className="
                  text-[10px]
                  font-semibold uppercase
                  tracking-[0.15em]
                  text-secondary-light
                  sm:text-xs
                "
              >

                {heroData.eyebrow}

              </p>

            </div>

            {/* Main Heading */}

            <h1
              className="
                font-serif
                text-[clamp(1.9rem,3.5vw,3.15rem)]
                font-bold leading-[1.15]
                text-white
              "
            >

              {heroData.heading}

              <span className="mt-1 block text-secondary">

                {heroData.highlightedHeading}

              </span>

            </h1>

            {/* Golden Decorative Divider */}

            <div
              className="
                mx-auto mt-5
                flex w-fit items-center
                gap-2 lg:mx-0
              "
            >

              <span className="h-px w-10 bg-secondary" />

              <span
                className="
                  size-2 rotate-45
                  border border-secondary
                "
              />

              <span className="h-px w-10 bg-secondary" />

            </div>

            {/* Description */}

            <p
              className="
                mx-auto mt-5 max-w-lg
                text-sm leading-7
                text-gray-200
                lg:mx-0 xl:text-[15px]
              "
            >

              {heroData.description}

            </p>

            {/* Action Buttons */}

            <div
              className="
                mt-6 flex flex-wrap
                items-center justify-center
                gap-3 lg:justify-start
              "
            >

              <Link
                href={heroData.primaryButton.href}
                className="
                  btn-secondary group
                  min-h-[42px]
                  px-4 py-2.5
                  text-xs sm:text-sm
                "
              >

                <GraduationCap size={18} />

                {heroData.primaryButton.label}

                <ArrowRight
                  size={15}
                  className="
                    hidden transition-transform
                    group-hover:translate-x-1
                    sm:block
                  "
                />

              </Link>

              <Link
                href={heroData.secondaryButton.href}
                className="
                  inline-flex min-h-[42px]
                  items-center justify-center
                  gap-2 rounded-lg
                  border border-secondary/60
                  px-4 py-2.5
                  text-xs font-semibold
                  text-white
                  transition-colors
                  hover:bg-secondary
                  hover:text-primary-dark
                  sm:text-sm
                "
              >

                <BookOpen size={17} />

                {heroData.secondaryButton.label}

              </Link>

            </div>

          </div>

          {/* ==================================
              IMAGE SLIDER
          ================================== */}

          <div className="relative z-10 min-w-0">

            <HeroImageSlider />

          </div>

        </div>

      </div>

    </section>
  );
}