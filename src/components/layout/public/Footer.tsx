import Link from "next/link";

import {
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  HandHeart,
  GraduationCap,
  ExternalLink,
  MessageCircle,
} from "lucide-react";

import BrandLogo from "@/components/shared/BrandLogo";

import appConfig from "@/config/app.config";

// ==========================================
// QUICK LINKS
// ==========================================

const quickLinks = [
  {
    label: "About Madarsa",
    href: "/about",
  },
  {
    label: "Our History",
    href: "/about/history",
  },
  {
    label: "Founder",
    href: "/about/founder",
  },
  {
    label: "Management Committee",
    href: "/about/management",
  },
  {
    label: "Teachers & Staff",
    href: "/about/teachers",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
];

// ==========================================
// EDUCATION LINKS
// ==========================================

const educationLinks = [
  {
    label: "Educational Programs",
    href: "/education",
  },
  {
    label: "Student Facilities",
    href: "/facilities",
  },
  {
    label: "Events & Jalsa",
    href: "/events",
  },
  {
    label: "News & Notices",
    href: "/notices",
  },
  {
    label: "Photo Gallery",
    href: "/gallery/photos",
  },
  {
    label: "Video Gallery",
    href: "/gallery/videos",
  },
];

// ==========================================
// STUDENT SERVICES
// ==========================================

const studentLinks = [
  {
    label: "Online Admission",
    href: "/admissions/apply",
  },
  {
    label: "Admission Tracking",
    href: "/admissions/track",
  },
  {
    label: "Exam Schedule",
    href: "/examinations/schedule",
  },
  {
    label: "Download Admit Card",
    href: "/examinations/admit-card",
  },
  {
    label: "Examination Results",
    href: "/results",
  },
  {
    label: "Fee Structure",
    href: "/fees/structure",
  },
  {
    label: "Pay Fees",
    href: "/fees/pay",
  },
  {
    label: "Payment History",
    href: "/fees/history",
  },
  {
    label: "Fee Receipt",
    href: "/fees/receipt",
  },
  {
    label: "Student Login",
    href: "/login",
  },
];

// ==========================================
// LEGAL LINKS
// ==========================================

const legalLinks = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms & Conditions",
    href: "/terms",
  },
  {
    label: "FAQ",
    href: "/faq",
  },
];

// ==========================================
// DEVELOPER CONFIGURATION
// ==========================================

const developer = {
  name: "Altaf",

  portfolio:
    process.env.NEXT_PUBLIC_DEVELOPER_PORTFOLIO_URL?.trim() ||
    "https://personal-portfolio-eight-mocha-27.vercel.app/",
};

// ==========================================
// REUSABLE FOOTER LINKS
// ==========================================

interface FooterLinksProps {
  title: string;

  links: {
    label: string;
    href: string;
  }[];

  wide?: boolean;
}

function FooterLinks({
  title,
  links,
  wide = false,
}: FooterLinksProps) {
  return (
    <div className="min-w-0">

      <h3 className="
        font-serif text-sm
        font-bold text-white
        sm:text-base
      ">
        {title}
      </h3>

      <div className="mb-3 mt-2 h-0.5 w-8 rounded-full bg-secondary" />

      <ul
        className={`
          grid gap-y-2
          ${
            wide
              ? "grid-cols-2 gap-x-3 lg:grid-cols-1"
              : "grid-cols-1"
          }
        `}
      >

        {links.map((item) => (

          <li
            key={item.href}
            className="min-w-0"
          >

            <Link
              href={item.href}
              className="
                group flex items-start gap-1
                text-xs leading-5
                text-gray-300
                transition-colors
                hover:text-secondary
              "
            >

              <ChevronRight
                size={12}
                aria-hidden="true"
                className="
                  mt-1 shrink-0 text-secondary
                  transition-transform
                  group-hover:translate-x-0.5
                "
              />

              <span className="min-w-0 break-words">
                {item.label}
              </span>

            </Link>

          </li>

        ))}

      </ul>

    </div>
  );
}

// ==========================================
// MAIN FOOTER COMPONENT
// ==========================================

export default function Footer() {

  const { contact, social } = appConfig;

  // ========================================
  // COPYRIGHT CONFIGURATION
  // ========================================

  const copyrightYear =
    process.env.NEXT_PUBLIC_COPYRIGHT_YEAR?.trim() ||
    "2026";

  // ========================================
  // SOCIAL MEDIA LINKS
  // ========================================

  const socialLinks = [
    {
      label: "Facebook",
      url: social.facebook,
    },
    {
      label: "Instagram",
      url: social.instagram,
    },
    {
      label: "YouTube",
      url: social.youtube,
    },
    {
      label: "Twitter",
      url: social.twitter,
    },
    {
      label: "LinkedIn",
      url: social.linkedin,
    },
  ].filter((item) => Boolean(item.url?.trim()));

  // ========================================
  // CONTACT CONFIGURATION
  // ========================================

  const whatsappNumber =
    (contact.whatsapp || "").replace(/\D/g, "");

  const phoneNumber =
    (contact.phone || "").replace(/[^\d+]/g, "");

  const configuredMap =
    "googleMap" in social &&
    typeof social.googleMap === "string"
      ? social.googleMap.trim()
      : "";

  const directionsUrl =
    configuredMap ||
    (
      contact.address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            contact.address
          )}`
        : ""
    );

  return (
    <footer className="bg-primary-dark text-white">

      {/* Golden Top Border */}

      <div className="h-[3px] bg-secondary" />

      {/* ====================================
          MAIN FOOTER
      ==================================== */}

      <div className="
        mx-auto w-full max-w-[1440px]
        px-3 py-6
        sm:px-5 sm:py-7
        lg:px-6 lg:py-8
      ">

        <div className="
          grid grid-cols-2
          gap-x-4 gap-y-6
          sm:gap-x-5
          lg:grid-cols-3
          xl:grid-cols-[1.15fr_0.8fr_0.9fr_1fr_1.2fr]
          xl:gap-5
        ">

          {/* ==================================
              MADARSA INFORMATION
          ================================== */}

          <div className="
            col-span-2 min-w-0
            lg:col-span-1
          ">

            <BrandLogo
              dark
              showTagline
            />

            <p className="
              mt-3 text-xs
              leading-6 text-gray-300
            ">
              {appConfig.description}
            </p>

            {/* Social Media */}

            {socialLinks.length > 0 && (

              <div className="mt-4">

                <h3 className="
                  mb-2 text-xs
                  font-semibold text-white
                ">
                  Follow Us
                </h3>

                <div className="flex flex-wrap gap-1.5">

                  {socialLinks.map((item) => (

                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex items-center
                        gap-1 rounded-md
                        border border-white/15
                        bg-white/5 px-2 py-1.5
                        text-[11px] text-gray-300
                        transition-colors
                        hover:border-secondary
                        hover:text-secondary
                      "
                    >

                      {item.label}

                      <ExternalLink
                        size={11}
                        aria-hidden="true"
                        className="shrink-0"
                      />

                    </a>

                  ))}

                </div>

              </div>

            )}

          </div>

          {/* ==================================
              QUICK LINKS
          ================================== */}

          <FooterLinks
            title="Quick Links"
            links={quickLinks}
          />

          {/* ==================================
              EDUCATION & FACILITIES
          ================================== */}

          <FooterLinks
            title="Education & Facilities"
            links={educationLinks}
          />

          {/* ==================================
              STUDENT SERVICES
          ================================== */}

          <div className="
            col-span-2 min-w-0
            lg:col-span-1
          ">

            <FooterLinks
              title="Student Services"
              links={studentLinks}
              wide
            />

          </div>

          {/* ==================================
              CONTACT INFORMATION
          ================================== */}

          <div className="
            col-span-2 min-w-0
            xl:col-span-1
          ">

            <h3 className="
              font-serif text-sm
              font-bold text-white
              sm:text-base
            ">
              Contact Us
            </h3>

            <div className="mb-3 mt-2 h-0.5 w-8 rounded-full bg-secondary" />

            <ul className="space-y-2.5 text-xs text-gray-300">

              {/* Address */}

              {contact.address && (

                <li className="flex items-start gap-2">

                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-secondary"
                  />

                  <span className="min-w-0 break-words leading-5">
                    {contact.address}
                  </span>

                </li>

              )}

              {/* Phone */}

              {contact.phone && phoneNumber && (

                <li>

                  <a
                    href={`tel:${phoneNumber}`}
                    className="
                      flex items-center gap-2
                      transition-colors
                      hover:text-secondary
                    "
                  >

                    <Phone
                      size={15}
                      className="shrink-0 text-secondary"
                    />

                    <span className="min-w-0 break-words">
                      {contact.phone}
                    </span>

                  </a>

                </li>

              )}

              {/* Email */}

              {contact.email && (

                <li>

                  <a
                    href={`mailto:${contact.email}`}
                    className="
                      flex items-start gap-2
                      transition-colors
                      hover:text-secondary
                    "
                  >

                    <Mail
                      size={16}
                      className="shrink-0 text-secondary"
                    />

                    <span className="min-w-0 break-all">
                      {contact.email}
                    </span>

                  </a>

                </li>

              )}

              {/* WhatsApp */}

              {whatsappNumber && (

                <li>

                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex items-center gap-2
                      transition-colors
                      hover:text-secondary
                    "
                  >

                    <MessageCircle
                      size={16}
                      className="shrink-0 text-secondary"
                    />

                    Contact on WhatsApp

                  </a>

                </li>

              )}

              {/* Google Maps */}

              {directionsUrl && (

                <li>

                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex items-center gap-2
                      transition-colors
                      hover:text-secondary
                    "
                  >

                    <MapPin
                      size={16}
                      className="shrink-0 text-secondary"
                    />

                    Get Directions

                  </a>

                </li>

              )}

            </ul>

            {/* Contact Page */}

            <Link
              href="/contact"
              className="
                mt-3 inline-flex items-center
                gap-1.5 text-xs font-medium
                text-secondary hover:underline
              "
            >

              Contact Madarsa

              <ExternalLink size={12} />

            </Link>

            {/* ==================================
                DONATION & SPONSORSHIP
            ================================== */}

            <div className="
              mt-4 grid grid-cols-1
              gap-2 min-[380px]:grid-cols-2
              xl:grid-cols-1
            ">

              <Link
                href="/donations"
                className="
                  inline-flex min-h-10
                  items-center justify-center
                  gap-1.5 rounded-md
                  bg-secondary px-3 py-2
                  text-xs font-semibold
                  text-primary-dark
                  transition-colors
                  hover:bg-secondary-light
                "
              >

                <HandHeart
                  size={16}
                  className="shrink-0"
                />

                Donate Now

              </Link>

              <Link
                href="/sponsorship"
                className="
                  inline-flex min-h-10
                  items-center justify-center
                  gap-1.5 rounded-md
                  border border-secondary/60
                  px-3 py-2 text-xs
                  font-medium text-secondary
                  transition-colors
                  hover:bg-secondary
                  hover:text-primary-dark
                "
              >

                <GraduationCap
                  size={16}
                  className="shrink-0"
                />

                Sponsor a Student

              </Link>

            </div>

          </div>

        </div>

      </div>

      {/* ======================================
          FOOTER BOTTOM
      ====================================== */}

      <div className="border-t border-white/10 bg-black/10">

        <div className="
          mx-auto flex w-full
          max-w-[1440px]
          flex-col flex-wrap
          items-center justify-between
          gap-3 px-3 py-3
          text-center text-[11px]
          text-gray-300 sm:px-5
          lg:flex-row lg:text-start
        ">

          {/* Copyright */}

          <p className="leading-5">

            © {copyrightYear} {appConfig.name}.
            All rights reserved.

          </p>

          {/* Legal Links */}

          <nav
            aria-label="Footer legal navigation"
            className="
              flex flex-wrap justify-center
              gap-x-3 gap-y-1
            "
          >

            {legalLinks.map((item) => (

              <Link
                key={item.href}
                href={item.href}
                className="
                  transition-colors
                  hover:text-secondary
                "
              >

                {item.label}

              </Link>

            ))}

          </nav>

          {/* ==================================
              DEVELOPER CREDIT
          ================================== */}

          <div className="
            flex flex-wrap items-center
            justify-center gap-1.5
            text-xs
          ">

            <span className="text-gray-300">
              Developed by
            </span>

            <a
              href={developer.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Altaf's portfolio (opens in a new tab)"
              className="
                group inline-flex items-center
                gap-1 rounded-sm
                font-semibold text-secondary
                transition-colors
                hover:text-white
                hover:underline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-secondary
              "
            >

              {developer.name}

              <ExternalLink
                size={12}
                aria-hidden="true"
                className="
                  shrink-0 transition-transform
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                "
              />

            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}