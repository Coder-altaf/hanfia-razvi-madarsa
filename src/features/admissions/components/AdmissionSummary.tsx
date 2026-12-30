
import Link from "next/link";

import {
  DoorOpen,
  FilePenLine,
  BookOpen,
  Headset,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { admissionData } from "@/data/admissions";

const summaryIcons: Record<string, LucideIcon> = {
  FilePenLine,
  BookOpen,
  Headset,
};

export default function AdmissionSummary() {
  const isOpen = admissionData.status === "open";

  const confirmedDates =
    admissionData.importantDates.filter(
      (item) => item.value
    );

  return (
    <section className="bg-background py-5 md:py-7">

      <div className="mx-auto w-full max-w-[1100px] px-3 sm:px-6">

        {/* Introduction */}

        <div className="mx-auto mb-4 max-w-2xl text-center">

          <h2 className="font-serif text-xl font-bold text-primary md:text-2xl">
            {admissionData.introduction.title}
          </h2>

          <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

          <p className="mt-2.5 text-xs leading-6 text-gray-600 sm:text-sm">
            {admissionData.introduction.description}
          </p>

        </div>

        {/* Summary Cards */}

        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3">

          {/* Admission Status */}

          <article className="
            min-w-0 rounded-lg border
            border-border bg-surface
            p-3 sm:p-4
          ">

            <div className="mb-2.5 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">

              <DoorOpen size={19} />

            </div>

            <p className="text-[11px] text-gray-500 sm:text-xs">
              Admission Status
            </p>

            <h3
              className={`
                mt-1 text-sm font-bold
                sm:text-base
                ${
                  isOpen
                    ? "text-green-700"
                    : "text-red-700"
                }
              `}
            >
              {isOpen ? "Open" : "Closed"}
            </h3>

          </article>

          {/* Dynamic Summary Cards */}

          {admissionData.summary.map((item) => {
            const Icon =
              summaryIcons[item.icon] ?? BookOpen;

            return (

              <article
                key={item.id}
                className="
                  min-w-0 rounded-lg border
                  border-border bg-surface
                  p-3 sm:p-4
                "
              >

                <div className="mb-2.5 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">

                  <Icon size={19} />

                </div>

                <p className="text-[11px] text-gray-500 sm:text-xs">
                  {item.title}
                </p>

                {item.href ? (

                  <Link
                    href={item.href}
                    className="
                      mt-1 inline-flex max-w-full
                      items-center gap-1
                      text-xs font-semibold
                      text-primary hover:text-secondary
                      sm:text-sm
                    "
                  >

                    <span className="min-w-0 break-words">
                      {item.value}
                    </span>

                    <ArrowUpRight
                      size={13}
                      className="shrink-0"
                    />

                  </Link>

                ) : (

                  <h3 className="mt-1 break-words text-xs font-semibold text-primary sm:text-sm">
                    {item.value}
                  </h3>

                )}

              </article>

            );
          })}

        </div>

        {/* Important Dates */}

        {confirmedDates.length > 0 && (

          <div className="mt-4 rounded-lg border border-border bg-surface p-3 sm:p-4">

            <div className="mb-3 flex items-center gap-2">

              <CalendarDays
                size={20}
                className="shrink-0 text-primary"
              />

              <h3 className="font-serif text-base font-bold text-primary sm:text-lg">
                Important Admission Dates
              </h3>

            </div>

            <div className="grid grid-cols-2 gap-2.5">

              {confirmedDates.map((item) => (

                <div
                  key={item.label}
                  className="min-w-0 rounded-md bg-[#f7f5ec] p-3"
                >

                  <p className="text-[11px] text-gray-500">
                    {item.label}
                  </p>

                  <p className="mt-1 break-words text-xs font-semibold text-primary sm:text-sm">
                    {item.value}
                  </p>

                </div>

              ))}

            </div>

          </div>

        )}

      </div>

    </section>
  );
}
