import {
  Heart,
  BookOpen,
  ShieldCheck,
  HandHeart,
  type LucideIcon,
} from "lucide-react";

import { aboutPageData } from "@/data/about";

const valueIcons: Record<string, LucideIcon> = {
  Heart,
  BookOpen,
  ShieldCheck,
  HandHeart,
};

export default function CoreValues() {
  return (
    <section className="bg-background py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        <div className="mx-auto max-w-6xl">

          {/* Heading */}

          <div className="mb-4 text-center sm:mb-5">

            <h2 className="
              font-serif text-xl
              font-bold text-primary
              sm:text-2xl
            ">

              Our Core Values

            </h2>

            <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

            <p className="
              mx-auto mt-2.5 max-w-xl
              text-xs leading-5
              text-gray-600
              sm:text-sm sm:leading-6
            ">

              The principles that guide our approach
              to education and character development.

            </p>

          </div>

          {/* Values Grid */}

          <div className="
            grid grid-cols-2
            gap-2.5 sm:gap-3
            lg:grid-cols-4 lg:gap-4
          ">

            {aboutPageData.values.map((item) => {

              const Icon =
                valueIcons[item.icon] ?? BookOpen;

              return (

                <article
                  key={item.id}
                  className="
                    group flex min-w-0
                    flex-col items-center
                    rounded-xl
                    border border-border
                    bg-surface p-3
                    text-center transition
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

        </div>

      </div>

    </section>
  );
}