import Link from "next/link";

import {
  GraduationCap,
  BookOpen,
  Bell,
  ClipboardList,
  UserRound,
  HandHeart,
  IdCard,
  Wallet,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

import { quickLinksData } from "@/data/homepage";

// ==========================================
// ICON CONFIGURATION
// ==========================================

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  BookOpen,
  Bell,
  ClipboardList,
  UserRound,
  HandHeart,
  IdCard,
  Wallet,
};

// ==========================================
// QUICK LINKS SECTION
// ==========================================

export default function QuickLinks() {
  return (
    <section
      aria-label="Quick access links"
      className="relative bg-background"
    >

      <div className="site-container py-4 sm:py-5">

        <div className="
          grid grid-cols-2 gap-2.5
          sm:grid-cols-4 sm:gap-3
          xl:grid-cols-8
        ">

          {quickLinksData.map((item) => {

            const Icon =
              iconMap[item.icon] ?? BookOpen;

            return (

              <Link
                key={item.id}
                href={item.href}
                className="
                  group relative flex min-w-0
                  flex-col gap-2.5
                  overflow-hidden rounded-lg
                  border border-border
                  bg-surface p-3
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:border-secondary
                  hover:shadow-sm
                  xl:p-2.5
                "
              >

                {/* Card Icon */}

                <div className="flex items-center justify-between gap-1">

                  <div className="
                    flex size-9 shrink-0
                    items-center justify-center
                    rounded-lg bg-primary/10
                    text-primary
                    transition-colors
                    group-hover:bg-primary
                    group-hover:text-white
                    sm:size-10
                  ">

                    <Icon
                      size={20}
                      strokeWidth={1.8}
                    />

                  </div>

                  <ArrowUpRight
                    size={14}
                    className="
                      shrink-0 text-secondary
                      transition-transform
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                    "
                  />

                </div>

                {/* Card Content */}

                <div className="min-w-0 flex-1">

                  <h2 className="
                    break-words text-xs
                    font-semibold leading-5
                    text-primary-dark
                    sm:text-[13px]
                    xl:text-xs
                  ">

                    {item.title}

                  </h2>

                  <p className="
                    mt-1 break-words
                    text-[11px] leading-5
                    text-text-secondary
                  ">

                    {item.description}

                  </p>

                </div>

                {/* Hover Accent */}

                <span className="
                  absolute inset-x-0 bottom-0
                  h-0.5 origin-left scale-x-0
                  bg-secondary
                  transition-transform
                  group-hover:scale-x-100
                " />

              </Link>

            );
          })}

        </div>

      </div>

    </section>
  );
}