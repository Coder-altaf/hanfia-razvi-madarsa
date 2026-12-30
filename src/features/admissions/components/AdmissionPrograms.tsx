
import Link from "next/link";

import {
  BookOpen,
  ArrowRight,
} from "lucide-react";

import { educationPrograms } from "@/data/education";

export default function AdmissionPrograms() {
  const programs = educationPrograms
    .filter((program) => program.isActive)
    .sort(
      (a, b) => a.displayOrder - b.displayOrder
    );

  return (
    <section className="bg-[#f7f5ec] py-5 md:py-7">

      <div className="mx-auto w-full max-w-[1100px] px-3 sm:px-6">

        {/* Section Heading */}

        <div className="mb-4 text-center">

          <h2 className="font-serif text-xl font-bold text-primary md:text-2xl">
            Explore Educational Programs
          </h2>

          <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

          <p className="mx-auto mt-2.5 max-w-xl text-xs leading-6 text-gray-600 sm:text-sm">

            Contact the madarsa office to confirm current
            course availability and admission eligibility.

          </p>

        </div>

        {/* Program Cards */}

        {programs.length > 0 ? (

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {programs.map((program) => (

              <article
                key={program.id}
                className="
                  flex h-full min-w-0 flex-col
                  rounded-lg border border-border
                  bg-white p-3 sm:p-4
                  transition-shadow
                  hover:border-secondary/40
                  hover:shadow-sm
                "
              >

                {/* Program Heading */}

                <div className="mb-2.5 flex items-center gap-2.5">

                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

                    <BookOpen size={20} />

                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="break-words font-serif text-base font-bold text-primary">
                      {program.title}
                    </h3>

                    <p className="mt-0.5 text-[11px] font-medium text-gray-500">
                      {program.category}
                    </p>

                  </div>

                </div>

                {/* Description */}

                <p className="flex-1 break-words text-xs leading-6 text-gray-600 sm:text-sm">
                  {program.description}
                </p>

                {/* Course Details */}

                <Link
                  href={`/education/details?id=${encodeURIComponent(
                    program.id
                  )}`}
                  className="
                    mt-3 inline-flex min-h-9
                    items-center gap-1.5
                    border-t border-border
                    pt-2 text-xs font-semibold
                    text-primary hover:text-secondary
                    sm:text-sm
                  "
                >

                  Course Details

                  <ArrowRight
                    size={14}
                    className="shrink-0"
                  />

                </Link>

              </article>

            ))}

          </div>

        ) : (

          <div className="rounded-lg border border-dashed border-border bg-surface p-6 text-center">

            <BookOpen
              size={28}
              className="mx-auto mb-2 text-primary"
            />

            <p className="text-sm text-gray-500">
              Please contact the office for course details.
            </p>

          </div>

        )}

      </div>

    </section>
  );
}
