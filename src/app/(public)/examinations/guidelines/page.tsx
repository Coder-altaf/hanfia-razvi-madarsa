import type { Metadata } from "next";

import Link from "next/link";

import {
  CircleCheck,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

import ExamHero from "@/features/examinations/components/ExamHero";

import {
  examGuidelines,
} from "@/data/examinations";

export const metadata: Metadata = {
  title: "Exam Guidelines | MAKTAB HANFIA RAZWIA",
  description:
    "Important examination guidelines and student instructions.",
};

export default function ExamGuidelinesPage() {
  return (
    <>

      <ExamHero
        title="Examination Guidelines"
        description="Important instructions for students appearing in examinations."
      />

      <section className="bg-background py-5 sm:py-7">

        <div className="site-container">

          <div className="
            mx-auto max-w-4xl
            rounded-xl border border-border
            bg-surface p-4 sm:p-5
          ">

            <div className="mb-4 flex items-center gap-3">

              <div className="
                flex size-10 shrink-0
                items-center justify-center
                rounded-lg bg-primary/10
                text-primary
              ">
                <ShieldCheck size={23} />
              </div>

              <h2 className="font-serif text-lg font-bold text-primary sm:text-xl">
                Important Instructions
              </h2>

            </div>

            <ul className="divide-y divide-border">

              {examGuidelines.map((instruction) => (

                <li
                  key={instruction}
                  className="flex items-start gap-2.5 py-3"
                >

                  <CircleCheck
                    size={17}
                    className="mt-0.5 shrink-0 text-primary"
                  />

                  <p className="text-xs leading-6 text-gray-600 sm:text-sm">
                    {instruction}
                  </p>

                </li>

              ))}

            </ul>

            <div className="
              mt-3 rounded-lg
              bg-primary/5 p-3
            ">

              <p className="text-xs leading-5 text-gray-600">
                Confirm the final examination rules
                with the madarsa office.
              </p>

              <Link
                href="/contact"
                className="
                  mt-3 inline-flex items-center
                  gap-2 rounded-lg bg-primary
                  px-3 py-2 text-xs
                  font-semibold text-white
                  hover:bg-primary-dark
                "
              >
                <MessageCircle size={16} />

                Contact Office
              </Link>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}