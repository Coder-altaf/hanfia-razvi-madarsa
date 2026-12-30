import { Suspense } from "react";

import Link from "next/link";

import type { Metadata } from "next";

import {
  Home,
  ChevronRight,
  BookOpen,
  BookMarked,
  BookText,
  Landmark,
  Languages,
  GraduationCap,
  Clock3,
  UserCheck,
  CircleCheck,
  ArrowLeft,
  ArrowRight,
  Phone,
  Info,
  type LucideIcon,
} from "lucide-react";

import {
  educationPrograms,
} from "@/data/education";

// ==========================================
// METADATA
// ==========================================

export const metadata: Metadata = {
  title: "Program Details | MAKTAB HANFIA RAZWIA",

  description:
    "Explore educational program details, subjects, eligibility and admission information.",
};

// ==========================================
// PAGE PROPS
// ==========================================

interface EducationDetailsPageProps {
  searchParams: Promise<{
    id?: string | string[];
  }>;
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
// LOADING STATE
// ==========================================

function ProgramLoading() {
  return (
    <section
      role="status"
      aria-label="Loading program details"
      className="bg-background py-6"
    >

      <div className="site-container">

        <div className="
          mx-auto max-w-6xl
          animate-pulse rounded-xl
          border border-border
          bg-surface p-4 sm:p-5
        ">

          <div className="mb-4 h-6 w-40 rounded bg-gray-200" />

          <div className="mb-2 h-3 w-full rounded bg-gray-100" />

          <div className="mb-2 h-3 w-3/4 rounded bg-gray-100" />

          <div className="h-3 w-1/2 rounded bg-gray-100" />

          <p className="mt-4 text-center text-xs text-gray-500">

            Loading program details...

          </p>

        </div>

      </div>

    </section>
  );
}

// ==========================================
// PROGRAM DETAILS CONTENT
// ==========================================

async function ProgramDetailsContent({
  searchParams,
}: EducationDetailsPageProps) {

  const params = await searchParams;

  const programId =
    Array.isArray(params.id)
      ? params.id[0]
      : params.id;

  // Find Selected Program

  const program = educationPrograms.find(
    (item) =>
      item.id === programId &&
      item.isActive
  );

  // ========================================
  // PROGRAM NOT FOUND
  // ========================================

  if (!program) {
    return (
      <section className="bg-background py-6 sm:py-10">

        <div className="site-container">

          <div className="
            mx-auto max-w-md
            rounded-xl border border-border
            bg-surface p-5 text-center
            sm:p-6
          ">

            <div className="
              mx-auto mb-3 flex size-12
              items-center justify-center
              rounded-xl bg-primary/10
              text-primary
            ">

              <BookOpen size={25} />

            </div>

            <h1 className="
              font-serif text-xl
              font-bold text-primary
              sm:text-2xl
            ">

              Program Not Found

            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-600">

              Please select an available educational
              program to view its details.

            </p>

            <Link
              href="/education"
              className="
                mt-4 inline-flex min-h-10
                items-center justify-center
                gap-2 rounded-lg bg-primary
                px-4 py-2 text-xs
                font-semibold text-white
                hover:bg-primary-dark
                sm:text-sm
              "
            >

              <ArrowLeft size={16} />

              View All Programs

            </Link>

          </div>

        </div>

      </section>
    );
  }

  const Icon =
    programIcons[program.icon] ?? BookOpen;

  // ========================================
  // RELATED PROGRAMS
  // ========================================

  const relatedPrograms = educationPrograms
    .filter(
      (item) =>
        item.isActive &&
        item.id !== program.id &&
        item.category === program.category
    )
    .sort(
      (a, b) =>
        a.displayOrder - b.displayOrder
    )
    .slice(0, 3);

  // ========================================
  // ADMISSION LINK
  // ========================================

  const admissionHref =
    program.admissionOpen
      ? `/admissions/apply?program=${encodeURIComponent(
          program.id
        )}`
      : `/admissions/enquiry?program=${encodeURIComponent(
          program.id
        )}`;

  // ========================================
  // SIDEBAR INFORMATION
  // ========================================

  const programInformation = [
    {
      id: "category",
      label: "Program Category",
      value: program.category,
      icon: BookOpen,
      valueClass: "text-primary",
    },
    {
      id: "duration",
      label: "Course Duration",
      value:
        program.duration ||
        "Contact Madarsa Office",
      icon: Clock3,
      valueClass: "text-primary",
    },
    {
      id: "eligibility",
      label: "Eligibility",
      value:
        program.eligibility ||
        "Contact Madarsa Office",
      icon: UserCheck,
      valueClass: "text-primary",
    },
    {
      id: "admission",
      label: "Admission",
      value: program.admissionOpen
        ? "Admission Open"
        : "Enquiry Available",
      icon: GraduationCap,
      valueClass: program.admissionOpen
        ? "text-green-700"
        : "text-primary",
    },
  ];

  return (
    <>

      {/* ==================================
          PROGRAM HERO
      ================================== */}

      <section className="
        relative isolate overflow-hidden
        bg-primary-dark
      ">

        {/* Background Pattern */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            bg-[url('/images/banners/islamic-corner-pattern.png')]
            bg-right-top bg-no-repeat
            opacity-20
          "
        />

        <div className="
          site-container relative
          py-5 sm:py-7 lg:py-8
        ">

          <div className="mx-auto max-w-6xl">

            {/* Breadcrumb */}

            <nav
              aria-label="Breadcrumb"
              className="
                mb-4 flex flex-wrap
                items-center gap-1.5
                text-xs
              "
            >

              <Link
                href="/"
                className="
                  flex items-center gap-1
                  text-white/80
                  hover:text-secondary
                "
              >

                <Home size={13} />

                Home

              </Link>

              <ChevronRight
                size={13}
                className="shrink-0 text-white/50"
              />

              <Link
                href="/education"
                className="text-white/80 hover:text-secondary"
              >

                Education

              </Link>

              <ChevronRight
                size={13}
                className="shrink-0 text-white/50"
              />

              <span
                aria-current="page"
                className="min-w-0 break-words text-secondary"
              >

                {program.title}

              </span>

            </nav>

            {/* Program Header */}

            <div className="
              flex items-center
              gap-3 sm:gap-4
            ">

              {/* Program Icon */}

              <div className="
                flex size-12 shrink-0
                items-center justify-center
                rounded-lg border
                border-secondary/40
                bg-white/10 text-secondary
                sm:size-14 lg:size-16
              ">

                <Icon size={27} />

              </div>

              {/* Program Titles */}

              <div className="min-w-0">

                <p className="
                  mb-1 text-[10px]
                  font-semibold uppercase
                  tracking-wider text-secondary
                  sm:text-xs
                ">

                  {program.category}

                </p>

                <h1 className="
                  break-words font-serif
                  text-xl font-bold
                  leading-tight text-white
                  sm:text-2xl lg:text-3xl
                ">

                  {program.title}

                </h1>

                {program.urduTitle && (

                  <p
                    lang="ur"
                    dir="rtl"
                    className="
                      mt-1.5 w-fit max-w-full
                      break-words text-lg
                      leading-relaxed
                      text-secondary-light
                      sm:text-xl
                    "
                  >

                    {program.urduTitle}

                  </p>

                )}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================
          PROGRAM CONTENT
      ================================== */}

      <section className="bg-background py-5 sm:py-7 lg:py-8">

        <div className="site-container">

          <div className="mx-auto max-w-6xl">

            <div className="
              grid items-start gap-4
              lg:grid-cols-[minmax(0,1fr)_290px]
              xl:grid-cols-[minmax(0,1fr)_320px]
              lg:gap-5
            ">

              {/* ==================================
                  MAIN CONTENT
              ================================== */}

              <div className="min-w-0 space-y-3 sm:space-y-4">

                {/* About Program */}

                <article className="
                  rounded-xl border border-border
                  bg-surface p-4 sm:p-5
                ">

                  <h2 className="
                    font-serif text-lg
                    font-bold text-primary
                    sm:text-xl
                  ">

                    About This Program

                  </h2>

                  <div className="mt-2 h-0.5 w-10 rounded-full bg-secondary" />

                  <p className="
                    mt-3 break-words
                    text-sm leading-6
                    text-gray-600
                  ">

                    {program.description}

                  </p>

                </article>

                {/* ==================================
                    SUBJECTS & CURRICULUM
                ================================== */}

                <article className="
                  rounded-xl border border-border
                  bg-surface p-4 sm:p-5
                ">

                  <div className="flex items-center gap-2.5">

                    <div className="
                      flex size-9 shrink-0
                      items-center justify-center
                      rounded-lg bg-primary/10
                      text-primary sm:size-10
                    ">

                      <BookOpen size={20} />

                    </div>

                    <h2 className="
                      font-serif text-lg
                      font-bold text-primary
                      sm:text-xl
                    ">

                      Subjects & Curriculum

                    </h2>

                  </div>

                  {program.subjects.length > 0 ? (

                    <ul className="
                      mt-4 grid grid-cols-1
                      gap-2
                      min-[480px]:grid-cols-2
                      sm:gap-2.5
                    ">

                      {program.subjects.map((subject) => (

                        <li
                          key={subject}
                          className="
                            flex min-w-0 items-start
                            gap-2 rounded-lg
                            bg-[#f7f5ec] p-2.5
                            sm:p-3
                          "
                        >

                          <CircleCheck
                            size={16}
                            className="mt-0.5 shrink-0 text-primary"
                          />

                          <span className="
                            min-w-0 break-words
                            text-xs font-medium
                            leading-5 text-primary
                            sm:text-sm
                          ">

                            {subject}

                          </span>

                        </li>

                      ))}

                    </ul>

                  ) : (

                    <p className="mt-3 text-xs leading-6 text-gray-500 sm:text-sm">

                      Please contact the madarsa office
                      for curriculum information.

                    </p>

                  )}

                </article>

                {/* ==================================
                    ADMISSION NOTICE
                ================================== */}

                <div className="
                  flex items-start gap-2.5
                  rounded-xl border
                  border-secondary/25
                  bg-[#fcf5e1] p-3
                  sm:p-4
                ">

                  <Info
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                  />

                  <div className="min-w-0">

                    <h3 className="
                      text-sm font-semibold
                      text-primary
                    ">

                      Admission Information

                    </h3>

                    <p className="
                      mt-1.5 text-xs leading-6
                      text-gray-600
                      sm:text-sm
                    ">

                      Please confirm course availability,
                      eligibility and admission
                      requirements with the madarsa office.

                    </p>

                  </div>

                </div>

              </div>

              {/* ==================================
                  PROGRAM INFORMATION SIDEBAR
              ================================== */}

              <aside className="
                min-w-0 lg:sticky
                lg:top-32
              ">

                <div className="
                  overflow-hidden rounded-xl
                  border border-border
                  bg-surface shadow-sm
                ">

                  {/* Sidebar Heading */}

                  <div className="bg-primary px-4 py-3">

                    <h2 className="
                      font-serif text-lg
                      font-bold text-white
                    ">

                      Program Information

                    </h2>

                  </div>

                  <div className="p-3 sm:p-4">

                    {/* Program Details */}

                    <dl className="divide-y divide-border">

                      {programInformation.map((item) => {

                        const ItemIcon = item.icon;

                        return (

                          <div
                            key={item.id}
                            className="
                              flex min-w-0
                              items-start gap-2.5
                              py-2.5 first:pt-0
                            "
                          >

                            <div className="
                              flex size-8 shrink-0
                              items-center justify-center
                              rounded-md bg-primary/10
                              text-primary
                            ">

                              <ItemIcon size={17} />

                            </div>

                            <div className="min-w-0 flex-1">

                              <dt className="text-[11px] text-gray-500">

                                {item.label}

                              </dt>

                              <dd className={`
                                mt-1 break-words
                                text-xs font-semibold
                                leading-5 sm:text-sm
                                ${item.valueClass}
                              `}>

                                {item.value}

                              </dd>

                            </div>

                          </div>

                        );
                      })}

                    </dl>

                    {/* ==================================
                        ADMISSION ACTIONS
                    ================================== */}

                    <div className="mt-3 grid gap-2">

                      {/* Apply / Enquiry */}

                      <Link
                        href={admissionHref}
                        className="
                          flex min-h-11 w-full
                          items-center justify-center
                          gap-2 rounded-lg
                          bg-secondary px-3 py-2
                          text-xs font-semibold
                          text-primary-dark
                          text-center
                          hover:bg-secondary-light
                          sm:text-sm
                        "
                      >

                        {program.admissionOpen
                          ? "Apply for Admission"
                          : "Admission Enquiry"}

                        <ArrowRight
                          size={16}
                          className="shrink-0"
                        />

                      </Link>

                      {/* Contact Office */}

                      <Link
                        href="/contact"
                        className="
                          flex min-h-10 w-full
                          items-center justify-center
                          gap-2 rounded-lg
                          border border-primary
                          px-3 py-2 text-xs
                          font-semibold text-primary
                          hover:bg-primary
                          hover:text-white
                          sm:text-sm
                        "
                      >

                        <Phone
                          size={16}
                          className="shrink-0"
                        />

                        Contact Office

                      </Link>

                    </div>

                  </div>

                </div>

              </aside>

            </div>

            {/* ==================================
                RELATED PROGRAMS
            ================================== */}

            {relatedPrograms.length > 0 && (

              <section className="mt-5 sm:mt-7">

                <h2 className="
                  font-serif text-xl
                  font-bold text-primary
                  sm:text-2xl
                ">

                  Related Programs

                </h2>

                <div className="mt-2 h-0.5 w-10 rounded-full bg-secondary" />

                <div className="
                  mt-4 grid grid-cols-1
                  gap-2.5
                  min-[480px]:grid-cols-2
                  lg:grid-cols-3 lg:gap-4
                ">

                  {relatedPrograms.map((item) => {

                    const RelatedIcon =
                      programIcons[item.icon] ??
                      BookOpen;

                    return (

                      <Link
                        key={item.id}
                        href={`/education/details?id=${encodeURIComponent(
                          item.id
                        )}`}
                        className="
                          group flex min-w-0
                          flex-col rounded-xl
                          border border-border
                          bg-surface p-3
                          transition-all
                          hover:border-secondary
                          hover:shadow-sm
                          sm:p-4
                        "
                      >

                        <div className="
                          mb-2.5 flex size-10
                          items-center justify-center
                          rounded-lg bg-primary/10
                          text-primary
                        ">

                          <RelatedIcon size={21} />

                        </div>

                        <h3 className="
                          break-words font-serif
                          text-base font-bold
                          leading-6 text-primary
                          sm:text-lg
                        ">

                          {item.title}

                        </h3>

                        <p className="
                          mt-1.5 flex-1
                          break-words text-xs
                          leading-6 text-gray-600
                        ">

                          {item.description}

                        </p>

                        <div className="
                          mt-3 flex items-center
                          gap-1.5 text-xs
                          font-semibold text-primary
                        ">

                          View Details

                          <ArrowRight
                            size={14}
                            className="
                              shrink-0 transition-transform
                              group-hover:translate-x-1
                            "
                          />

                        </div>

                      </Link>

                    );
                  })}

                </div>

              </section>

            )}

            {/* ==================================
                BACK TO ALL PROGRAMS
            ================================== */}

            <Link
              href="/education"
              className="
                mt-5 inline-flex items-center
                gap-1.5 text-xs
                font-semibold text-primary
                hover:text-secondary
                sm:text-sm
              "
            >

              <ArrowLeft size={16} />

              Back to All Programs

            </Link>

          </div>

        </div>

      </section>

    </>
  );
}

// ==========================================
// MAIN PAGE WITH SUSPENSE
// ==========================================

export default function EducationDetailsPage({
  searchParams,
}: EducationDetailsPageProps) {

  return (
    <Suspense fallback={<ProgramLoading />}>

      <ProgramDetailsContent
        searchParams={searchParams}
      />

    </Suspense>
  );
}