"use client";

import { useState } from "react";

import Link from "next/link";

import {
  Megaphone,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import { notices } from "@/data/notices";

export default function NoticeBar() {

  // ========================================
  // ACTIVE NOTICES
  // ========================================

  const activeNotices = notices.filter(
    (notice) => notice.isActive
  );

  const [currentIndex, setCurrentIndex] =
    useState(0);

  // No Active Notices

  if (activeNotices.length === 0) {
    return null;
  }

  // ========================================
  // CURRENT NOTICE
  // ========================================

  const currentNotice =
    activeNotices[
      currentIndex % activeNotices.length
    ];

  const noticeDetailsUrl =
    `/notices/details?id=${encodeURIComponent(currentNotice.id)}`;

  // ========================================
  // NAVIGATION HANDLERS
  // ========================================

  const handlePrevious = () => {

    setCurrentIndex(
      (previous) =>
        (
          previous -
          1 +
          activeNotices.length
        ) % activeNotices.length
    );

  };

  const handleNext = () => {

    setCurrentIndex(
      (previous) =>
        (previous + 1) %
        activeNotices.length
    );

  };

  return (
    <section
      aria-label="Latest notices"
      className="
        border-y border-secondary/30
        bg-secondary-light
      "
    >

      <div
        className="
          site-container flex min-h-[48px]
          items-center gap-2 py-2
          sm:gap-3
        "
      >

        {/* ==================================
            NOTICE LABEL
        ================================== */}

        <Link
          href="/notices"
          className="
            flex shrink-0 items-center
            gap-1.5 rounded-md
            bg-primary px-2.5 py-2
            text-white transition-colors
            hover:bg-primary-dark
            sm:gap-2 sm:px-3
          "
        >

          <Megaphone
            size={17}
            className="shrink-0"
          />

          {/* Mobile Label */}

          <span className="text-xs font-semibold sm:hidden">

            Notice

          </span>

          {/* Desktop Label */}

          <span className="hidden text-xs font-semibold sm:inline">

            Latest Notice

          </span>

        </Link>

        {/* ==================================
            NOTICE CONTENT
        ================================== */}

        <div
          aria-live="polite"
          aria-atomic="true"
          className="min-w-0 flex-1"
        >

          <Link
            href={noticeDetailsUrl}
            title={currentNotice.title}
            className="
              group flex min-w-0
              items-center gap-1.5
              text-xs font-medium
              text-primary-dark
              transition-colors
              hover:text-primary
              sm:text-sm
            "
          >

            {/* Important Notice */}

            {currentNotice.isImportant && (

              <span
                className="
                  hidden shrink-0 rounded
                  bg-red-600 px-2 py-0.5
                  text-[10px] font-semibold
                  text-white sm:inline-flex
                "
              >

                Important

              </span>

            )}

            {/* Notice Title */}

            <span
              className="
                min-w-0 truncate
                group-hover:underline
              "
            >

              {currentNotice.title}

            </span>

            {/* Demo Notice */}

            {currentNotice.isDemo && (

              <span
                className="
                  hidden shrink-0
                  text-xs opacity-70
                  md:inline
                "
              >

                (Sample notice)

              </span>

            )}

            {/* Details Arrow */}

            <ArrowRight
              size={14}
              className="
                hidden shrink-0
                transition-transform
                group-hover:translate-x-1
                lg:block
              "
            />

          </Link>

        </div>

        {/* ==================================
            PREVIOUS / NEXT BUTTONS
        ================================== */}

        {activeNotices.length > 1 && (

          <div className="flex shrink-0 items-center gap-1">

            {/* Previous Button */}

            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous notice"
              className="
                flex size-7 items-center
                justify-center rounded
                border border-primary/20
                text-primary transition-colors
                hover:bg-primary/10
                sm:size-8
              "
            >

              <ChevronLeft size={17} />

            </button>

            {/* Next Button */}

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next notice"
              className="
                flex size-7 items-center
                justify-center rounded
                border border-primary/20
                text-primary transition-colors
                hover:bg-primary/10
                sm:size-8
              "
            >

              <ChevronRight size={17} />

            </button>

          </div>

        )}

        {/* ==================================
            VIEW ALL NOTICES
        ================================== */}

        <Link
          href="/notices"
          aria-label="View all notices"
          className="
            flex shrink-0 items-center
            gap-1 rounded-md
            px-1 py-1.5
            text-xs font-semibold
            text-primary transition-colors
            hover:bg-primary/10
            sm:px-2
          "
        >

          <span className="hidden md:inline">

            View All

          </span>

          <ArrowUpRight size={16} />

        </Link>

      </div>

    </section>
  );
}