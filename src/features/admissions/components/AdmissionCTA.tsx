
import Link from "next/link";

import {
  Phone,
  MessageCircle,
  ClipboardList,
} from "lucide-react";

import { admissionData } from "@/data/admissions";

export default function AdmissionCTA() {
  return (
    <section className="bg-background py-4 md:py-6">

      <div className="mx-auto w-full max-w-[1100px] px-3 sm:px-6">

        <div className="relative isolate overflow-hidden rounded-xl bg-primary-dark px-4 py-5 text-center md:px-6 md:py-6">

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0
              bg-[url('/images/banners/islamic-corner-pattern.png')]
              bg-right-top bg-no-repeat opacity-20
            "
          />

          <div className="relative">

            <h2 className="font-serif text-xl font-bold text-white md:text-2xl">
              {admissionData.cta.title}
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-xs leading-6 text-white/80 sm:text-sm">
              {admissionData.cta.description}
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2">

              <Link
                href="/admissions/guidelines"
                className="
                  inline-flex min-h-10 items-center
                  justify-center gap-2 rounded-lg
                  bg-secondary px-3 py-2
                  text-xs font-semibold text-primary-dark
                  hover:bg-secondary-light sm:text-sm
                "
              >
                <ClipboardList size={16} />
                Admission Guidelines
              </Link>

              <Link
                href="/admissions/enquiry"
                className="
                  inline-flex min-h-10 items-center
                  justify-center gap-2 rounded-lg
                  border border-white/40 px-3 py-2
                  text-xs font-semibold text-white
                  hover:bg-white/10 sm:text-sm
                "
              >
                <MessageCircle size={16} />
                Send Enquiry
              </Link>

              <Link
                href="/contact"
                className="
                  inline-flex min-h-10 items-center
                  justify-center gap-2 rounded-lg
                  border border-white/40 px-3 py-2
                  text-xs font-semibold text-white
                  hover:bg-white/10 sm:text-sm
                "
              >
                <Phone size={16} />
                Contact Us
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
