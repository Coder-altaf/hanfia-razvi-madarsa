import type { ReactNode } from "react";

import Image from "next/image";

import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import appConfig from "@/config/app.config";

// ==========================================
// PROPS
// ==========================================

interface AuthCardProps {
  children: ReactNode;
}

// ==========================================
// MAIN AUTH CARD
// ==========================================

export default function AuthCard({
  children,
}: AuthCardProps) {

  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-background px-3 py-5 sm:px-5 sm:py-7">

      {/* Background Pattern */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 -z-10
          bg-[url('/images/banners/islamic-corner-pattern.png')]
          bg-right-top bg-no-repeat opacity-[0.04]
        "
      />

      <div className="w-full max-w-[430px]">

        {/* ==================================
            WEBSITE LINK
        ================================== */}

        <div className="mb-3">

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-primary"
          >

            <ArrowLeft size={15} />

            Back to Website

          </Link>

        </div>

        {/* ==================================
            AUTH CARD
        ================================== */}

        <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">

          {/* Brand Header */}

          <div className="relative overflow-hidden bg-primary-dark px-3 py-4 text-white sm:px-5">

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-0
                bg-[url('/images/banners/islamic-corner-pattern.png')]
                bg-right-top bg-no-repeat opacity-15
              "
            />

            <Link
              href="/"
              className="relative flex items-center justify-center gap-3"
            >

              {/* Logo */}

              <div className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-white sm:size-12">

                <Image
                  src={appConfig.logo}
                  alt={`${appConfig.name} logo`}
                  fill
                  sizes="48px"
                  className="object-contain"
                />

              </div>

              {/* Name */}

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

          {/* Golden Divider */}

          <div className="h-[3px] bg-secondary" />

          {/* Form Content */}

          <div className="min-w-0 p-4 sm:p-6">

            {children}

          </div>

        </section>

        {/* Copyright */}

        <p className="mt-4 text-center text-[11px] leading-5 text-gray-500">

          © {appConfig.name}. All rights reserved.

        </p>

      </div>

    </main>
  );
}