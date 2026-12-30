"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  Search,
  X,
  BookOpen,
} from "lucide-react";

import {
  educationData,
  educationPrograms,
} from "@/data/education";

import ProgramCard from "./ProgramCard";

export default function ProgramsSection() {

  // ========================================
  // STATES
  // ========================================

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All Programs");

  // ========================================
  // ACTIVE PROGRAMS
  // ========================================

  const activePrograms = useMemo(() => {

    return educationPrograms
      .filter((program) => program.isActive)
      .sort(
        (a, b) =>
          a.displayOrder - b.displayOrder
      );

  }, []);

  // ========================================
  // CATEGORY OPTIONS
  // ========================================

  const categories = useMemo(() => {

    return [

      "All Programs",

      ...Array.from(
        new Set(
          activePrograms.map(
            (program) => program.category
          )
        )
      ),

    ];

  }, [activePrograms]);

  // ========================================
  // FILTER PROGRAMS
  // ========================================

  const filteredPrograms = useMemo(() => {

    const query =
      search.trim().toLowerCase();

    return activePrograms.filter((program) => {

      const matchesCategory =
        category === "All Programs" ||
        program.category === category;

      const matchesSearch = [
        program.title,
        program.urduTitle,
        program.description,
        program.category,
        ...program.subjects,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);

      return (
        matchesCategory &&
        matchesSearch
      );

    });

  }, [
    activePrograms,
    category,
    search,
  ]);

  // ========================================
  // RESET FILTERS
  // ========================================

  const resetFilters = () => {

    setSearch("");

    setCategory("All Programs");

  };

  const hasFilters =
    search !== "" ||
    category !== "All Programs";

  return (
    <section className="bg-background py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        <div className="mx-auto max-w-6xl">

          {/* ==================================
              SECTION HEADING
          ================================== */}

          <div className="mb-4 text-center sm:mb-5">

            <p className="
              mb-1.5 text-[10px]
              font-semibold uppercase
              tracking-widest text-secondary
              sm:text-xs
            ">

              {educationData.programs.eyebrow}

            </p>

            <h2 className="
              font-serif text-xl
              font-bold text-primary
              sm:text-2xl
            ">

              {educationData.programs.title}

            </h2>

            <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

            <p className="
              mx-auto mt-2.5 max-w-xl
              text-xs leading-5
              text-gray-600
              sm:text-sm sm:leading-6
            ">

              {educationData.programs.description}

            </p>

          </div>

          {/* ==================================
              SEARCH & FILTER PANEL
          ================================== */}

          <div className="
            mb-4 rounded-xl border
            border-border bg-surface
            p-3 sm:p-4
          ">

            <div className="
              flex flex-col gap-3
              lg:flex-row lg:items-center
              lg:justify-between
            ">

              {/* Categories */}

              <div className="flex min-w-0 flex-wrap gap-1.5 sm:gap-2">

                {categories.map((item) => (

                  <button
                    key={item}
                    type="button"
                    aria-pressed={category === item}
                    onClick={() =>
                      setCategory(item)
                    }
                    className={`
                      min-h-9 max-w-full
                      break-words rounded-md
                      border px-2.5 py-1.5
                      text-xs font-medium
                      transition-colors
                      ${
                        category === item
                          ? "border-primary bg-primary text-white"
                          : "border-border bg-background text-primary hover:border-primary/50"
                      }
                    `}
                  >

                    {item}

                  </button>

                ))}

              </div>

              {/* Search */}

              <div className="relative w-full shrink-0 lg:max-w-[280px]">

                <Search
                  size={17}
                  className="
                    pointer-events-none absolute
                    left-3 top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />

                <input
                  type="search"
                  aria-label="Search educational programs"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search courses, subjects..."
                  className="
                    h-10 w-full min-w-0
                    rounded-lg border border-border
                    bg-background pl-9 pr-9
                    text-sm outline-none
                    transition-colors
                    focus:border-primary
                    focus:ring-2
                    focus:ring-primary/10
                    [&::-webkit-search-cancel-button]:hidden
                  "
                />

                {search && (

                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() =>
                      setSearch("")
                    }
                    className="
                      absolute right-1.5
                      top-1/2 flex size-8
                      -translate-y-1/2
                      items-center justify-center
                      rounded-md text-gray-400
                      hover:text-primary
                    "
                  >

                    <X size={16} />

                  </button>

                )}

              </div>

            </div>

          </div>

          {/* ==================================
              RESULT COUNT
          ================================== */}

          <div className="
            mb-3 flex flex-wrap
            items-center justify-between
            gap-2
          ">

            <p
              aria-live="polite"
              className="
                flex items-center gap-1.5
                text-xs text-gray-600
                sm:text-sm
              "
            >

              <BookOpen
                size={15}
                className="shrink-0 text-primary"
              />

              Showing {filteredPrograms.length} of{" "}
              {activePrograms.length} programs

            </p>

            {hasFilters && (

              <button
                type="button"
                onClick={resetFilters}
                className="
                  flex items-center gap-1
                  text-xs font-medium
                  text-primary hover:text-secondary
                "
              >

                <X size={14} />

                Clear Filters

              </button>

            )}

          </div>

          {/* ==================================
              PROGRAM GRID
          ================================== */}

          {filteredPrograms.length > 0 ? (

            <div className="
              grid grid-cols-1
              items-start gap-3
              min-[480px]:grid-cols-2
              lg:grid-cols-3 lg:gap-4
            ">

              {filteredPrograms.map((program) => (

                <ProgramCard
                  key={program.id}
                  program={program}
                />

              ))}

            </div>

          ) : (

            /* Empty State */

            <div className="
              mx-auto max-w-lg rounded-xl
              border border-dashed
              border-border bg-[#f7f5ec]
              px-4 py-7 text-center
            ">

              <BookOpen
                size={29}
                className="mx-auto mb-3 text-primary"
              />

              <h3 className="
                font-serif text-lg
                font-bold text-primary
              ">

                No Programs Found

              </h3>

              <p className="mt-1.5 text-xs leading-5 text-gray-500 sm:text-sm">

                Try another search or category.

              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="
                  mt-3 rounded-lg bg-primary
                  px-4 py-2.5 text-xs
                  font-semibold text-white
                  hover:bg-primary-dark
                "
              >

                Clear Filters

              </button>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}