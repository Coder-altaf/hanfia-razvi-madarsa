import type { Metadata } from "next";

import Link from "next/link";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Navigation,
  ChevronRight,
} from "lucide-react";

import appConfig from "@/config/app.config";

import ContactForm from "@/features/contact/components/ContactForm";

// ==========================================
// METADATA
// ==========================================

export const metadata: Metadata = {
  title: "Contact Us",

  description:
    "Contact MAKTAB HANFIA RAZWIA for admissions, courses and general enquiries.",
};

// ==========================================
// GOOGLE MAP HOSTS
// ==========================================

const googleMapHosts = [
  "www.google.com",
  "google.com",
  "maps.google.com",
  "www.google.co.in",
  "google.co.in",
  "maps.google.co.in",
];

// ==========================================
// GOOGLE MAP EMBED
// ==========================================

function getMapEmbedUrl(
  value: string,
  address: string
): string {
  try {
    const url = new URL(value.trim());

    if (
      url.protocol === "https:" &&
      googleMapHosts.includes(url.hostname) &&
      (
        url.pathname === "/maps/embed" ||
        url.pathname.startsWith("/maps/embed/") ||
        (
          url.pathname === "/maps" &&
          url.searchParams.get("output") === "embed"
        )
      )
    ) {
      return url.toString();
    }
  } catch {
    // Continue to address fallback.
  }

  return address.trim()
    ? `https://maps.google.com/maps?q=${encodeURIComponent(
        address.trim()
      )}&z=16&output=embed`
    : "";
}

// ==========================================
// GOOGLE MAP DIRECTIONS
// ==========================================

function getDirectionsUrl(
  value: string,
  address: string
): string {
  try {
    const url = new URL(value.trim());

    const isGoogleMap =
      (
        googleMapHosts.includes(url.hostname) &&
        (
          url.pathname === "/maps" ||
          url.pathname.startsWith("/maps/")
        )
      ) ||
      url.hostname === "maps.app.goo.gl" ||
      (
        url.hostname === "goo.gl" &&
        url.pathname.startsWith("/maps/")
      );

    if (
      url.protocol === "https:" &&
      isGoogleMap
    ) {
      return url.toString();
    }
  } catch {
    // Continue to address fallback.
  }

  return address.trim()
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        address.trim()
      )}`
    : "";
}

// ==========================================
// PAGE
// ==========================================

export default function ContactPage() {
  const contact = appConfig.contact;

  const address = contact.address?.trim() || "";

  const phone = contact.phone?.trim() || "";

  const email = contact.email?.trim() || "";

  const officeHours =
    process.env.NEXT_PUBLIC_OFFICE_HOURS || "";

  const whatsappNumber =
    contact.whatsapp?.replace(/\D/g, "") || "";

  const mapUrl =
    process.env.NEXT_PUBLIC_GOOGLE_MAP_URL || "";

  const mapEmbedUrl = getMapEmbedUrl(
    process.env.NEXT_PUBLIC_GOOGLE_MAP_EMBED_URL ||
      mapUrl,
    address
  );

  const directionsUrl = getDirectionsUrl(
    mapUrl,
    address
  );

  // ========================================
  // CONTACT ITEMS
  // ========================================

  const contactItems = [
    {
      id: "address",
      title: "Our Address",
      icon: MapPin,
      value: address || "Address coming soon",
      href: directionsUrl,
      external: true,
    },
    {
      id: "phone",
      title: "Call Us",
      icon: Phone,
      value: phone || "Phone coming soon",
      href: phone
        ? `tel:${phone.replace(/[^\d+]/g, "")}`
        : "",
      external: false,
    },
    {
      id: "email",
      title: "Email Us",
      icon: Mail,
      value: email || "Email coming soon",
      href: email
        ? `mailto:${email}`
        : "",
      external: false,
    },
    {
      id: "hours",
      title: "Office Hours",
      icon: Clock,
      value: officeHours || "Timings coming soon",
      href: "",
      external: false,
    },
  ];

  return (
    <>

      {/* ==================================
          COMPACT PAGE HERO
      ================================== */}

      <section
        className="
          relative isolate overflow-hidden
          bg-primary-dark
        "
      >

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-0 -z-10 bg-right-top
            bg-no-repeat opacity-20
          "
          style={{
            backgroundImage:
              "url('/images/banners/islamic-corner-pattern.png')",
          }}
        />

        <div
          className="
            mx-auto max-w-[1200px] px-4
            py-5 text-center
            sm:px-6 md:py-7
          "
        >

          {/* Breadcrumb */}

          <div
            className="
              mb-2 flex items-center
              justify-center gap-1.5
              text-[11px] text-gray-200
            "
          >

            <Link
              href="/"
              className="hover:text-secondary"
            >
              Home
            </Link>

            <ChevronRight size={12} />

            <span className="text-secondary">
              Contact Us
            </span>

          </div>

          <h1
            className="
              font-serif text-[26px]
              font-bold leading-tight
              text-white md:text-[32px]
            "
          >

            Contact Us

          </h1>

          <div
            className="
              mx-auto mt-2 h-[2px]
              w-10 bg-secondary
            "
          />

          <p
            className="
              mx-auto mt-2 max-w-lg
              text-xs leading-5 text-gray-200
              sm:text-sm
            "
          >

            Get in touch with MAKTAB HANFIA RAZWIA
            for admissions and general enquiries.

          </p>

        </div>

      </section>

      {/* ==================================
          CONTACT CONTENT
      ================================== */}

      <section className="bg-background py-4 md:py-6">

        <div
          className="
            mx-auto w-full max-w-[1200px]
            px-3 sm:px-6
          "
        >

          {/* ==================================
              COMPACT CONTACT CARDS
          ================================== */}

          <div
            className="
              grid grid-cols-1 gap-2.5
              min-[360px]:grid-cols-2
              lg:grid-cols-4
            "
          >

            {contactItems.map((item) => {
              const Icon = item.icon;

              return (

                <article
                  key={item.id}
                  className="
                    min-w-0 rounded-lg border
                    border-border bg-surface
                    p-3 transition-shadow
                    hover:shadow-sm
                  "
                >

                  <div
                    className="
                      flex items-center gap-2
                    "
                  >

                    <div
                      className="
                        flex size-8 shrink-0
                        items-center justify-center
                        rounded-md bg-primary/10
                        text-primary
                      "
                    >

                      <Icon size={17} />

                    </div>

                    <h2
                      className="
                        text-[13px] font-semibold
                        leading-5 text-primary
                      "
                    >

                      {item.title}

                    </h2>

                  </div>

                  {item.href ? (

                    <a
                      href={item.href}
                      target={
                        item.external
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        item.external
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="
                        mt-2 block break-words
                        text-xs leading-5
                        text-gray-600
                        hover:text-primary
                      "
                    >

                      {item.value}

                    </a>

                  ) : (

                    <p
                      className="
                        mt-2 break-words
                        text-xs leading-5
                        text-gray-600
                      "
                    >

                      {item.value}

                    </p>

                  )}

                </article>

              );
            })}

          </div>

          {/* ==================================
              FORM + MAP
          ================================== */}

          <div
            className="
              mt-4 grid gap-4
              items-start
              lg:grid-cols-[1.08fr_0.92fr]
            "
          >

            {/* Contact Form */}

            <div className="min-w-0">

              <ContactForm
                email={email}
                whatsapp={whatsappNumber}
              />

            </div>

            {/* ==================================
                MAP CARD
            ================================== */}

            <section
              className="
                min-w-0 rounded-xl
                border border-border
                bg-surface p-3 sm:p-4
              "
            >

              <div className="flex items-center gap-2">

                <MapPin
                  size={20}
                  className="shrink-0 text-primary"
                />

                <h2
                  className="
                    font-serif text-[20px]
                    font-bold leading-tight
                    text-primary
                  "
                >

                  Find Our Location

                </h2>

              </div>

              <p className="mt-1 text-xs leading-5 text-gray-500">

                Visit the madarsa campus.

              </p>

              {/* Google Map */}

              <div
                className="
                  mt-3 overflow-hidden
                  rounded-lg border border-border
                  bg-primary/5
                "
              >

                {mapEmbedUrl ? (

                  <iframe
                    src={mapEmbedUrl}
                    title="MAKTAB HANFIA RAZWIA location"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="
                      block h-[220px] w-full
                      border-0
                      sm:h-[260px]
                      lg:h-[300px]
                    "
                  />

                ) : (

                  <div
                    className="
                      flex h-[220px] flex-col
                      items-center justify-center
                      px-3 text-center
                      sm:h-[260px]
                      lg:h-[300px]
                    "
                  >

                    <MapPin
                      size={32}
                      className="mb-2 text-primary"
                    />

                    <h3 className="text-sm font-semibold text-primary">

                      MAKTAB HANFIA RAZWIA

                    </h3>

                    <p className="mt-2 text-xs text-gray-500">

                      {directionsUrl
                        ? "Open Google Maps to view our location."
                        : "Map location will be available soon."}

                    </p>

                    {directionsUrl && (

                      <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          mt-3 rounded-md bg-primary
                          px-3 py-2 text-xs
                          font-medium text-white
                        "
                      >

                        Open Google Maps

                      </a>

                    )}

                  </div>

                )}

              </div>

              {/* Compact Address */}

              {address && (

                <div
                  className="
                    mt-3 flex items-start gap-2
                    rounded-lg bg-background
                    p-3
                  "
                >

                  <MapPin
                    size={17}
                    className="
                      mt-0.5 shrink-0
                      text-primary
                    "
                  />

                  <div className="min-w-0">

                    <h3 className="text-xs font-semibold text-primary">

                      Madarsa Address

                    </h3>

                    <p
                      className="
                        mt-1 break-words text-xs
                        leading-5 text-gray-600
                      "
                    >

                      {address}

                    </p>

                  </div>

                </div>

              )}

              {/* Map and WhatsApp Buttons */}

              {(directionsUrl || whatsappNumber) && (

                <div
                  className="
                    mt-3 grid gap-2
                    min-[360px]:grid-cols-2
                  "
                >

                  {directionsUrl && (

                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex min-h-10 items-center
                        justify-center gap-1.5
                        rounded-lg border
                        border-primary px-2 py-2
                        text-xs font-semibold
                        text-primary
                        hover:bg-primary/5
                      "
                    >

                      <Navigation
                        size={15}
                        className="shrink-0"
                      />

                      Get Directions

                    </a>

                  )}

                  {whatsappNumber && (

                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        "Assalamu Alaikum, I would like to know more about MAKTAB HANFIA RAZWIA."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex min-h-10 items-center
                        justify-center gap-1.5
                        rounded-lg bg-green-700
                        px-2 py-2 text-xs
                        font-semibold text-white
                        hover:bg-green-800
                      "
                    >

                      <MessageCircle
                        size={16}
                        className="shrink-0"
                      />

                      WhatsApp

                    </a>

                  )}

                </div>

              )}

            </section>

          </div>

        </div>

      </section>

    </>
  );
}