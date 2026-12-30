
import {
  ChevronDown,
  CircleHelp,
} from "lucide-react";

import {
  admissionGuidelinesData,
} from "@/data/admission-guidelines";

export default function AdmissionFAQ() {
  return (
    <section className="bg-background py-5 md:py-7">

      <div className="mx-auto w-full max-w-[900px] px-3 sm:px-6">

        {/* Section Heading */}

        <div className="mb-4 text-center">

          <div className="mb-2 flex justify-center text-primary">
            <CircleHelp size={24} />
          </div>

          <h2 className="font-serif text-xl font-bold text-primary md:text-2xl">
            Frequently Asked Questions
          </h2>

          <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

        </div>

        {/* FAQ Accordion */}

        <div className="space-y-2">

          {admissionGuidelinesData.faqs.map((faq) => (

            <details
              key={faq.id}
              className="
                group overflow-hidden
                rounded-lg border border-border
                bg-surface
                open:border-secondary/40
              "
            >

              <summary
                className="
                  flex cursor-pointer list-none
                  items-center justify-between
                  gap-3 px-3 py-3
                  text-sm font-semibold text-primary
                  sm:px-4
                  [&::-webkit-details-marker]:hidden
                "
              >

                <span className="min-w-0">
                  {faq.question}
                </span>

                <ChevronDown
                  size={17}
                  className="
                    shrink-0 transition-transform
                    group-open:rotate-180
                  "
                />

              </summary>

              <div className="border-t border-border px-3 py-3 sm:px-4">

                <p className="text-xs leading-6 text-gray-600 sm:text-sm">
                  {faq.answer}
                </p>

              </div>

            </details>

          ))}

        </div>

      </div>

    </section>
  );
}
