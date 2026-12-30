import {
  BookOpen,
  ShieldCheck,
  GraduationCap,
  HandHeart,
  type LucideIcon,
} from "lucide-react";

import { founderData } from "@/data/founder";

const visionIcons: Record<string, LucideIcon> = {
  BookOpen,
  ShieldCheck,
  GraduationCap,
  HandHeart,
};

export default function FounderVision() {

  const { vision, legacy } = founderData;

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

              {vision.title}

            </h2>

            <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

            <p className="
              mx-auto mt-2.5 max-w-xl
              text-xs leading-5
              text-gray-600
              sm:text-sm sm:leading-6
            ">

              {vision.description}

            </p>

          </div>

          {/* Vision Cards */}

          <div className="
            grid grid-cols-2
            gap-2.5 sm:gap-3
            lg:grid-cols-4 lg:gap-4
          ">

            {vision.items.map((item) => {

              const Icon =
                visionIcons[item.icon] ?? BookOpen;

              return (

                <article
                  key={item.id}
                  className="
                    group flex min-w-0
                    flex-col items-center
                    rounded-xl border
                    border-secondary/20
                    bg-white p-3 text-center
                    transition
                    hover:border-secondary/50
                    hover:shadow-sm
                    sm:p-4
                  "
                >

                  <div className="
                    mb-2.5 flex size-10
                    shrink-0 items-center
                    justify-center rounded-lg
                    bg-primary/10 text-primary
                    transition-colors
                    group-hover:bg-primary
                    group-hover:text-white
                    sm:size-11
                  ">

                    <Icon size={22} />

                  </div>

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

                </article>

              );
            })}

          </div>

          {/* ==================================
              LEGACY SECTION
          ================================== */}

          <div className="
            relative isolate mt-5
            overflow-hidden rounded-xl
            bg-primary-dark p-4
            text-center sm:p-6
          ">

            {/* Islamic Pattern */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-0
                bg-[url('/images/banners/islamic-corner-pattern.png')]
                bg-right-top bg-no-repeat opacity-20
              "
            />

            <div className="
              relative flex flex-col
              items-center gap-3
              md:flex-row md:gap-4
              md:text-start
            ">

              <div className="
                flex size-12 shrink-0
                items-center justify-center
                rounded-xl bg-white/10
                text-secondary
                sm:size-14
              ">

                <BookOpen size={27} />

              </div>

              <div className="min-w-0">

                <h3 className="
                  font-serif text-lg
                  font-bold text-secondary
                  sm:text-xl
                ">

                  {legacy.title}

                </h3>

                <p className="
                  mt-2 text-xs leading-6
                  text-white/80 sm:text-sm
                ">

                  {legacy.description}

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}