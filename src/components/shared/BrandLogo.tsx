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
      className="flex min-w-0 items-center gap-2 sm:gap-3"
    >
      {/* Logo */}

      <div className="relative size-10 shrink-0 sm:size-12">
        <Image
          src={appConfig.logo}
          alt={`${appConfig.name} logo`}
          fill
          sizes="(max-width: 639px) 40px, 48px"
          className="object-contain"
        />
      </div>

      {/* Divider */}

      <div className="hidden h-9 w-px shrink-0 bg-secondary/60 sm:block" />

      {/* Branding */}

      <div className="min-w-0">

        {/* Urdu Name */}

        <span
          lang="ur"
          dir="rtl"
          className={`
            block w-fit text-base
            font-bold leading-relaxed
            sm:text-lg
            ${
              dark
                ? "text-secondary-light"
                : "text-primary"
            }
          `}
        >
          {appConfig.urduName}
        </span>

        {/* English Name */}

        <span
          className={`
            block max-w-[185px]
            break-words font-serif
            text-[11px] font-bold
            leading-tight sm:text-xs
            ${
              dark
                ? "text-white"
                : "text-primary"
            }
          `}
        >
          {appConfig.name}
        </span>

        {/* Tagline */}

        {showTagline && (
          <span
            className={`
              mt-1 hidden text-[9px]
              font-medium sm:block
              ${
                dark
                  ? "text-white/80"
                  : "text-gray-500"
              }
            `}
          >
            Faith, Knowledge & Character
          </span>
        )}

      </div>
    </Link>
  );
}