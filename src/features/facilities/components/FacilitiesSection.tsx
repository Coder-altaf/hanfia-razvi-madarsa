"use client";

import {
  useMemo,
  useState,
} from "react";

import { Building2 } from "lucide-react";

import {
  facilities,
  facilitiesData,
} from "@/data/facilities";

import FacilityCard from "./FacilityCard";

export default function FacilitiesSection() {
  const [category, setCategory] =
    useState("All Facilities");

  // ========================================
  // ACTIVE FACILITIES
  // ========================================

  const activeFacilities = useMemo(() => {
    return facilities
      .filter((facility) => facility.isActive)
      .sort(
        (a, b) =>
          a.displayOrder - b.displayOrder
      );
  }, []);

  // ========================================
  // GENERATE CATEGORIES
  // ========================================

  const categories = useMemo(() => {
    return [
      "All Facilities",

      ...Array.from(
        new Set(
          activeFacilities.map(
            (facility) => facility.category
          )
        )
      ),
    ];
  }, [activeFacilities]);

  // ========================================
  // FILTER FACILITIES
  // ========================================

  const filteredFacilities = useMemo(() => {
    return activeFacilities.filter(
      (facility) =>
        category === "All Facilities" ||
        facility.category === category
    );
  }, [activeFacilities, category]);

  return (
    <section className="bg-background py-5 md:py-7">

      <div
        className="
          mx-auto w-full max-w-[1200px]
          px-3 sm:px-6
        "
      >

        {/* ==================================
            COMPACT SECTION HEADING
        ================================== */}

        <div className="mb-4 text-center">

          <p
            className="
              mb-1.5 text-[10px] font-semibold
              uppercase tracking-[0.12em]
              text-secondary
              sm:text-xs
            "
          >

            {facilitiesData.section.eyebrow}

          </p>

          <h2
            className="
              font-serif text-[22px]
              font-bold leading-tight
              text-primary
              md:text-[26px]
            "
          >

            {facilitiesData.section.title}

          </h2>

          <div
            className="
              mx-auto mt-2 h-[2px]
              w-10 rounded-full bg-secondary
            "
          />

          <p
            className="
              mx-auto mt-2 max-w-xl
              text-xs leading-5
              text-gray-600
              sm:text-sm sm:leading-6
            "
          >

            {facilitiesData.section.description}

          </p>

        </div>

        {/* ==================================
            CATEGORY FILTERS
        ================================== */}

        {categories.length > 1 && (

          <div
            className="
              mb-4 flex flex-wrap
              items-center justify-center
              gap-1.5 sm:gap-2
            "
          >

            {categories.map((item) => (

              <button
                type="button"
                key={item}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`
                  min-h-9 rounded-md border
                  px-3 py-1.5 text-xs
                  font-medium transition-colors

                  ${
                    category === item

                      ? "border-primary bg-primary text-white"

                      : "border-border bg-surface text-primary hover:border-primary"
                  }
                `}
              >

                {item}

              </button>

            ))}

          </div>

        )}

        {/* ==================================
            FACILITY COUNT
        ================================== */}

        <div className="mb-3 flex items-center justify-between">

          <p
            aria-live="polite"
            className="text-xs text-gray-500"
          >

            Showing {filteredFacilities.length} of{" "}
            {activeFacilities.length} facilities

          </p>

        </div>

        {/* ==================================
            RESPONSIVE FACILITIES GRID
        ================================== */}

        {filteredFacilities.length > 0 ? (

          <div
            className="
              grid grid-cols-1 gap-3
              min-[360px]:grid-cols-2
              md:grid-cols-3
              lg:grid-cols-4
            "
          >

            {filteredFacilities.map((facility) => (

              <div
                key={facility.id}
                className="min-w-0"
              >

                <FacilityCard
                  facility={facility}
                />

              </div>

            ))}

          </div>

        ) : (

          <div
            className="
              rounded-xl border border-dashed
              border-border bg-surface
              px-4 py-8 text-center
            "
          >

            <Building2
              size={28}
              className="mx-auto mb-3 text-primary"
            />

            <h3
              className="
                font-serif text-lg
                font-bold text-primary
              "
            >

              No Facilities Available

            </h3>

            <p
              className="
                mt-2 text-xs leading-5
                text-gray-500 sm:text-sm
              "
            >

              Please contact the madarsa office
              for facility information.

            </p>

          </div>

        )}

      </div>

    </section>
  );
}