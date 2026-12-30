import {
  BookOpen,
  ShieldCheck,
  GraduationCap,
  HandHeart,
  type LucideIcon,
} from "lucide-react";

import { educationData } from "@/data/education";

const approachIcons: Record<string, LucideIcon> = {
  BookOpen,
  ShieldCheck,
  GraduationCap,
  HandHeart,
};

export default function EducationApproach() {
  return (
    <section className="bg-[#f7f5ec] py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        <div className="mx-auto max-w-6xl">

          {/* Heading */}

          <div className="mb-4 text-center sm:mb-5">

            <h2 className="
              font-serif text-xl
              font-bold text-primary
              sm:text-2xl
            ">

              Our Educational Approach

            </h2>

            <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

          </div>

          {/* Approach Cards */}

          <div className="
            grid grid-cols-2
            gap-2.5 sm:gap-3
            lg:grid-cols-4 lg:gap-4
          ">

            {educationData.approaches.map((item) => {

              const Icon =
                approachIcons[item.icon] ?? BookOpen;

              return (

                <article
                  key={item.id}
                  className="
                    group flex min-w-0
                    flex-col items-center
                    rounded-xl border
                    border-secondary/20
                    bg-white p-3 text-center
                    transition-colors
                    hover:border-secondary/50
                    hover:shadow-sm
                    sm:p-4
                  "
                >

                  {/* Icon */}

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

                  {/* Title */}

                  <h3 className="
                    break-words font-serif
                    text-sm font-bold
                    leading-5 text-primary
                    sm:text-base
                  ">

                    {item.title}

                  </h3>

                  {/* Description */}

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

        </div>

      </div>

    </section>
  );
}