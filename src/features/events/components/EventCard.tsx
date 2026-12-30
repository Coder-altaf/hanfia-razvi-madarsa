import Image from "next/image";
import Link from "next/link";

import {
  CalendarDays,
  Clock3,
  MapPin,
  ArrowRight,
} from "lucide-react";

import type { MadarsaEvent } from "@/data/events";

// ==========================================
// PROPS
// ==========================================

interface EventCardProps {
  event: MadarsaEvent;
}

// ==========================================
// STATUS STYLES
// ==========================================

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

export default function EventCard({
  event,
}: EventCardProps) {
  const status = statusConfig[event.status];

  return (
    <article className="
      group flex h-full min-w-0
      flex-col overflow-hidden
      rounded-xl border border-border
      bg-surface transition-shadow
      hover:border-secondary/60
      hover:shadow-md
    ">

      {/* Event Image */}

      <div className="
        relative aspect-[4/3]
        w-full overflow-hidden
        bg-primary/5
        sm:aspect-[16/10]
      ">

        {event.image ? (

          <Image
            src={event.image}
            alt={`${event.title}${event.isDemo ? " illustration" : ""}`}
            fill
            sizes="
              (max-width: 359px) 100vw,
              (max-width: 767px) 50vw,
              (max-width: 1023px) 33vw,
              280px
            "
            className="
              object-cover transition-transform
              duration-500
              group-hover:scale-105
            "
          />

        ) : (

          <div className="
            flex h-full items-center
            justify-center text-primary
          ">
            <CalendarDays size={32} />
          </div>

        )}

        {/* Status */}

        <span
          className={`
            absolute left-2 top-2
            rounded-md px-2 py-1
            text-[10px] font-semibold
            ${status.className}
          `}
        >
          {status.label}
        </span>

        {/* Demo Label */}

        {event.isDemo && (

          <span className="
            absolute bottom-2 right-2
            rounded bg-black/70
            px-1.5 py-0.5
            text-[9px] text-white
          ">
            Sample Event
          </span>

        )}

      </div>

      {/* Event Details */}

      <div className="
        flex flex-1 flex-col
        p-2.5 sm:p-3
      ">

        <p className="
          mb-1 text-[10px]
          font-semibold uppercase
          tracking-wide text-primary
        ">
          {event.category}
        </p>

        <h3 className="
          break-words text-[13px]
          font-semibold leading-5
          text-primary sm:text-[15px]
        ">
          {event.title}
        </h3>

        <p className="
          mt-1.5 text-xs
          leading-5 text-gray-600
        ">
          {event.description}
        </p>

        {/* Date, Time and Venue */}

        {(event.date || event.time || event.venue) && (

          <div className="
            mt-2.5 space-y-1.5
            text-[11px] leading-5
            text-gray-500
          ">

            {event.date && (

              <div className="flex items-start gap-1.5">

                <CalendarDays
                  size={13}
                  className="mt-0.5 shrink-0"
                />

                <span>{event.date}</span>

              </div>

            )}

            {event.time && (

              <div className="flex items-start gap-1.5">

                <Clock3
                  size={13}
                  className="mt-0.5 shrink-0"
                />

                <span>{event.time}</span>

              </div>

            )}

            {event.venue && (

              <div className="flex items-start gap-1.5">

                <MapPin
                  size={13}
                  className="mt-0.5 shrink-0"
                />

                <span className="break-words">
                  {event.venue}
                </span>

              </div>

            )}

          </div>

        )}

        {/* Details Button */}

        <div className="mt-auto pt-3">

          <Link
            href={`/events/details?id=${encodeURIComponent(
              event.id
            )}`}
            className="
              flex min-h-9 w-full
              items-center justify-center
              gap-1.5 rounded-md
              border border-primary/25
              px-2 py-2 text-xs
              font-semibold text-primary
              transition-colors
              hover:bg-primary
              hover:text-white
            "
          >

            View Details

            <ArrowRight size={13} />

          </Link>

        </div>

      </div>

    </article>
  );
}