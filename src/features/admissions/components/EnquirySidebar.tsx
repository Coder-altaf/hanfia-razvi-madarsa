
import Link from "next/link";

import {
  Headset,
  BookOpen,
  ClipboardList,
  GraduationCap,
  Phone,
  ArrowUpRight,
  Mail,
} from "lucide-react";

import appConfig from "@/config/app.config";

import { admissionData } from "@/data/admissions";

const assistanceLinks = [
  {
    label: "Educational Programs",
    href: "/education",
    icon: BookOpen,
  },
  {
    label: "Admission Guidelines",
    href: "/admissions/guidelines",
    icon: ClipboardList,
  },
  {
    label: "Contact Madarsa",
    href: "/contact",
    icon: Phone,
  },
];

export default function EnquirySidebar() {

  const phone = appConfig.contact.phone || "";

  const email = appConfig.contact.email || "";

  const phoneLink = phone.replace(/[^\d+]/g, "");

  return (
    <aside className="min-w-0 space-y-3">

      {/* ==================================
          ASSISTANCE CARD
      ================================== */}

      <article className="overflow-hidden rounded-lg border border-border bg-surface">

        <div className="flex items-center gap-2 bg-primary px-3 py-3 text-white">

          <Headset
            size={19}
            className="shrink-0"
          />

          <h2 className="font-serif text-base font-bold text-white">
            Need Assistance?
          </h2>

        </div>

        <div className="p-3">

          <p className="mb-3 text-xs leading-5 text-gray-600">

            Contact the madarsa office for course information,
            admission requirements and fee-related assistance.

          </p>

          {/* Contact Information */}

          <div className="space-y-2">

            {phone && phoneLink && (

              <a
                href={`tel:${phoneLink}`}
                className="
                  flex min-h-10 items-center gap-2
                  rounded-md bg-primary/5 px-2.5 py-2
                  text-xs font-medium text-primary
                  hover:bg-primary/10
                "
              >

                <Phone
                  size={16}
                  className="shrink-0"
                />

                <span className="min-w-0 break-words">
                  {phone}
                </span>

              </a>

            )}

            {email && (

              <a
                href={`mailto:${email}`}
                className="
                  flex min-h-10 items-center gap-2
                  rounded-md bg-primary/5 px-2.5 py-2
                  text-xs font-medium text-primary
                  hover:bg-primary/10
                "
              >

                <Mail
                  size={16}
                  className="shrink-0"
                />

                <span className="min-w-0 break-all">
                  {email}
                </span>

              </a>

            )}

            {!phone && !email && (

              <Link
                href="/contact"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Visit Contact Page
              </Link>

            )}

          </div>

        </div>

      </article>

      {/* ==================================
          USEFUL LINKS
      ================================== */}

      <article className="rounded-lg border border-border bg-surface p-3">

        <h2 className="mb-2.5 font-serif text-base font-bold text-primary">
          Useful Links
        </h2>

        <div className="space-y-1.5">

          {assistanceLinks.map((item) => {

            const Icon = item.icon;

            return (

              <Link
                key={item.href}
                href={item.href}
                className="
                  flex min-h-10 items-center gap-2
                  rounded-md border border-border
                  px-2.5 py-2 text-xs font-medium
                  text-primary transition-colors
                  hover:bg-primary/5
                  hover:border-primary/30
                "
              >

                <Icon
                  size={16}
                  className="shrink-0"
                />

                <span className="min-w-0 flex-1 break-words">
                  {item.label}
                </span>

                <ArrowUpRight
                  size={13}
                  className="shrink-0"
                />

              </Link>

            );
          })}

        </div>

      </article>

      {/* ==================================
          APPLY ONLINE CARD
      ================================== */}

      {admissionData.status === "open" && (

        <article className="rounded-lg bg-primary-dark p-3.5 text-center">

          <GraduationCap
            size={26}
            className="mx-auto mb-2 text-secondary"
          />

          <h3 className="font-serif text-lg font-bold text-white">
            Ready to Apply?
          </h3>

          <p className="mt-1 text-xs leading-5 text-white/80">
            Explore the online admission form.
          </p>

          <Link
            href="/admissions/apply"
            className="
              mt-3 inline-flex min-h-10 w-full
              items-center justify-center gap-1.5
              rounded-md bg-secondary
              px-3 py-2 text-xs font-semibold
              text-primary-dark
              hover:bg-secondary-light
            "
          >
            Apply Online

            <ArrowUpRight size={14} />
          </Link>

        </article>

      )}

    </aside>
  );
}
