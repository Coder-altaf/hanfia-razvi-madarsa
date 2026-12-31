"use client";

import { useState } from "react";

import Image from "next/image";

import {
  Landmark,
  BookOpen,
  BookMarked,
  Languages,
  BookText,
  GraduationCap,
  ClipboardList,
  HandHeart,
  Award,
  BriefcaseBusiness,
  Phone,
  type LucideIcon,
} from "lucide-react";

import type { TeacherStaff } from "@/data/teachers";

// ==========================================
// CARD PROPS
// ==========================================

interface TeacherCardProps {
  member: TeacherStaff;
}

// ==========================================
// ICON CONFIGURATION
// ==========================================

const teacherIcons: Record<string, LucideIcon> = {
  Landmark,
  BookOpen,
  BookMarked,
  Languages,
  BookText,
  GraduationCap,
  ClipboardList,
  HandHeart,
};

// ==========================================
// TEACHER CARD
// ==========================================

export default function TeacherCard({ member }: TeacherCardProps) {
  const Icon = teacherIcons[member.icon] ?? BookOpen;

  const [failedImage, setFailedImage] = useState<string | null>(null);

  const image = member.image?.trim() || "";

  const phone = member.phone?.trim() || "";

  const phoneNumber = phone.replace(/[^\d+]/g, "");

  const showImage = Boolean(image) && failedImage !== image;

  return (
    <article
      className="
      group flex h-full min-w-0
      flex-col overflow-hidden
      rounded-xl border border-border
      bg-surface shadow-sm
      transition-all duration-300
      hover:border-secondary/50
      hover:shadow-md
    "
    >
      {/* ==================================
          TOP BORDER
      ================================== */}

      <div
        className="
        h-[3px] shrink-0 bg-primary
        transition-colors
        group-hover:bg-secondary
      "
      />

      {/* ==================================
          MAIN CARD BODY
      ================================== */}

      <div
        className="
        flex min-w-0 flex-1
        flex-col p-4 sm:p-5
      "
      >
        {/* ==================================
            PROFILE SECTION
        ================================== */}

        <div
          className="
          relative flex min-w-0
          flex-col items-center
          text-center
        "
        >
          {/* Profile Photo */}

          <div
            className="
            relative mb-3 size-24
            shrink-0 overflow-hidden
            rounded-full border-2
            border-secondary/60
            bg-primary/5 p-1
            sm:size-28 lg:size-32
          "
          >
            <div
              className="
              relative flex h-full w-full
              items-center justify-center
              overflow-hidden rounded-full
              bg-primary/10
            "
            >
              {showImage ? (
                <Image
                  src={image}
                  alt={
                    member.isDemoImage
                      ? "Illustrated teacher profile"
                      : member.name
                  }
                  fill
                  unoptimized
                  sizes="128px"
                  className="
                    object-cover object-center
                    transition-transform
                    duration-300
                    group-hover:scale-105
                  "
                  onError={() => setFailedImage(image)}
                />
              ) : (
                <Icon size={36} strokeWidth={1.5} className="text-primary" />
              )}
            </div>
          </div>

          {/* Demo Image Label */}

          {showImage && member.isDemoImage && (
            <p className="mb-2 text-[10px] text-gray-500">
              Illustrated profile
            </p>
          )}

          {/* ==================================
              ENGLISH NAME
          ================================== */}

          <h3
            className="
            w-full break-words
            font-serif text-base
            font-bold leading-snug
            text-primary sm:text-lg
          "
          >
            {member.name || member.designation}
          </h3>

          {/* ==================================
              URDU NAME
          ================================== */}

          {member.urduName && (
            <p
              lang="ur"
              dir="rtl"
              className="
                mt-2 w-full break-words
                text-lg leading-relaxed
                font-medium text-primary
                sm:text-xl
              "
            >
              {member.urduName}
            </p>
          )}

          {/* ==================================
              DESIGNATION
          ================================== */}

          <span
            className="
            mt-2.5 inline-flex
            max-w-full items-center
            justify-center gap-1.5
            rounded-full border
            border-secondary/20
            bg-secondary/10
            px-3 py-1.5
            text-xs font-semibold
            text-primary
          "
          >
            <Icon size={14} className="shrink-0" />

            {member.designation}
          </span>

          {/* Department */}

          <p
            className="
            mt-2 break-words
            text-xs text-gray-500
          "
          >
            {member.department}
          </p>
        </div>

        {/* ==================================
            STAFF INFORMATION
        ================================== */}

        <div
          className="
          mt-4 min-w-0 flex-1
          space-y-3 border-t
          border-border pt-4
        "
        >
          {/* ==================================
              QUALIFICATION
          ================================== */}

          {member.qualification && (
            <div
              className="
              flex min-w-0
              items-start gap-2
            "
            >
              <Award size={17} className="mt-0.5 shrink-0 text-primary" />

              <div className="min-w-0 flex-1">
                <p
                  className="
                  mb-1 text-[11px]
                  font-medium text-gray-500
                "
                >
                  Qualification
                </p>

                <p
                  className="
                  whitespace-pre-line
                  break-words text-xs
                  font-semibold leading-6
                  text-primary sm:text-sm
                "
                >
                  {member.qualification}
                </p>
              </div>
            </div>
          )}

          {/* ==================================
              SPECIALIZATION
          ================================== */}

          {member.specialization && (
            <div
              className="
              flex min-w-0
              items-start gap-2
            "
            >
              <BookOpen size={16} className="mt-0.5 shrink-0 text-primary" />

              <div className="min-w-0 flex-1">
                <p
                  className="
                  mb-1 text-[11px]
                  font-medium text-gray-500
                "
                >
                  Specialization
                </p>

                <p
                  className="
                  break-words text-xs
                  font-medium leading-5
                  text-primary sm:text-sm
                "
                >
                  {member.specialization}
                </p>
              </div>
            </div>
          )}

          {/* ==================================
              EXPERIENCE
          ================================== */}

          {member.experience !== null && member.experience !== undefined && (
            <div
              className="
                flex min-w-0
                items-start gap-2
              "
            >
              <BriefcaseBusiness
                size={16}
                className="mt-0.5 shrink-0 text-primary"
              />

              <div className="min-w-0 flex-1">
                <p className="text-[11px] text-gray-500">Experience</p>

                <p
                  className="
                    text-xs font-medium
                    text-primary sm:text-sm
                  "
                >
                  {member.experience} Years
                </p>
              </div>
            </div>
          )}

          {/* ==================================
              DESCRIPTION
          ================================== */}

          {member.description && (
            <p
              className="
              break-words text-xs
              leading-6 text-gray-600
            "
            >
              {member.description}
            </p>
          )}
        </div>

        {/* ==================================
            STAFF TYPE
        ================================== */}

        <div
          className="
          mt-3 border-t border-border
          pt-3 text-center
        "
        >
          <span
            className={`
            inline-flex rounded-md
            px-2.5 py-1
            text-[11px] font-semibold
            ${
              member.staffType === "teaching"
                ? "bg-green-50 text-green-700"
                : "bg-amber-50 text-amber-700"
            }
          `}
          >
            {member.staffType === "teaching"
              ? "Teaching Staff"
              : "Non-Teaching Staff"}
          </span>
        </div>

        {/* ==================================
            PHONE NUMBER
        ================================== */}

        {phoneNumber && (
          <div className="mt-3">
            <a
              href={`tel:${phoneNumber}`}
              aria-label={`Call ${member.name}`}
              className="
                flex min-h-10 w-full
                items-center justify-center
                gap-2 rounded-lg
                border border-primary/15
                bg-primary/5
                px-3 py-2.5
                text-xs font-semibold
                text-primary
                transition-colors
                hover:bg-primary
                hover:text-white
                sm:text-sm
              "
            >
              <Phone size={16} className="shrink-0" />

              <span className="break-all">{phone}</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
