import Link from "next/link";

import {
  Mail,
  Phone,
  MapPin,
  Bell,
  LogIn,
  GraduationCap,
  ClipboardList,
} from "lucide-react";

import appConfig from "@/config/app.config";

// ==========================================
// TOP BAR ACTION LINKS
// ==========================================

const topBarLinks = [
  {
    label: "Notices",
    href: "/notices",
    icon: Bell,
  },
  {
    label: "Exams",
    href: "/examinations",
    icon: ClipboardList,
  },
  {
    label: "Results",
    href: "/results",
    icon: GraduationCap,
  },
  {
    label: "Login",
    href: "/login",
    icon: LogIn,
  },
];

// ==========================================
// TOP BAR
// ==========================================

export default function TopBar() {
  const { contact } = appConfig;

  const phoneNumber = contact.phone.replace(/[^\d+]/g, "");

  return (
    <div className="w-full bg-primary-dark text-white">
      <div
        className="
        mx-auto flex w-full max-w-[1520px]
        min-h-8 flex-wrap items-center
        justify-center gap-x-3 gap-y-1
        px-3 py-1.5
        sm:px-4 lg:justify-between
        xl:px-6
      "
      >
        {/* ==================================
            CONTACT INFORMATION
        ================================== */}

        <div
          className="
          hidden min-w-0 flex-1 items-center
          gap-3 text-[11px] lg:flex
        "
        >
          {/* Address */}

          <div className="flex min-w-0 items-center gap-1">
            <MapPin size={13} className="shrink-0 text-secondary" />

            <span
              className="truncate"
              title={contact.address || appConfig.name}
            >
              {contact.address || appConfig.name}
            </span>
          </div>

          {/* ==================================
              PHONE NUMBER
          ================================== */}

          {contact.phone && phoneNumber && (
            <a
              href={`tel:${phoneNumber}`}
              className="
                flex shrink-0 items-center
                gap-1 whitespace-nowrap
                transition-colors
                hover:text-secondary
              "
            >
              <Phone size={13} className="shrink-0 text-secondary" />

              <span>{contact.phone}</span>
            </a>
          )}

          {/* ==================================
              EMAIL
          ================================== */}

          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="
                hidden min-w-0 items-center
                gap-1 transition-colors
                hover:text-secondary
                2xl:flex
              "
            >
              <Mail size={13} className="shrink-0 text-secondary" />

              <span className="truncate" title={contact.email}>
                {contact.email}
              </span>
            </a>
          )}
        </div>

        {/* ==================================
            RIGHT ACTIONS
        ================================== */}

        <div
          className="
          flex min-w-0 flex-wrap
          items-center justify-center
          gap-x-3 gap-y-1
          text-[11px] sm:text-xs
        "
        >
          {/* ==================================
              LANGUAGE INFORMATION
          ================================== */}

          <div
            className="
              hidden items-center gap-1.5
              whitespace-nowrap
              text-white/80 sm:flex
            "
            title="Language switching will be available after translation setup"
          >
            <span className="font-medium text-white">English</span>

            <span className="text-white/30">|</span>

            <span lang="hi">हिन्दी</span>

            <span className="text-white/30">|</span>

            <span lang="ur" dir="rtl">
              اردو
            </span>
          </div>

          {/* Language Divider */}

          <div
            aria-hidden="true"
            className="
              hidden h-3.5 w-px
              bg-white/20 sm:block
            "
          />

          {/* ==================================
              NOTICES, EXAMS, RESULTS & LOGIN
          ================================== */}

          <nav
            aria-label="Quick access navigation"
            className="
              flex flex-wrap items-center
              justify-center gap-x-2
              gap-y-1 sm:gap-x-3
            "
          >
            {topBarLinks.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.href}
                  className="
                    flex shrink-0
                    items-center gap-2
                    sm:gap-3
                  "
                >
                  {/* Divider */}

                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="
                        h-3.5 w-px
                        bg-white/20
                      "
                    />
                  )}

                  {/* Navigation Link */}

                  <Link
                    href={item.href}
                    className="
                      flex min-h-7 items-center
                      gap-1 whitespace-nowrap
                      font-medium
                      transition-colors
                      hover:text-secondary
                      focus-visible:text-secondary
                    "
                  >
                    <Icon size={15} className="shrink-0 text-secondary" />

                    <span>{item.label}</span>
                  </Link>
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
