"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  CalendarDays,
} from "lucide-react";

import {
  events,
  eventsPageData,
  type EventStatus,
} from "@/data/events";

import EventCard from "./EventCard";

// ==========================================
// STATUS FILTERS
// ==========================================

type StatusFilter = "all" | EventStatus;

const statusFilters: {
  value: StatusFilter;
  label: string;
}[] = [
  {
    value: "all",
    label: "All Events",
  },
  {
    value: "upcoming",
    label: "Upcoming",
  },
  {
    value: "completed",
    label: "Completed",
  },
  {
    value: "cancelled",
    label: "Cancelled",
  },
];

// ==========================================
// EVENTS SECTION
// ==========================================

export default function EventsSection() {
  const [status, setStatus] =
    useState<StatusFilter>("all");

  const [category, setCategory] =
    useState("all");

  // ========================================
  // ACTIVE EVENTS
  // ========================================

  const activeEvents = useMemo(() => {
    return events
      .filter((event) => event.isActive)
      .sort(
        (a, b) =>
          a.displayOrder - b.displayOrder
      );
  }, []);

  // ========================================
  // CATEGORIES
  // ========================================

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        activeEvents.map(
          (event) => event.category
        )
      )
    );
  }, [activeEvents]);

  // ========================================
  // FILTERED EVENTS
  // ========================================

  const filteredEvents = useMemo(() => {
    return activeEvents.filter((event) => {
      const matchesStatus =
        status === "all" ||
        event.status === status;

      const matchesCategory =
        category === "all" ||
        event.category === category;

      return matchesStatus && matchesCategory;
    });
  }, [activeEvents, status, category]);

  return (
    <section className="bg-background py-5 md:py-7">

      <div className="
        mx-auto w-full
        max-w-[1200px]
        px-3 sm:px-6
      ">

        {/* ==================================
            SECTION HEADING
        ================================== */}

        <div className="mb-4 text-center">

          <h2 className="
            font-serif text-[22px]
            font-bold leading-tight
            text-primary md:text-[26px]
          ">
            {eventsPageData.section.title}
          </h2>

          <div className="
            mx-auto mt-2 h-[2px]
            w-10 rounded-full bg-secondary
          " />

          <p className="
            mx-auto mt-2 max-w-xl
            text-xs leading-5
            text-gray-600 sm:text-sm
          ">
            {eventsPageData.section.description}
          </p>

        </div>

        {/* ==================================
            FILTERS
        ================================== */}

        <div className="
          mb-3 flex flex-col
          gap-3 rounded-lg border
          border-border bg-surface
          p-2.5 sm:p-3
          lg:flex-row lg:items-center
          lg:justify-between
        ">

          {/* Status Filters */}

          <div className="flex flex-wrap gap-1.5">

            {statusFilters.map((item) => (

              <button
                key={item.value}
                type="button"
                aria-pressed={status === item.value}
                onClick={() =>
                  setStatus(item.value)
                }
                className={`
                  min-h-9 rounded-md border
                  px-3 py-1.5 text-xs
                  font-medium transition-colors
                  ${
                    status === item.value
                      ? "border-primary bg-primary text-white"
                      : "border-border text-primary hover:bg-primary/5"
                  }
                `}
              >
                {item.label}
              </button>

            ))}

          </div>

          {/* Category Select */}

          <select
            aria-label="Filter by event category"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
            className="
              h-10 w-full rounded-md
              border border-border
              bg-background px-3
              text-base text-primary
              outline-none
              focus:border-primary
              sm:text-sm
              lg:max-w-[220px]
            "
          >

            <option value="all">
              All Categories
            </option>

            {categories.map((item) => (

              <option
                key={item}
                value={item}
              >
                {item}
              </option>

            ))}

          </select>

        </div>

        {/* Event Counter */}

        <div className="
          mb-3 flex items-center gap-1.5
          text-xs text-gray-500
        ">

          <CalendarDays
            size={15}
            className="text-primary"
          />

          <span aria-live="polite">
            Showing {filteredEvents.length} of{" "}
            {activeEvents.length} events
          </span>

        </div>

        {/* ==================================
            EVENTS GRID
        ================================== */}

        {filteredEvents.length > 0 ? (

          <div className="
            grid grid-cols-1 gap-3
            min-[360px]:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
          ">

            {filteredEvents.map((event) => (

              <EventCard
                key={event.id}
                event={event}
              />

            ))}

          </div>

        ) : (

          <div className="
            rounded-xl border border-dashed
            border-border bg-surface
            px-4 py-8 text-center
          ">

            <CalendarDays
              size={28}
              className="mx-auto mb-3 text-primary"
            />

            <h3 className="
              font-serif text-lg
              font-bold text-primary
            ">
              No Events Available
            </h3>

            <p className="
              mt-2 text-xs leading-5
              text-gray-500 sm:text-sm
            ">
              Please select another category or event status.
            </p>

            <button
              type="button"
              onClick={() => {
                setStatus("all");
                setCategory("all");
              }}
              className="
                mt-3 rounded-md bg-primary
                px-3 py-2 text-xs
                font-semibold text-white
              "
            >
              Clear Filters
            </button>

          </div>

        )}

        {activeEvents.some((event) => event.isDemo) && (

          <p className="mt-3 text-[11px] leading-5 text-gray-500">
            Sample events and illustrative photographs are provided
            for demonstration purposes.
          </p>

        )}

      </div>

    </section>
  );
}