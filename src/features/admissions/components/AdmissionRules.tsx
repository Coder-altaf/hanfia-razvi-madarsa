
import {
  ShieldCheck,
  CircleCheck,
} from "lucide-react";

import {
  admissionGuidelinesData,
} from "@/data/admission-guidelines";

export default function AdmissionRules() {
  return (
    <section className="bg-[#f7f5ec] py-5 md:py-7">

      <div className="mx-auto w-full max-w-[900px] px-3 sm:px-6">

        <div className="rounded-xl border border-border bg-white p-3 sm:p-4">

          {/* Section Heading */}

          <div className="mb-3 flex items-center gap-2.5">

            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

              <ShieldCheck size={21} />

            </div>

            <h2 className="font-serif text-lg font-bold text-primary md:text-xl">
              Important Admission Instructions
            </h2>

          </div>

          {/* Instructions */}

          <ul className="divide-y divide-border">

            {admissionGuidelinesData.instructions.map(
              (instruction, index) => (

                <li
                  key={index}
                  className="flex items-start gap-2 py-2.5 first:pt-0 last:pb-0"
                >

                  <CircleCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-primary"
                  />

                  <p className="min-w-0 break-words text-xs leading-6 text-gray-600 sm:text-sm">
                    {instruction}
                  </p>

                </li>

              )
            )}

          </ul>

        </div>

      </div>

    </section>
  );
}
