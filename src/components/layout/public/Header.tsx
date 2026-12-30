import { Suspense } from "react";

import Link from "next/link";
import { GraduationCap } from "lucide-react";

import BrandLogo from "@/components/shared/BrandLogo";

import TopBar from "./TopBar";
import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="
      sticky top-0 z-50 w-full
      border-b border-border
      bg-surface shadow-sm
    ">

      {/* Top Bar */}

      <TopBar />

      {/* Main Header */}

      <div className="
        mx-auto flex w-full
        max-w-[1600px]
        min-h-[62px]
        items-center justify-between
        gap-2 px-3 py-2
        sm:min-h-[66px] sm:px-4
        xl:gap-3 xl:px-5
        2xl:px-6
      ">

        {/* Logo */}

        <div className="min-w-0 flex-1 xl:flex-none">
          <BrandLogo />
        </div>

        {/* Desktop Navigation */}

        <Suspense fallback={null}>
          <Navbar />
        </Suspense>

        {/* Header Actions */}

        <div className="flex shrink-0 items-center gap-2">

          {/* Admission Button */}

          <Link
            href="/admissions/apply"
            className="
              hidden min-h-10
              shrink-0 items-center
              justify-center gap-1.5
              whitespace-nowrap
              rounded-lg bg-secondary
              px-3 py-2 text-xs
              font-semibold text-primary-dark
              transition-colors
              hover:bg-secondary-light
              sm:inline-flex
              xl:hidden
              2xl:inline-flex
            "
          >
            <GraduationCap size={17} />

            Apply for Admission

          </Link>

          {/* Mobile Navigation */}

          <Suspense fallback={null}>
            <MobileMenu />
          </Suspense>

        </div>

      </div>

    </header>
  );
}