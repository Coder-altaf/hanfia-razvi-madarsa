import Image from "next/image";
import Link from "next/link";

import appConfig from "@/config/app.config";

interface BrandLogoProps {
  dark?: boolean;
  showTagline?: boolean;
}

export default function BrandLogo({
  dark = false,
  showTagline = true,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${appConfig.name} Home`}
      className="
        flex min-w-0 items-center
        gap-2 sm:gap-3
      "
    >
      {/* Logo */}

      <div
        className="
        relative size-12 shrink-0
        sm:size-14 lg:size-16
      "
      >
        <Image
          src={appConfig.logo}
          alt={`${appConfig.name} logo`}
          fill
          unoptimized
          sizes="(max-width: 639px) 48px, (max-width: 1023px) 56px, 64px"
          className="
            rounded-full
            bg-transparent
            object-contain
          "
        />
      </div>

      {/* Divider */}

      <div
        className="
        hidden h-11 w-px shrink-0
        bg-secondary/50 sm:block
      "
      />

      {/* Branding */}

      <div className="min-w-0">
        {/* Urdu Name */}

        <span
          lang="ur"
          dir="rtl"
          className={`
            block w-fit text-lg
            font-bold leading-relaxed
            sm:text-xl lg:text-2xl
            ${dark ? "text-secondary-light" : "text-primary"}
          `}
        >
          {appConfig.urduName}
        </span>

        {/* English Name */}

        <span
          className={`
            block break-words
            font-serif text-[11px]
            font-bold leading-tight
            sm:text-xs lg:text-sm
            ${dark ? "text-white" : "text-primary"}
          `}
        >
          {appConfig.name}
        </span>

        {/* Tagline */}

        {showTagline && (
          <span
            className={`
              mt-1 hidden text-[10px]
              font-medium sm:block
              ${dark ? "text-white/80" : "text-gray-500"}
            `}
          >
            Faith, Knowledge & Character
          </span>
        )}
      </div>
    </Link>
  );
}
