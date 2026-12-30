import {
  BookOpen,
  UserCheck,
  FilePenLine,
  ClipboardCheck,
  GraduationCap,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { admissionData } from "@/data/admissions";

const processIcons: Record<string, LucideIcon> = {
  BookOpen,
  UserCheck,
  FilePenLine,
  ClipboardCheck,
  GraduationCap,
};

export default function AdmissionProcess() {
  return (
    <section className="bg-background py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        <div className="mb-5 text-center">

          <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl">
            Admission Process
          </h2>

          <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

          <p className="mt-2 text-xs leading-5 text-gray-600 sm:text-sm">
            A step-by-step guide to the admission process.
          </p>

        </div>

        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">

          {admissionData.process.map((step) => {

            const Icon = processIcons[step.icon] ?? BookOpen;

            return (
              <li
                key={step.id}
                className="flex items-start gap-3 rounded-xl border border-border bg-surface p-3 transition-shadow hover:shadow-sm sm:p-4 xl:block xl:text-center"
              >

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary xl:mx-auto xl:mb-3 xl:size-11">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">

                  <span className="text-[10px] font-semibold uppercase tracking-wide text-secondary">
                    Step {String(step.id).padStart(2, "0")}
                  </span>

                  <h3 className="mt-1 font-serif text-sm font-bold text-primary sm:text-base">
                    {step.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-5 text-gray-600">
                    {step.description}
                  </p>

                </div>

              </li>
            );

          })}

        </ol>

      </div>

    </section>
  );
}
