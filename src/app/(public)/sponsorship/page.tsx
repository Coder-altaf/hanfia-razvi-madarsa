import type { Metadata } from "next";

import Link from "next/link";

import {
  GraduationCap,
  Utensils,
  House,
  HandHeart,
  CircleCheck,
  ChevronDown,
  Phone,
  HeartHandshake,
  Info,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import appConfig from "@/config/app.config";

import {
  sponsorshipPlans,
  sponsorshipFAQs,
  type SponsorshipCategory,
} from "@/data/sponsorship";

import SponsorshipHero from "@/features/sponsorship/components/SponsorshipHero";

import SponsorshipForm from "@/features/sponsorship/components/SponsorshipForm";

// ==========================================
// METADATA
// ==========================================

export const metadata: Metadata = {

  title:
    "Student Sponsorship | MAKTAB HANFIA RAZWIA",

  description:
    "Enquire about supporting student education, meals, accommodation and welfare.",

};

// ==========================================
// ICONS
// ==========================================

const sponsorshipIcons: Record<
  SponsorshipCategory,
  LucideIcon
> = {

  education: GraduationCap,

  food: Utensils,

  hostel: House,

  general: HandHeart,

};

// ==========================================
// MAIN PAGE
// ==========================================

export default function SponsorshipPage() {

  return (
    <>

      <SponsorshipHero />

      <section className="bg-background py-5 sm:py-7 lg:py-8">

        <div className="site-container">

          <div className="mx-auto max-w-[1100px]">

            {/* Section Heading */}

            <div className="mb-4 text-center">

              <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl">

                Sponsorship Opportunities

              </h2>

              <div className="mx-auto mt-2 h-0.5 w-10 bg-secondary" />

              <p className="mt-2 text-xs text-gray-500 sm:text-sm">

                Explore ways to support student welfare.

              </p>

            </div>

            {/* Sponsorship Plans */}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

              {sponsorshipPlans.map((plan) => {

                const Icon = sponsorshipIcons[plan.id];

                return (

                  <article
                    key={plan.id}
                    className="rounded-xl border border-border bg-surface p-3 hover:border-secondary/50 sm:p-4"
                  >

                    <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">

                      <Icon size={22} />

                    </div>

                    <h3 className="font-serif text-base font-bold text-primary">

                      {plan.title}

                    </h3>

                    <p className="mt-2 text-xs leading-5 text-gray-600">

                      {plan.description}

                    </p>

                    <ul className="mt-3 space-y-2 border-t border-border pt-3">

                      {plan.benefits.map((benefit) => (

                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-xs text-gray-600"
                        >

                          <CircleCheck
                            size={15}
                            className="mt-0.5 shrink-0 text-primary"
                          />

                          {benefit}

                        </li>

                      ))}

                    </ul>

                  </article>

                );

              })}

            </div>

            {/* Main Grid */}

            <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">

              {/* Sponsorship Form */}

              <SponsorshipForm
                whatsapp={appConfig.contact.whatsapp || ""}
              />

              {/* Sidebar */}

              <aside className="space-y-4">

                {/* How It Works */}

                <section className="rounded-xl border border-border bg-surface p-4">

                  <h2 className="mb-4 font-serif text-lg font-bold text-primary">

                    How Sponsorship Works

                  </h2>

                  <ol className="space-y-3">

                    {[
                      {
                        title: "Choose Sponsorship",
                        description:
                          "Select the category you wish to support.",
                      },
                      {
                        title: "Enter Contribution",
                        description:
                          "Choose your preferred amount and duration.",
                      },
                      {
                        title: "Contact Madarsa",
                        description:
                          "Send an enquiry to confirm the details.",
                      },
                      {
                        title: "Receive Confirmation",
                        description:
                          "The office confirms applicable sponsorship arrangements.",
                      },
                    ].map((step, index) => (

                      <li
                        key={step.title}
                        className="flex items-start gap-3"
                      >

                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">

                          {index + 1}

                        </div>

                        <div>

                          <h3 className="text-sm font-semibold text-primary">

                            {step.title}

                          </h3>

                          <p className="mt-1 text-xs leading-5 text-gray-500">

                            {step.description}

                          </p>

                        </div>

                      </li>

                    ))}

                  </ol>

                </section>

                {/* Important Information */}

                <div className="flex items-start gap-2.5 rounded-xl border border-secondary/20 bg-[#fcf5e1] p-3">

                  <Info
                    size={19}
                    className="shrink-0 text-primary"
                  />

                  <div>

                    <h3 className="text-sm font-semibold text-primary">

                      Important Information

                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-600">

                      Student availability, sponsorship
                      requirements and contribution amounts
                      must be confirmed by the institution.
                      Student personal information is not
                      displayed publicly.

                    </p>

                  </div>

                </div>

                {/* Contact */}

                <section className="rounded-xl bg-primary-dark p-4">

                  <HeartHandshake
                    size={24}
                    className="mb-2 text-secondary"
                  />

                  <h3 className="font-serif text-lg font-bold text-white">

                    Need Assistance?

                  </h3>

                  <p className="mt-2 text-xs leading-5 text-white/75">

                    Contact the madarsa office for
                    sponsorship and donation information.

                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">

                    <Link
                      href="/contact"
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-secondary px-3 py-2 text-xs font-semibold text-primary-dark"
                    >

                      <Phone size={15} />

                      Contact Office

                    </Link>

                    <Link
                      href="/donations"
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/30 px-3 py-2 text-xs font-semibold text-white"
                    >

                      <HandHeart size={15} />

                      Donate Now

                    </Link>

                  </div>

                </section>

              </aside>

            </div>

            {/* FAQ */}

            <section className="mt-6">

              <h2 className="mb-4 text-center font-serif text-xl font-bold text-primary sm:text-2xl">

                Frequently Asked Questions

              </h2>

              <div className="mx-auto max-w-3xl space-y-2">

                {sponsorshipFAQs.map((faq) => (

                  <details
                    key={faq.id}
                    className="group rounded-xl border border-border bg-surface"
                  >

                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-3 text-sm font-semibold text-primary [&::-webkit-details-marker]:hidden">

                      {faq.question}

                      <ChevronDown
                        size={17}
                        className="shrink-0 transition-transform group-open:rotate-180"
                      />

                    </summary>

                    <p className="border-t border-border px-3 py-3 text-xs leading-6 text-gray-600 sm:text-sm">

                      {faq.answer}

                    </p>

                  </details>

                ))}

              </div>

            </section>

          </div>

        </div>

      </section>

    </>
  );
}