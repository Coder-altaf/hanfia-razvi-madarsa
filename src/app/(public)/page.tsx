import type { Metadata } from "next";

import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  GraduationCap,
  ClipboardCheck,
  Bell,
  Images,
  BookOpen,
  Library,
  School,
  HeartHandshake,
  Phone,
  CalendarDays,
} from "lucide-react";

import HeroSection from "@/features/home/components/HeroSection";

import { notices } from "@/data/notices";

// ==========================================
// METADATA
// ==========================================

export const metadata: Metadata = {
  title: "MAKTAB HANFIA RAZWIA",

  description:
    "Explore admissions, education, facilities, notices, results and institutional activities at MAKTAB HANFIA RAZWIA.",
};

// ==========================================
// QUICK LINKS
// ==========================================

const quickLinks = [
  {
    title: "Online Admission",
    description: "Apply for admission",
    icon: GraduationCap,
    href: "/admissions/apply",
  },
  {
    title: "Examination Results",
    description: "Check examination results",
    icon: ClipboardCheck,
    href: "/results",
  },
  {
    title: "Latest Notices",
    description: "Important announcements",
    icon: Bell,
    href: "/notices",
  },
  {
    title: "Photo Gallery",
    description: "Explore our madarsa",
    icon: Images,
    href: "/gallery/photos",
  },
];

// ==========================================
// EDUCATION
// ==========================================

const educationItems = [
  {
    title: "Quran Education",

    description:
      "Explore Quran learning and religious education.",

    icon: BookOpen,
  },
  {
    title: "Islamic Studies",

    description:
      "Explore Islamic knowledge and moral education.",

    icon: Library,
  },
  {
    title: "General Education",

    description:
      "Learn about educational subjects and student development.",

    icon: GraduationCap,
  },
];

// ==========================================
// FACILITIES
// ==========================================

const facilities = [
  {
    title: "Classrooms",
    image: "/images/facilities/classrooms.webp",
  },
  {
    title: "Library",
    image: "/images/facilities/library.webp",
  },
  {
    title: "Hostel",
    image: "/images/facilities/hostel.webp",
  },
  {
    title: "Prayer Hall",
    image: "/images/facilities/prayer-hall.webp",
  },
];

// ==========================================
// GALLERY
// ==========================================

const gallery = [
  {
    title: "Madarsa Campus",
    image: "/images/facilities/campus.webp",
  },
  {
    title: "Educational Activities",
    image: "/images/facilities/classrooms.webp",
  },
  {
    title: "Quran Competition",
    image: "/images/events/quran-competition.webp",
  },
  {
    title: "Annual Jalsa",
    image: "/images/events/annual-jalsa.webp",
  },
];

// ==========================================
// HOME PAGE
// ==========================================

export default function HomePage() {
  const latestNotices = notices
    .filter((notice) => notice.isActive)
    .slice(0, 3);

  return (
    <>

      {/* ==================================
          01. HERO BANNER
      ================================== */}

      <HeroSection />

      {/* ==================================
          02. QUICK LINKS
      ================================== */}

      <section className="border-b border-border bg-background py-5">

        <div className="site-container">

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="
                    group flex min-w-0 flex-col gap-3
                    rounded-xl border border-border
                    bg-surface p-3 transition
                    hover:border-secondary
                    hover:shadow-sm
                    sm:flex-row sm:items-center
                    sm:p-4
                  "
                >

                  <div className="
                    flex size-10 shrink-0
                    items-center justify-center
                    rounded-lg bg-primary/10
                    text-primary
                    group-hover:bg-primary
                    group-hover:text-white
                    transition-colors
                  ">
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h2 className="text-sm font-semibold text-primary">
                      {item.title}
                    </h2>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {item.description}
                    </p>

                  </div>

                  <ArrowRight
                    size={15}
                    className="
                      hidden shrink-0 text-primary
                      transition-transform
                      group-hover:translate-x-1
                      xl:block
                    "
                  />

                </Link>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==================================
          03. ABOUT MADARSA
      ================================== */}

      <section className="bg-surface py-8 md:py-10">

        <div className="site-container">

          <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-8">

            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border">

              <Image
                src="/images/facilities/campus.webp"
                alt="Illustration of Maktab Hanfia Razwia campus"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />

            </div>

            <div>

              <p className="text-xs font-semibold tracking-wider text-primary">
                ABOUT OUR MADARSA
              </p>

              <h2 className="
                mt-2 font-serif text-2xl
                font-bold leading-tight
                text-primary md:text-3xl
              ">
                Education with Faith,
                Knowledge and Character
              </h2>

              <div className="mt-3 h-0.5 w-12 bg-secondary" />

              <p className="mt-4 text-sm leading-7 text-gray-600">

                MAKTAB HANFIA RAZWIA aims to
                promote Islamic knowledge,
                education, moral values and
                responsible character development.

              </p>

              <p className="mt-2 text-sm leading-7 text-gray-600">

                Discover our educational programs,
                institutional history, teachers
                and learning environment.

              </p>

              <div className="mt-5 flex flex-wrap gap-3">

                <Link
                  href="/about"
                  className="
                    inline-flex items-center
                    justify-center gap-2
                    rounded-lg bg-primary
                    px-4 py-2.5 text-sm
                    font-semibold text-white
                    hover:bg-primary-dark
                  "
                >
                  Read More
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/about/history"
                  className="
                    inline-flex items-center
                    justify-center rounded-lg
                    border border-primary
                    px-4 py-2.5 text-sm
                    font-semibold text-primary
                  "
                >
                  Our History
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================
          04. EDUCATION
      ================================== */}

      <section className="bg-background py-8 md:py-10">

        <div className="site-container">

          <div className="mb-6 text-center">

            <h2 className="font-serif text-2xl font-bold text-primary md:text-3xl">
              Our Education
            </h2>

            <div className="mx-auto mt-3 h-0.5 w-12 bg-secondary" />

            <p className="mt-3 text-sm text-gray-500">
              Explore educational programs and learning opportunities.
            </p>

          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {educationItems.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="
                    rounded-xl border
                    border-border bg-surface
                    p-4 transition
                    hover:border-secondary
                    hover:shadow-sm
                  "
                >

                  <div className="mb-3 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">

                    <Icon size={24} />

                  </div>

                  <h3 className="font-semibold text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>

                  <Link
                    href="/education"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
                  >
                    Explore Education
                    <ArrowRight size={14} />
                  </Link>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==================================
          05. NOTICES AND EVENTS
      ================================== */}

      <section className="bg-surface py-8 md:py-10">

        <div className="site-container">

          <div className="grid items-start gap-5 lg:grid-cols-2">

            {/* Notices */}

            <div className="rounded-xl border border-border bg-surface p-4 sm:p-5">

              <div className="mb-4 flex items-center justify-between gap-3">

                <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-primary">

                  <Bell size={20} />

                  Latest Notices

                </h2>

                <Link
                  href="/notices"
                  className="shrink-0 text-xs font-semibold text-primary hover:underline"
                >
                  View All
                </Link>

              </div>

              <div className="divide-y divide-gray-100">

                {latestNotices.length === 0 && (
                  <p className="py-5 text-center text-sm text-gray-500">
                    No notices available.
                  </p>
                )}

                {latestNotices.map((notice) => (

                  <Link
                    key={notice.id}
                    href={`/notices/details?id=${encodeURIComponent(
                      notice.id
                    )}`}
                    className="group flex items-start gap-3 py-3"
                  >

                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary/15 text-primary">

                      <Bell size={17} />

                    </div>

                    <div className="min-w-0 flex-1">

                      <h3 className="text-sm font-semibold text-primary group-hover:underline">

                        {notice.title}

                      </h3>

                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-gray-500">

                        {notice.description}

                      </p>

                      {notice.isDemo && (
                        <span className="mt-1 inline-block rounded bg-secondary/15 px-2 py-0.5 text-[10px] text-primary">
                          Sample Notice
                        </span>
                      )}

                    </div>

                    <ArrowRight
                      size={15}
                      className="mt-2 shrink-0 text-primary"
                    />

                  </Link>

                ))}

              </div>

            </div>

            {/* Events */}

            <div className="rounded-xl border border-border bg-surface p-4 sm:p-5">

              <div className="mb-4 flex items-center justify-between gap-3">

                <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-primary">

                  <CalendarDays size={20} />

                  Events & Jalsa

                </h2>

                <Link
                  href="/events"
                  className="shrink-0 text-xs font-semibold text-primary hover:underline"
                >
                  View All
                </Link>

              </div>

              <Link
                href="/events"
                className="group block"
              >

                <div className="relative h-[180px] overflow-hidden rounded-lg sm:h-[210px]">

                  <Image
                    src="/images/events/annual-jalsa.webp"
                    alt="Illustrative madrasa Jalsa program"
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                </div>

                <h3 className="mt-3 font-semibold text-primary">

                  Institutional Programs

                </h3>

                <p className="mt-1 text-sm text-gray-500">

                  Explore Jalsa, competitions
                  and educational activities.

                </p>

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================
          06. FACILITIES
      ================================== */}

      <section className="bg-background py-8 md:py-10">

        <div className="site-container">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <div>
              <h2 className="font-serif text-2xl font-bold text-primary md:text-3xl">

                Our Facilities

              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Explore the educational environment.
              </p>
            </div>

            <Link
              href="/facilities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              View All Facilities
              <ArrowRight size={15} />
            </Link>

          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

            {facilities.map((facility) => (

              <Link
                key={facility.title}
                href="/facilities"
                className="group overflow-hidden rounded-xl border border-border bg-surface"
              >

                <div className="relative aspect-[4/3] overflow-hidden">

                  <Image
                    src={facility.image}
                    alt={`${facility.title} illustration`}
                    fill
                    sizes="(max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                </div>

                <div className="flex items-center justify-between gap-2 p-3">

                  <h3 className="text-sm font-semibold text-primary">
                    {facility.title}
                  </h3>

                  <ArrowRight
                    size={15}
                    className="shrink-0 text-primary"
                  />

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>

      {/* ==================================
          07. PHOTO GALLERY
      ================================== */}

      <section className="bg-surface py-8 md:py-10">

        <div className="site-container">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <h2 className="font-serif text-2xl font-bold text-primary md:text-3xl">

              Photo Gallery

            </h2>

            <Link
              href="/gallery/photos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              View Gallery
              <ArrowRight size={15} />
            </Link>

          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

            {gallery.map((item) => (

              <Link
                key={item.title}
                href="/gallery/photos"
                className="group relative aspect-[4/3] overflow-hidden rounded-xl"
              >

                <Image
                  src={item.image}
                  alt={`${item.title} gallery illustration`}
                  fill
                  sizes="(max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <h3 className="absolute inset-x-0 bottom-0 p-3 text-xs font-semibold text-white sm:text-sm">

                  {item.title}

                </h3>

              </Link>

            ))}

          </div>

          <p className="mt-3 text-xs text-gray-500">
            Gallery previews include illustrative images.
          </p>

        </div>

      </section>

      {/* ==================================
          08. DONATION AND ADMISSION CTA
      ================================== */}

      <section className="bg-background py-6 md:py-8">

        <div className="site-container">

          <div className="grid gap-3 lg:grid-cols-2">

            {/* Donation */}

            <div className="rounded-xl bg-primary-dark p-5 text-white sm:p-6">

              <HeartHandshake
                size={32}
                className="text-secondary"
              />

              <h2 className="mt-3 font-serif text-2xl font-bold">

                Support Our Madarsa

              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-200">

                Support education, student welfare
                and institutional development.

              </p>

              <Link
                href="/donations"
                className="
                  mt-5 inline-flex items-center gap-2
                  rounded-lg bg-secondary px-4 py-2.5
                  text-sm font-semibold text-primary-dark
                "
              >
                Donation Enquiry
                <ArrowRight size={15} />
              </Link>

            </div>

            {/* Admission */}

            <div className="rounded-xl border border-secondary/40 bg-secondary/10 p-5 sm:p-6">

              <School
                size={32}
                className="text-primary"
              />

              <h2 className="mt-3 font-serif text-2xl font-bold text-primary">

                Begin Your Learning Journey

              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">

                Explore admission requirements
                and contact our office for further information.

              </p>

              <div className="mt-5 flex flex-wrap gap-3">

                <Link
                  href="/admissions/apply"
                  className="
                    inline-flex items-center gap-2
                    rounded-lg bg-primary px-4 py-2.5
                    text-sm font-semibold text-white
                  "
                >
                  Apply Online
                  <ArrowRight size={15} />
                </Link>

                <Link
                  href="/contact"
                  className="
                    inline-flex items-center gap-2
                    rounded-lg border border-primary
                    px-4 py-2.5 text-sm
                    font-semibold text-primary
                  "
                >
                  <Phone size={15} />
                  Contact Us
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}