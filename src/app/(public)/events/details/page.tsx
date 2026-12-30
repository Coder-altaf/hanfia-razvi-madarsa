import type { Metadata } from "next";

import { Suspense } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

import { events } from "@/data/events";

// ==========================================
// METADATA
// ==========================================

export const metadata: Metadata = {
  title: "Event Details | MAKTAB HANFIA RAZWIA",
  description: "Explore details of madarsa events and activities.",
};

interface EventDetailsPageProps {
  searchParams: Promise<{
    id?: string | string[];
  }>;
}

const statusConfig = {
  upcoming: {
    label: "Upcoming",
    className: "bg-blue-50 text-blue-700",
  },
  completed: {
    label: "Completed",
    className: "bg-green-50 text-green-700",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-red-50 text-red-700",
  },
};

// ==========================================
// EVENT DETAILS
// ==========================================

async function EventDetails({
  searchParams,
}: EventDetailsPageProps) {
  const params = await searchParams;

  const id =
    typeof params.id === "string"
      ? params.id
      : "";

  const event = events.find(
    (item) =>
      item.id === id && item.isActive
  );

  // ========================================
  // EVENT NOT FOUND
  // ========================================

  if (!event) {
    return (
      <section className="bg-background px-4 py-10">

        <div className="
          mx-auto max-w-md rounded-xl
          border border-border bg-surface
          p-6 text-center
        ">

          <CalendarDays
            size={32}
            className="mx-auto mb-3 text-primary"
          />

          <h1 className="font-serif text-xl font-bold text-primary">
            Event Not Found
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            The requested event is not available.
          </p>

          <Link
            href="/events"
            className="
              mt-4 inline-flex items-center
              gap-2 rounded-lg bg-primary
              px-4 py-2 text-sm
              font-semibold text-white
            "
          >
            <ArrowLeft size={15} />

            Back to Events
          </Link>

        </div>

      </section>
    );
  }

  const status = statusConfig[event.status];

  return (
    <>

      {/* ==================================
          COMPACT HERO
      ================================== */}

      <section className="
        relative isolate overflow-hidden
        bg-primary-dark
      ">

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            bg-[url('/images/banners/islamic-corner-pattern.png')]
            bg-right-top bg-no-repeat opacity-20
          "
        />

        <div className="
          relative mx-auto max-w-[1200px]
          px-4 py-5 text-center
          sm:px-6 md:py-7
        ">

          <nav
            aria-label="Breadcrumb"
            className="
              mb-2 flex flex-wrap items-center
              justify-center gap-1.5
              text-[11px] text-white/80
            "
          >

            <Link href="/">
              Home
            </Link>

            <ChevronRight size={12} />

            <Link href="/events">
              Events
            </Link>

            <ChevronRight size={12} />

            <span
              aria-current="page"
              className="text-secondary"
            >
              Event Details
            </span>

          </nav>

          <h1 className="
            font-serif text-[24px]
            font-bold leading-tight
            text-white md:text-[30px]
          ">
            {event.title}
          </h1>

          <div className="
            mx-auto mt-3 h-[2px]
            w-10 bg-secondary
          " />

        </div>

      </section>

      {/* ==================================
          EVENT CONTENT
      ================================== */}

      <section className="bg-background py-4 md:py-6">

        <div className="
          mx-auto w-full max-w-[1200px]
          px-3 sm:px-6
        ">

          <Link
            href="/events"
            className="
              mb-4 inline-flex items-center
              gap-1.5 text-xs font-semibold
              text-primary hover:underline
            "
          >
            <ArrowLeft size={15} />

            Back to Events
          </Link>

          <div className="
            grid items-start gap-4
            lg:grid-cols-[1.1fr_0.9fr]
          ">

            {/* Event Photo */}

            {event.image && (

              <div className="
                overflow-hidden rounded-xl
                border border-border bg-surface
              ">

                <div className="
                  relative aspect-[4/3]
                  w-full bg-primary/5
                  sm:aspect-[16/10]
                ">

                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 1023px) 100vw, 600px"
                    className="object-contain"
                  />

                </div>

                {event.isDemo && (

                  <p className="p-2 text-xs text-gray-500">
                    Illustrative event photograph
                  </p>

                )}

              </div>

            )}

            {/* Event Information */}

            <article className="
              min-w-0 rounded-xl
              border border-border
              bg-surface p-4 sm:p-5
            ">

              <div className="mb-3 flex flex-wrap gap-2">

                <span
                  className={`
                    rounded-md px-2 py-1
                    text-[11px] font-semibold
                    ${status.className}
                  `}
                >
                  {status.label}
                </span>

                <span className="
                  rounded-md bg-primary/10
                  px-2 py-1 text-[11px]
                  font-medium text-primary
                ">
                  {event.category}
                </span>

                {event.isDemo && (

                  <span className="
                    rounded-md bg-secondary/15
                    px-2 py-1 text-[11px]
                    text-primary
                  ">
                    Sample Event
                  </span>

                )}

              </div>

              <h2 className="
                font-serif text-xl
                font-bold text-primary
              ">
                About This Event
              </h2>

              <p className="
                mt-2 text-sm
                leading-6 text-gray-600
              ">
                {event.description}
              </p>

              {/* Date, Time and Venue */}

              {(event.date || event.time || event.venue) && (

                <div className="
                  mt-4 space-y-3
                  rounded-lg bg-background
                  p-3
                ">

                  {event.date && (

                    <div className="flex items-start gap-2 text-sm">

                      <CalendarDays
                        size={16}
                        className="shrink-0 text-primary"
                      />

                      <span>{event.date}</span>

                    </div>

                  )}

                  {event.time && (

                    <div className="flex items-start gap-2 text-sm">

                      <Clock3
                        size={16}
                        className="shrink-0 text-primary"
                      />

                      <span>{event.time}</span>

                    </div>

                  )}

                  {event.venue && (

                    <div className="flex items-start gap-2 text-sm">

                      <MapPin
                        size={16}
                        className="shrink-0 text-primary"
                      />

                      <span>{event.venue}</span>

                    </div>

                  )}

                </div>

              )}

              {/* Complete Description */}

              <div className="mt-4 space-y-3">

                {event.content.map((paragraph, index) => (

                  <p
                    key={index}
                    className="
                      text-sm leading-relaxed
                      text-gray-600
                    "
                  >
                    {paragraph}
                  </p>

                ))}

              </div>

              <Link
                href="/contact"
                className="
                  mt-5 inline-flex min-h-10
                  items-center justify-center
                  gap-2 rounded-lg bg-primary
                  px-4 py-2 text-sm
                  font-semibold text-white
                "
              >

                <MessageCircle size={16} />

                Contact Madarsa

              </Link>

            </article>

          </div>

          {/* ==================================
              EVENT PHOTO GALLERY
          ================================== */}

          {event.gallery && event.gallery.length > 0 && (

            <section className="mt-6">

              <h2 className="
                mb-3 font-serif text-xl
                font-bold text-primary
              ">
                Event Gallery
              </h2>

              <div className="
                grid grid-cols-1 gap-3
                min-[360px]:grid-cols-2
                md:grid-cols-3
                lg:grid-cols-4
              ">

                {event.gallery.map((image, index) => (

                  <div
                    key={`${image}-${index}`}
                    className="
                      relative aspect-[4/3]
                      overflow-hidden rounded-lg
                      border border-border
                      bg-surface
                    "
                  >

                    <Image
                      src={image}
                      alt={`${event.title} photo ${index + 1}`}
                      fill
                      sizes="(max-width: 359px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 280px"
                      className="object-cover"
                    />

                  </div>

                ))}

              </div>

            </section>

          )}

        </div>

      </section>

    </>
  );
}

// ==========================================
// PAGE
// ==========================================

export default function EventDetailsPage({
  searchParams,
}: EventDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="py-10 text-center text-sm text-primary"
        >
          Loading event details...
        </div>
      }
    >
      <EventDetails searchParams={searchParams} />
    </Suspense>
  );
}