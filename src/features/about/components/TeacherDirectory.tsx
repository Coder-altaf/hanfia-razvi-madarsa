"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  Search,
  X,
  Users,
  SlidersHorizontal,
} from "lucide-react";

import {
  teachersPageData,
  teachersStaff,
} from "@/data/teachers";

import TeacherCard from "./TeacherCard";

// ==========================================
// STAFF FILTER TYPE
// ==========================================

type StaffFilter =
  | "all"
  | "teaching"
  | "non-teaching";

export default function TeacherDirectory() {

  // ========================================
  // STATES
  // ========================================

  const [search, setSearch] =
    useState("");

  const [department, setDepartment] =
    useState("All");

  const [staffType, setStaffType] =
    useState<StaffFilter>("all");

  // ========================================
  // ACTIVE STAFF
  // ========================================

  const activeStaff = useMemo(() => {

    return teachersStaff
      .filter((member) => member.isActive)
      .sort(
        (a, b) =>
          a.displayOrder - b.displayOrder
      );

  }, []);

  // ========================================
  // DEPARTMENTS
  // ========================================

  const departments = useMemo(() => {

    return [
      "All",
      ...Array.from(
        new Set(
          activeStaff.map(
            (member) => member.department
          )
        )
      ),
    ];

  }, [activeStaff]);

  // ========================================
  // FILTERED STAFF
  // ========================================

  const filteredStaff = useMemo(() => {

    const query =
      search.trim().toLowerCase();

    return activeStaff.filter((member) => {

      const matchesSearch = [
        member.name,
        member.urduName,
        member.designation,
        member.department,
        member.qualification,
        member.specialization,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);

      const matchesDepartment =
        department === "All" ||
        member.department === department;

      const matchesStaffType =
        staffType === "all" ||
        member.staffType === staffType;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesStaffType
      );

    });

  }, [
    activeStaff,
    search,
    department,
    staffType,
  ]);

  // ========================================
  // RESET FILTERS
  // ========================================

  const resetFilters = () => {
    setSearch("");
    setDepartment("All");
    setStaffType("all");
  };

  const hasFilters =
    search !== "" ||
    department !== "All" ||
    staffType !== "all";

  return (
    <section className="bg-background py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        <div className="mx-auto max-w-6xl">

          {/* ==================================
              SECTION HEADING
          ================================== */}

          <div className="mb-4 text-center sm:mb-5">

            <h2 className="
              font-serif text-xl
              font-bold text-primary
              sm:text-2xl
            ">

              {teachersPageData.directory.title}

            </h2>

            <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

            <p className="
              mx-auto mt-2.5 max-w-xl
              text-xs leading-5
              text-gray-600
              sm:text-sm sm:leading-6
            ">

              {teachersPageData.directory.description}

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
              grid gap-2.5
              sm:grid-cols-[minmax(0,1fr)_200px]
              md:gap-3
            ">

              {/* Search */}

              <div className="relative min-w-0">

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
                  aria-label="Search teachers and staff"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder={
                    teachersPageData.directory.searchPlaceholder
                  }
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
                      absolute right-1.5 top-1/2
                      flex size-8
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

              {/* Staff Type */}

              <div className="relative min-w-0">

                <SlidersHorizontal
                  size={16}
                  className="
                    pointer-events-none absolute
                    left-3 top-1/2
                    -translate-y-1/2
                    text-primary
                  "
                />

                <select
                  aria-label="Filter staff type"
                  value={staffType}
                  onChange={(event) =>
                    setStaffType(
                      event.target.value as StaffFilter
                    )
                  }
                  className="
                    h-10 w-full min-w-0
                    rounded-lg border border-border
                    bg-background pl-9 pr-2
                    text-sm text-primary
                    outline-none
                    focus:border-primary
                  "
                >

                  <option value="all">
                    All Staff
                  </option>

                  <option value="teaching">
                    Teaching Staff
                  </option>

                  <option value="non-teaching">
                    Non-Teaching Staff
                  </option>

                </select>

              </div>

            </div>

            {/* Department Filters */}

            <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:gap-2">

              {departments.map((item) => (

                <button
                  key={item}
                  type="button"
                  aria-pressed={department === item}
                  onClick={() =>
                    setDepartment(item)
                  }
                  className={`
                    min-h-8 max-w-full
                    break-words rounded-md
                    border px-2.5 py-1.5
                    text-[11px] font-medium
                    transition-colors sm:text-xs
                    ${
                      department === item
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-background text-primary hover:border-primary/50"
                    }
                  `}
                >

                  {item === "All"
                    ? "All Departments"
                    : item}

                </button>

              ))}

            </div>

          </div>

          {/* ==================================
              FILTER RESULT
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

              <Users
                size={16}
                className="shrink-0 text-primary"
              />

              Showing {filteredStaff.length} of{" "}
              {activeStaff.length} staff entries

            </p>

            {hasFilters && (

              <button
                type="button"
                onClick={resetFilters}
                className="
                  flex items-center gap-1
                  rounded-md px-1 py-1.5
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
              STAFF GRID
          ================================== */}

          {filteredStaff.length > 0 ? (

            <div className="
              grid grid-cols-1 gap-2.5
              min-[380px]:grid-cols-2
              md:grid-cols-3 md:gap-3
              xl:grid-cols-4 xl:gap-4
            ">

              {filteredStaff.map((member) => (

                <TeacherCard
                  key={member.id}
                  member={member}
                />

              ))}

            </div>

          ) : (

            /* Empty State */

            <div className="
              mx-auto max-w-lg
              rounded-xl border border-dashed
              border-border bg-[#f7f5ec]
              px-4 py-7 text-center
            ">

              <div className="
                mx-auto mb-3 flex size-11
                items-center justify-center
                rounded-lg bg-primary/10
                text-primary
              ">

                <Users size={23} />

              </div>

              <h3 className="
                font-serif text-lg
                font-bold text-primary
              ">

                No Staff Found

              </h3>

              <p className="mt-1.5 text-xs leading-5 text-gray-500 sm:text-sm">

                Try a different search or clear your filters.

              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="
                  mt-3 rounded-lg bg-primary
                  px-4 py-2 text-xs
                  font-medium text-white
                  hover:bg-primary-dark
                  sm:text-sm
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