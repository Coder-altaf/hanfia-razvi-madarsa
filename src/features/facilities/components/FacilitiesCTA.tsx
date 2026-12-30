import Link from "next/link";

import {
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export default function FacilitiesCTA() {
  return (
    <section className="bg-background pb-5 md:pb-7">

      <div
        className="
          mx-auto w-full max-w-[1200px]
          px-3 sm:px-6
        "
      >

        <div
          className="
            flex flex-col
            items-start justify-between
            gap-4 rounded-xl
            bg-primary-dark
            p-4 text-white
            sm:p-5
            md:flex-row
            md:items-center
          "
        >

          {/* ==================================
              CTA INFORMATION
          ================================== */}

          <div className="flex items-start gap-3">

            <div
              className="
                flex size-10 shrink-0
                items-center justify-center
                rounded-lg
                bg-white/10
                text-secondary
              "
            >

              <MessageCircle size={22} />

            </div>

            <div className="min-w-0">

              <h2
                className="
                  font-serif text-lg
                  font-bold leading-tight
                  text-white
                  sm:text-xl
                "
              >

                Have Questions About Our Facilities?

              </h2>

              <p
                className="
                  mt-1.5 max-w-lg
                  text-xs leading-5
                  text-white/80
                  sm:text-sm
                "
              >

                Contact the madarsa office for more
                information about available facilities.

              </p>

            </div>

          </div>

          {/* ==================================
              CTA BUTTON
          ================================== */}

          <Link
            href="/admissions/enquiry"
            className="
              inline-flex min-h-10 w-full
              shrink-0 items-center
              justify-center gap-2
              rounded-lg bg-secondary
              px-4 py-2 text-xs
              font-semibold text-primary-dark
              transition-colors
              hover:bg-secondary-light
              sm:w-auto sm:text-sm
            "
          >

            <MessageCircle size={16} />

            Send Enquiry

            <ArrowRight size={15} />

          </Link>

        </div>

      </div>

    </section>
  );
}