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

export default function TeacherCard({
  member,
}: TeacherCardProps) {

  const Icon =
    teacherIcons[member.icon] ?? BookOpen;

  return (
    <article className="
      group flex h-full min-w-0
      flex-col overflow-hidden
      rounded-xl border border-border
      bg-surface
      transition-all duration-300
      hover:border-secondary/50
      hover:shadow-sm
    ">

      {/* Top Accent */}

      <div className="
        h-[3px] shrink-0 bg-primary
        transition-colors
        group-hover:bg-secondary
      " />

      <div className="
        flex min-w-0 flex-1
        flex-col p-3 sm:p-4
      ">

        {/* ==================================
            PROFILE HEADER
        ================================== */}

        <div className="
          flex min-w-0 flex-col
          items-center gap-2
          text-center
          sm:flex-row sm:items-start
          sm:gap-2.5 sm:text-start
        ">

          {/* Profile Icon */}

          <div className="
            flex size-10 shrink-0
            items-center justify-center
            rounded-lg bg-primary/10
            text-primary
            transition-colors
            group-hover:bg-primary
            group-hover:text-white
          ">

            <Icon size={22} />

          </div>

          {/* Profile Info */}

          <div className="w-full min-w-0">

            <h3 className="
              break-words font-serif
              text-sm font-bold
              leading-5 text-primary
              sm:text-base
            ">

              {member.name || member.designation}

            </h3>

            {member.name && (

              <p className="
                mt-1 break-words
                text-[11px] font-medium
                leading-5 text-secondary
                sm:text-xs
              ">

                {member.designation}

              </p>

            )}

            {/* Urdu Name */}

            {member.urduName && (

              <p
                lang="ur"
                dir="rtl"
                className="
                  mt-1 break-words
                  text-base leading-relaxed
                  text-primary
                "
              >

                {member.urduName}

              </p>

            )}

            {/* Department */}

            <p className="
              mt-1 break-words
              text-[11px] leading-5
              text-gray-500 sm:text-xs
            ">

              {member.department}

            </p>

          </div>

        </div>

        {/* ==================================
            STAFF INFORMATION
        ================================== */}

        <div className="
          mt-3 min-w-0 flex-1
          space-y-2.5
          border-t border-border pt-3
        ">

          {/* Specialization */}

          <div className="flex min-w-0 items-start gap-1.5 sm:gap-2">

            <BookOpen
              size={15}
              className="mt-0.5 shrink-0 text-primary"
            />

            <div className="min-w-0 flex-1">

              <p className="text-[10px] text-gray-500 sm:text-[11px]">

                Specialization

              </p>

              <p className="
                break-words text-xs
                font-medium leading-5
                text-primary
              ">

                {member.specialization}

              </p>

            </div>

          </div>

          {/* Qualification */}

          {member.qualification && (

            <div className="flex min-w-0 items-start gap-1.5 sm:gap-2">

              <Award
                size={15}
                className="mt-0.5 shrink-0 text-primary"
              />

              <div className="min-w-0 flex-1">

                <p className="text-[10px] text-gray-500 sm:text-[11px]">

                  Qualification

                </p>

                <p className="
                  break-words text-xs
                  font-medium leading-5
                  text-primary
                ">

                  {member.qualification}

                </p>

              </div>

            </div>

          )}

          {/* Experience */}

          {member.experience !== null &&
           member.experience !== undefined && (

            <div className="flex min-w-0 items-start gap-1.5 sm:gap-2">

              <BriefcaseBusiness
                size={15}
                className="mt-0.5 shrink-0 text-primary"
              />

              <div className="min-w-0 flex-1">

                <p className="text-[10px] text-gray-500 sm:text-[11px]">

                  Experience

                </p>

                <p className="text-xs font-medium leading-5 text-primary">

                  {member.experience} Years

                </p>

              </div>

            </div>

          )}

          {/* Description */}

          {member.description && (

            <p className="
              break-words text-[11px]
              leading-5 text-gray-600
              sm:text-xs sm:leading-6
            ">

              {member.description}

            </p>

          )}

        </div>

        {/* ==================================
            STAFF TYPE
        ================================== */}

        <div className="mt-3 border-t border-border pt-2.5">

          <span className={`
            inline-flex max-w-full
            break-words rounded-md
            px-2 py-1
            text-[10px] font-semibold
            leading-4 sm:text-[11px]
            ${
              member.staffType === "teaching"
                ? "bg-green-50 text-green-700"
                : "bg-amber-50 text-amber-700"
            }
          `}>

            {member.staffType === "teaching"
              ? "Teaching Staff"
              : "Non-Teaching Staff"}

          </span>

        </div>

      </div>

    </article>
  );
}