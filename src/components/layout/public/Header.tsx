import { Suspense } from "react";
import Link from "next/link";

import { GraduationCap } from "lucide-react";

import BrandLogo from "@/components/shared/BrandLogo";

import TopBar from "./TopBar";
import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";

// ==========================================
// PUBLIC HEADER
// ==========================================

export default function Header() {
  return (
    <header
      className="
        sticky top-0 z-50
        w-full border-b border-border
        bg-surface shadow-sm
      "
    >
      {/* ==================================
          TOP BAR
      ================================== */}

      <TopBar />

      {/* ==================================
          MAIN HEADER
      ================================== */}

      <div
        className="
          mx-auto flex w-full
          max-w-[1800px]
          min-h-16 items-center
          justify-between
          gap-2 px-3 py-2
          sm:gap-3 sm:px-4
          lg:min-h-[70px]
          2xl:gap-2 2xl:px-4
          min-[1800px]:gap-4
          min-[1800px]:px-6
        "
      >
        {/* ==================================
            BRAND LOGO
        ================================== */}

        <div className="min-w-0 shrink-0">
          <BrandLogo />
        </div>

        {/* ==================================
            DESKTOP NAVIGATION
        ================================== */}

        <Suspense fallback={null}>
          <Navbar />
        </Suspense>

        {/* ==================================
            HEADER ACTIONS
        ================================== */}

        <div
          className="
            flex shrink-0
            items-center gap-2
          "
        >
          {/* Admission Button */}

          <Link
            href="/admissions/apply"
            aria-label="Apply for Admission"
            className="
              hidden min-h-10 shrink-0
              items-center justify-center
              gap-1.5 whitespace-nowrap
              rounded-lg bg-secondary
              px-2.5 py-2
              text-xs font-semibold
              text-primary-dark
              transition-colors
              hover:bg-secondary-light
              2xl:inline-flex
              min-[1800px]:px-4
            "
          >
            <GraduationCap size={17} className="shrink-0" />

            {/* Medium Desktop */}

            <span className="min-[1800px]:hidden">Apply Now</span>

            {/* Large Desktop */}

            <span
              className="
              hidden min-[1800px]:inline
            "
            >
              Apply for Admission
            </span>
          </Link>

          {/* ==================================
              MOBILE MENU
          ================================== */}

          <Suspense fallback={null}>
            <MobileMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
