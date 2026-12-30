import {
  BookOpen,
  ClipboardList,
  Wallet,
  Building2,
  HandHeart,
  Users,
  type LucideIcon,
} from "lucide-react";

import { managementData } from "@/data/management";

const responsibilityIcons: Record<string, LucideIcon> = {
  BookOpen,
  ClipboardList,
  Wallet,
  Building2,
  HandHeart,
  Users,
};

export default function ManagementResponsibilities() {

  const { responsibilities } = managementData;

  if (responsibilities.items.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#f7f5ec] py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        <div className="mx-auto max-w-6xl">

          {/* Section Heading */}

          <div className="mb-4 text-center sm:mb-5">

            <h2 className="
              font-serif text-xl
              font-bold text-primary
              sm:text-2xl
            ">

              {responsibilities.title}

            </h2>

            <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

            <p className="
              mx-auto mt-2.5 max-w-xl
              text-xs leading-5
              text-gray-600 sm:text-sm
              sm:leading-6
            ">

              {responsibilities.description}

            </p>

          </div>

          {/* Responsibilities Grid */}

          <div className="
            grid grid-cols-1 gap-2.5
            sm:grid-cols-2 sm:gap-3
            lg:grid-cols-3 lg:gap-4
          ">

            {responsibilities.items.map((item) => {

              const Icon =
                responsibilityIcons[item.icon] ??
                Users;

              return (

                <article
                  key={item.id}
                  className="
                    group flex min-w-0
                    items-start gap-3
                    rounded-xl border
                    border-secondary/20
                    bg-white p-3 sm:p-4
                    transition-colors
                    hover:border-secondary/50
                    hover:shadow-sm
                  "
                >

                  {/* Icon */}

                  <div className="
                    flex size-9 shrink-0
                    items-center justify-center
                    rounded-lg bg-primary/10
                    text-primary transition-colors
                    group-hover:bg-primary
                    group-hover:text-white
                    sm:size-10
                  ">

                    <Icon size={20} />

                  </div>

                  {/* Content */}

                  <div className="min-w-0 flex-1">

                    <h3 className="
                      break-words font-serif
                      text-sm font-bold
                      leading-5 text-primary
                      sm:text-base
                    ">

                      {item.title}

                    </h3>

                    <p className="
                      mt-1.5 break-words
                      text-xs leading-5
                      text-gray-600
                      sm:leading-6
                    ">

                      {item.description}

                    </p>

                  </div>

                </article>

              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}