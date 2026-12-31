"use client";

import { useMemo, useState } from "react";

import { Search, X, Users, SlidersHorizontal } from "lucide-react";

import { teachersPageData, teachersStaff } from "@/data/teachers";

import TeacherCard from "./TeacherCard";

// ==========================================
// STAFF FILTER TYPES
// ==========================================

type StaffFilter = "all" | "teaching" | "non-teaching";

// ==========================================
// TEACHER DIRECTORY
// ==========================================

export default function TeacherDirectory() {
  // ========================================
  // STATES
  // ========================================

  const [search, setSearch] = useState("");

  const [department, setDepartment] = useState("All");

  const [staffType, setStaffType] = useState<StaffFilter>("all");

  // ========================================
  // ACTIVE STAFF
  // ========================================

  const activeStaff = useMemo(() => {
    return teachersStaff
      .filter((member) => member.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }, []);

  // ========================================
  // AVAILABLE DEPARTMENTS
  // ========================================

  const departments = useMemo(() => {
    return [
      "All",

      ...Array.from(
        new Set(activeStaff.map((member) => member.department).filter(Boolean)),
      ),
    ];
  }, [activeStaff]);

  // ========================================
  // FILTERED STAFF
  // ========================================

  const filteredStaff = useMemo(() => {
    const query = search.trim().toLowerCase();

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
        department === "All" || member.department === department;

      const matchesStaffType =
        staffType === "all" || member.staffType === staffType;

      return matchesSearch && matchesDepartment && matchesStaffType;
    });
  }, [activeStaff, search, department, staffType]);

  // ========================================
  // RESET FILTERS
  // ========================================

  const resetFilters = () => {
    setSearch("");
    setDepartment("All");
    setStaffType("all");
  };

  const hasFilters =
    search !== "" || department !== "All" || staffType !== "all";

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <section
      className="
      bg-background py-5
      sm:py-7 lg:py-10
    "
    >
      <div className="site-container">
        <div className="mx-auto max-w-7xl">
          {/* ==================================
              SECTION HEADING
          ================================== */}

          <div className="mb-5 text-center sm:mb-6">
            <h2
              className="
              font-serif text-xl
              font-bold text-primary
              sm:text-2xl lg:text-3xl
            "
            >
              {teachersPageData.directory.title}
            </h2>

            <div
              className="
              mx-auto mt-2 h-0.5
              w-10 rounded-full bg-secondary
            "
            />

            <p
              className="
              mx-auto mt-3 max-w-xl
              text-xs leading-6 text-gray-600
              sm:text-sm
            "
            >
              {teachersPageData.directory.description}
            </p>
          </div>

          {/* ==================================
              SEARCH AND FILTER PANEL
          ================================== */}

          <div
            className="
            mb-4 rounded-xl
            border border-border
            bg-surface p-3 sm:p-4
          "
          >
            <div
              className="
              grid min-w-0 gap-3
              sm:grid-cols-[minmax(0,1fr)_220px]
            "
            >
              {/* ==================================
                  SEARCH
              ================================== */}

              <div className="relative min-w-0">
                <Search
                  size={18}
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
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={teachersPageData.directory.searchPlaceholder}
                  className="
                    h-11 w-full min-w-0
                    rounded-lg border border-border
                    bg-background pl-10 pr-10
                    text-sm outline-none
                    transition-colors
                    focus:border-primary
                    focus:ring-2
                    focus:ring-primary/10
                    [&::-webkit-search-cancel-button]:hidden
                  "
                />

                {/* Clear Search */}

                {search && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                    className="
                      absolute right-1.5 top-1/2
                      flex size-8 -translate-y-1/2
                      items-center justify-center
                      rounded-md text-gray-400
                      hover:text-primary
                    "
                  >
                    <X size={17} />
                  </button>
                )}
              </div>

              {/* ==================================
                  STAFF TYPE FILTER
              ================================== */}

              <div className="relative min-w-0">
                <SlidersHorizontal
                  size={17}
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
                    setStaffType(event.target.value as StaffFilter)
                  }
                  className="
                    h-11 w-full min-w-0
                    rounded-lg border border-border
                    bg-background pl-10 pr-3
                    text-sm text-primary
                    outline-none
                    focus:border-primary
                    focus:ring-2
                    focus:ring-primary/10
                  "
                >
                  <option value="all">All Staff</option>

                  <option value="teaching">Teaching Staff</option>

                  <option value="non-teaching">Non-Teaching Staff</option>
                </select>
              </div>
            </div>

            {/* ==================================
                DEPARTMENT FILTERS
            ================================== */}

            <div
              className="
              mt-3 flex flex-wrap
              items-center gap-2
            "
            >
              {departments.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={department === item}
                  onClick={() => setDepartment(item)}
                  className={`
                    min-h-9 max-w-full
                    break-words rounded-md
                    border px-3 py-1.5
                    text-xs font-medium
                    transition-colors
                    ${
                      department === item
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-background text-primary hover:border-primary/50"
                    }
                  `}
                >
                  {item === "All" ? "All Departments" : item}
                </button>
              ))}
            </div>
          </div>

          {/* ==================================
              SEARCH RESULT COUNT
          ================================== */}

          <div
            className="
            mb-4 flex flex-wrap
            items-center justify-between
            gap-2
          "
          >
            <p
              aria-live="polite"
              className="
                flex items-center gap-2
                text-xs text-gray-600
                sm:text-sm
              "
            >
              <Users size={17} className="shrink-0 text-primary" />
              Showing {filteredStaff.length} of {activeStaff.length} staff
              members
            </p>

            {/* Clear Filters */}

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="
                  flex min-h-9
                  items-center gap-1.5
                  rounded-md px-2 py-1.5
                  text-xs font-medium
                  text-primary
                  hover:bg-primary/5
                  hover:text-secondary
                "
              >
                <X size={15} />
                Clear Filters
              </button>
            )}
          </div>

          {/* ==================================
              RESPONSIVE TEACHERS GRID
          ================================== */}

          {filteredStaff.length > 0 ? (
            <div
              className="
              grid grid-cols-1 gap-3
              sm:grid-cols-2 sm:gap-4
              lg:grid-cols-4 lg:gap-4
            "
            >
              {filteredStaff.map((member) => (
                <TeacherCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            /* ==================================
                EMPTY STATE
            ================================== */

            <div
              className="
              mx-auto max-w-lg
              rounded-xl border border-dashed
              border-border bg-[#f7f5ec]
              px-4 py-10 text-center
            "
            >
              <div
                className="
                mx-auto mb-3
                flex size-12
                items-center justify-center
                rounded-xl bg-primary/10
                text-primary
              "
              >
                <Users size={25} />
              </div>

              <h3
                className="
                font-serif text-xl
                font-bold text-primary
              "
              >
                No Staff Found
              </h3>

              <p
                className="
                mt-2 text-xs leading-6
                text-gray-500 sm:text-sm
              "
              >
                Try a different search or clear your filters.
              </p>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="
                    mt-4 inline-flex min-h-10
                    items-center justify-center
                    gap-2 rounded-lg
                    bg-primary px-4 py-2
                    text-sm font-medium text-white
                    hover:bg-primary-dark
                  "
                >
                  <X size={15} />
                  Clear Filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
