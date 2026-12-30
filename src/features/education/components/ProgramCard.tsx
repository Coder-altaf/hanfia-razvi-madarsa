"use client";

import {
  useId,
  useState,
} from "react";

import Link from "next/link";

import {
  BookOpen,
  BookMarked,
  BookText,
  Landmark,
  Languages,
  GraduationCap,
  Clock3,
  CircleCheck,
  ChevronDown,
  ArrowRight,
  UserCheck,
  type LucideIcon,
} from "lucide-react";

import type {
  EducationProgram,
} from "@/data/education";

// ==========================================
// CARD PROPS
// ==========================================

interface ProgramCardProps {
  program: EducationProgram;
}

// ==========================================
// PROGRAM ICONS
// ==========================================

const programIcons: Record<string, LucideIcon> = {
  BookOpen,
  BookMarked,
  BookText,
  Landmark,
  Languages,
  GraduationCap,
};

// ==========================================
// PROGRAM CARD
// ==========================================

export default function ProgramCard({
  program,
}: ProgramCardProps) {

  const [expanded, setExpanded] =
    useState(false);

  const detailsId = useId();

  const Icon =
    programIcons[program.icon] ?? BookOpen;

  const programId =
    encodeURIComponent(program.id);

  const detailsUrl =
    `/education/details?id=${programId}`;

  const admissionUrl =
    program.admissionOpen
      ? `/admissions/apply?program=${programId}`
      : `/admissions/enquiry?program=${programId}`;

  return (
    <article className="
      group flex min-w-0
      flex-col overflow-hidden
      rounded-xl border border-border
      bg-surface
      transition-all duration-300
      hover:border-secondary/50
      hover:shadow-sm
    ">

      {/* Top Accent */}

      <div className="
        h-[3px] shrink-0
        bg-primary transition-colors
        group-hover:bg-secondary
      " />

      <div className="
        flex min-w-0 flex-1
        flex-col p-3 sm:p-4
      ">

        {/* ==================================
            PROGRAM HEADER
        ================================== */}

        <div className="
          flex items-center
          justify-between gap-2
        ">

          {/* Program Icon */}

          <div className="
            flex size-10 shrink-0
            items-center justify-center
            rounded-lg bg-primary/10
            text-primary
            sm:size-11
          ">

            <Icon size={22} />

          </div>

          {/* Admission Status */}

          {program.admissionOpen && (

            <span className="
              rounded-md bg-green-50
              px-2 py-1 text-[10px]
              font-semibold leading-4
              text-green-700
              sm:text-[11px]
            ">

              Admission Open

            </span>

          )}

        </div>

        {/* Category */}

        <p className="
          mt-2.5 text-[11px]
          font-medium text-secondary
          sm:text-xs
        ">

          {program.category}

        </p>

        {/* Program Name */}

        <h3 className="
          mt-1 break-words
          font-serif text-lg
          font-bold leading-snug
          text-primary
          sm:text-xl
        ">

          {program.title}

        </h3>

        {/* Urdu Title */}

        {program.urduTitle && (

          <p
            lang="ur"
            dir="rtl"
            className="
              mt-1 w-fit max-w-full
              break-words text-base
              leading-relaxed
              text-primary/80
              sm:text-lg
            "
          >

            {program.urduTitle}

          </p>

        )}

        {/* Description */}

        <p className="
          mt-2 break-words text-xs
          leading-6 text-gray-600
          sm:text-sm
        ">

          {program.description}

        </p>

        {/* ==================================
            DURATION & ELIGIBILITY
        ================================== */}

        {(program.duration ||
          program.eligibility) && (

          <div className="
            mt-3 space-y-2
            rounded-lg bg-[#f7f5ec]
            p-2.5
          ">

            {program.duration && (

              <div className="
                flex min-w-0
                items-start gap-2
                text-xs leading-5
                text-primary
              ">

                <Clock3
                  size={15}
                  className="mt-0.5 shrink-0"
                />

                <span className="min-w-0 break-words">

                  {program.duration}

                </span>

              </div>

            )}

            {program.eligibility && (

              <div className="
                flex min-w-0
                items-start gap-2
                text-xs leading-5
                text-primary
              ">

                <UserCheck
                  size={15}
                  className="mt-0.5 shrink-0"
                />

                <span className="min-w-0 break-words">

                  {program.eligibility}

                </span>

              </div>

            )}

          </div>

        )}

        {/* ==================================
            EXPANDABLE COURSE INFORMATION
        ================================== */}

        <div className="
          mt-3 border-t
          border-border pt-2.5
        ">

          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() =>
              setExpanded((previous) => !previous)
            }
            className="
              flex min-h-8 w-full
              items-center justify-between
              gap-2 text-start
              text-xs font-semibold
              text-primary sm:text-sm
            "
          >

            Course Information

            <ChevronDown
              size={16}
              className={`
                shrink-0 transition-transform
                ${
                  expanded
                    ? "rotate-180"
                    : ""
                }
              `}
            />

          </button>

          <div
            id={detailsId}
            hidden={!expanded}
          >

            <div className="
              mt-2 rounded-lg
              bg-primary/5 p-3
            ">

              <p className="
                mb-2 text-[10px]
                font-semibold uppercase
                tracking-wide text-gray-500
                sm:text-[11px]
              ">

                Subjects & Learning Areas

              </p>

              <ul className="space-y-2">

                {program.subjects.map((subject) => (

                  <li
                    key={subject}
                    className="
                      flex min-w-0
                      items-start gap-2
                      text-xs leading-5
                      text-gray-600
                    "
                  >

                    <CircleCheck
                      size={14}
                      className="mt-0.5 shrink-0 text-primary"
                    />

                    <span className="min-w-0 break-words">

                      {subject}

                    </span>

                  </li>

                ))}

              </ul>

            </div>

          </div>

        </div>

        {/* ==================================
            ACTION BUTTONS
        ================================== */}

        <div className="mt-3 grid gap-2">

          {/* View Details */}

          <Link
            href={detailsUrl}
            className="
              inline-flex min-h-10
              w-full items-center
              justify-center gap-2
              rounded-lg bg-primary
              px-3 py-2 text-xs
              font-semibold text-white
              transition-colors
              hover:bg-primary-dark
              sm:text-sm
            "
          >

            View Details

            <ArrowRight
              size={15}
              className="shrink-0"
            />

          </Link>

          {/* Apply / Enquiry */}

          <Link
            href={admissionUrl}
            className="
              inline-flex min-h-10
              w-full items-center
              justify-center gap-2
              rounded-lg border
              border-primary px-3 py-2
              text-xs font-semibold
              text-primary text-center
              transition-colors
              hover:bg-primary
              hover:text-white
              sm:text-sm
            "
          >

            {program.admissionOpen
              ? "Apply for Admission"
              : "Admission Enquiry"}

            <ArrowRight
              size={15}
              className="shrink-0"
            />

          </Link>

        </div>

      </div>

    </article>
  );
}