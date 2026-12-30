import type { Metadata } from "next";

import Image from "next/image";

import Link from "next/link";

import {
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

import appConfig from "@/config/app.config";

import LoginForm from "@/features/auth/components/LoginForm";

// ==========================================
// METADATA
// ==========================================

export const metadata: Metadata = {

  title: "Login | MAKTAB HANFIA RAZWIA",

  description:
    "Sign in to the Maktab Hanfia Razwia demo portal.",

  robots: {

    index: false,

    follow: false,

  },

};

// ==========================================
// LOGIN PAGE
// ==========================================

export default function LoginPage() {

  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-background px-3 py-5 sm:px-5 sm:py-7">

      {/* Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 -z-10
          bg-[url('/images/banners/islamic-corner-pattern.png')]
          bg-right-top bg-no-repeat opacity-[0.04]
        "
      />

      <div className="w-full max-w-[440px] lg:max-w-[880px]">

        {/* Back to Website */}

        <Link
          href="/"
          className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-primary"
        >

          <ArrowLeft size={15} />

          Back to Website

        </Link>

        {/* ==================================
            MAIN AUTH CONTAINER
        ================================== */}

        <div className="grid overflow-hidden rounded-2xl border border-border bg-surface shadow-sm lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">

          {/* ==================================
              DESKTOP BRAND SECTION
          ================================== */}

          <section className="relative isolate hidden min-w-0 flex-col justify-center overflow-hidden bg-primary-dark p-6 text-white lg:flex">

            {/* Islamic Pattern */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-0 -z-10
                bg-[url('/images/banners/islamic-corner-pattern.png')]
                bg-right-top bg-no-repeat opacity-20
              "
            />

            {/* Brand */}

            <Link
              href="/"
              className="mb-5 flex items-center gap-3"
            >

              <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-white">

                <Image
                  src={appConfig.logo}
                  alt={`${appConfig.name} logo`}
                  fill
                  sizes="48px"
                  className="object-contain"
                />

              </div>

              <div className="min-w-0">

                <p
                  lang="ur"
                  dir="rtl"
                  className="text-center font-serif text-xl leading-relaxed text-secondary"
                >

                  {appConfig.urduName}

                </p>

                <p className="mt-1 font-serif text-base font-bold">

                  {appConfig.name}

                </p>

                <p className="mt-1 text-[11px] text-white/70">

                  Madarsa Management Portal

                </p>

              </div>

            </Link>

            {/* Campus Image */}

            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-secondary/40">

              <Image
                src="/images/facilities/campus.webp"
                alt="Madarsa campus"
                fill
                priority
                sizes="(min-width: 1024px) 400px, 1px"
                className="object-cover"
              />

            </div>

            {/* Main Heading */}

            <h2 className="mt-5 font-serif text-2xl font-bold leading-snug xl:text-3xl">

              Faith, Knowledge &

              <span className="block text-secondary">

                Character

              </span>

            </h2>

            <div className="my-3 h-0.5 w-12 bg-secondary" />

            <p className="text-xs leading-6 text-white/75 sm:text-sm">

              Access the madarsa demo portal for
              educational and administrative workflows.

            </p>

            {/* Security Information */}

            <div className="mt-5 flex items-center gap-2 border-t border-white/15 pt-4">

              <ShieldCheck
                size={19}
                className="shrink-0 text-secondary"
              />

              <p className="text-xs text-white/75">

                Local demonstration portal

              </p>

            </div>

          </section>

          {/* ==================================
              MOBILE BRAND
          ================================== */}

          <div className="relative overflow-hidden bg-primary-dark px-3 py-4 text-white lg:hidden">

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-0
                bg-[url('/images/banners/islamic-corner-pattern.png')]
                bg-right-top bg-no-repeat opacity-15
              "
            />

            <Link
              href="/"
              className="relative flex items-center justify-center gap-3"
            >

              <div className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-white">

                <Image
                  src={appConfig.logo}
                  alt={`${appConfig.name} logo`}
                  fill
                  sizes="44px"
                  className="object-contain"
                />

              </div>

              <div className="min-w-0">

                <p
                  lang="ur"
                  dir="rtl"
                  className="mb-1 text-center font-serif text-lg leading-relaxed text-secondary"
                >

                  {appConfig.urduName}

                </p>

                <p className="break-words font-serif text-sm font-bold sm:text-base">

                  {appConfig.name}

                </p>

                <p className="mt-1 text-[10px] text-white/70">

                  Faith, Knowledge & Character

                </p>

              </div>

            </Link>

          </div>

          {/* Mobile Golden Border */}

          <div className="h-[3px] bg-secondary lg:hidden" />

          {/* ==================================
              LOGIN FORM
          ================================== */}

          <section className="flex min-w-0 flex-col justify-center p-4 sm:p-6 lg:p-7">

            <LoginForm />

          </section>

        </div>

        {/* ==================================
            COPYRIGHT
        ================================== */}

        <p className="mt-4 text-center text-[11px] leading-5 text-gray-500">

          © {appConfig.name}. All rights reserved.

        </p>

      </div>

    </main>
  );
}