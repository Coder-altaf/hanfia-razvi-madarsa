import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";

import Link from "next/link";

import {
  CalendarDays,
  IdCard,
  ClipboardList,
  BookOpen,
  ArrowRight,
  Info,
} from "lucide-react";

import ExamHero from "@/features/examinations/components/ExamHero";

import {
  examQuickLinks,
} from "@/data/examinations";

export const metadata: Metadata = {
  title: "Examinations | MAKTAB HANFIA RAZWIA",
  description:
    "View examination schedules, admit cards, results and examination guidelines.",
};

const icons: Record<string, LucideIcon> = {
  CalendarDays,
  IdCard,
  ClipboardList,
  BookOpen,
};

export default function ExaminationsPage() {
  return (
    <>

      <ExamHero
        title="Examinations"
        description="Access examination schedules, admit cards, results and important instructions."
        isOverview
      />

      <section className="bg-background py-5 sm:py-7">

        <div className="site-container">

          <div className="mx-auto max-w-6xl">

            <div className="mb-4">

              <h2 className="
                font-serif text-xl
                font-bold text-primary
                sm:text-2xl
              ">
                Examination Services
              </h2>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Select the examination service you need.
              </p>

            </div>

            {/* Quick Links */}

            <div className="
              grid grid-cols-2 gap-2.5
              sm:gap-3 lg:grid-cols-4
            ">

              {examQuickLinks.map((item) => {
                const Icon =
                  icons[item.icon] ?? BookOpen;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="
                      group flex min-w-0
                      flex-col rounded-xl
                      border border-border
                      bg-surface p-3
                      transition
                      hover:border-secondary
                      hover:shadow-sm
                      sm:p-4
                    "
                  >

                    <div className="
                      mb-3 flex size-10
                      items-center justify-center
                      rounded-lg bg-primary/10
                      text-primary
                    ">
                      <Icon size={21} />
                    </div>

                    <h3 className="
                      text-sm font-bold
                      text-primary sm:text-base
                    ">
                      {item.title}
                    </h3>

                    <p className="
                      mt-1 flex-1 text-xs
                      leading-5 text-gray-500
                    ">
                      {item.description}
                    </p>

                    <div className="
                      mt-3 flex items-center
                      gap-1 text-xs
                      font-semibold text-primary
                    ">
                      Open

                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </div>

                  </Link>
                );
              })}

            </div>

            <div className="
              mt-5 flex items-start gap-2
              rounded-lg border
              border-secondary/30
              bg-[#fcf5e1] p-3
            ">

              <Info
                size={18}
                className="shrink-0 text-primary"
              />

              <p className="text-xs leading-5 text-gray-600">
                Examination services currently use sample
                information. Confirm official schedules and
                examination requirements with the madarsa office.
              </p>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}