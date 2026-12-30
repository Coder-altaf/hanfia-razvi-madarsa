
import {
  Info,
  UserCheck,
  CircleCheck,
} from "lucide-react";

import {
  admissionGuidelinesData,
} from "@/data/admission-guidelines";

export default function EligibilitySection() {
  return (
    <section className="bg-background py-5 md:py-7">

      <div className="mx-auto w-full max-w-[900px] px-3 sm:px-6">

        {/* Important Information */}

        <div className="
          mb-3 flex items-start gap-2
          rounded-lg border border-secondary/30
          bg-[#fcf5e1] p-3
        ">

          <Info
            size={17}
            className="mt-0.5 shrink-0 text-primary"
          />

          <p className="text-xs leading-5 text-gray-600 sm:text-sm">
            {admissionGuidelinesData.notice}
          </p>

        </div>

        {/* Eligibility Card */}

        <div className="rounded-xl border border-border bg-surface p-3 sm:p-4">

          <div className="mb-3 flex items-center gap-2.5">

            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

              <UserCheck size={21} />

            </div>

            <h2 className="font-serif text-lg font-bold text-primary md:text-xl">
              Eligibility Criteria
            </h2>

          </div>

          {/* Criteria Grid */}

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">

            {admissionGuidelinesData.eligibility.map((item) => (

              <article
                key={item.id}
                className="flex min-w-0 items-start gap-2 rounded-lg bg-[#f7f5ec] p-3"
              >

                <CircleCheck
                  size={16}
                  className="mt-0.5 shrink-0 text-primary"
                />

                <div className="min-w-0 flex-1">

                  <h3 className="break-words text-sm font-semibold text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-1 break-words text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                    {item.description}
                  </p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
