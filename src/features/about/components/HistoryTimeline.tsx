import Image from "next/image";

import {
  Landmark,
  BookOpen,
  Building2,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

import {
  historyData,
  historyMilestones,
} from "@/data/history";

const timelineIcons: Record<string, LucideIcon> = {
  Landmark,
  BookOpen,
  Building2,
  GraduationCap,
};

export default function HistoryTimeline() {

  if (historyMilestones.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#f7f5ec] py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        {/* Section Header */}

        <div className="mb-5 text-center sm:mb-6">

          <h2 className="
            font-serif text-xl
            font-bold text-primary
            sm:text-2xl
          ">

            {historyData.timeline.title}

          </h2>

          <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

          <p className="
            mx-auto mt-3 max-w-xl
            text-xs leading-5
            text-gray-600 sm:text-sm
            sm:leading-6
          ">

            {historyData.timeline.description}

          </p>

        </div>

        {/* Timeline Wrapper */}

        <div className="relative mx-auto max-w-4xl">

          {/* Vertical Line */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              bottom-0 left-4 top-0
              w-px bg-secondary/50
              md:left-1/2
              md:-translate-x-1/2
            "
          />

          {/* Timeline List */}

          <ol className="relative space-y-3 md:space-y-4">

            {historyMilestones.map((item, index) => {

              const Icon =
                timelineIcons[item.icon] ?? BookOpen;

              const isEven = index % 2 === 0;

              return (

                <li
                  key={item.id}
                  className="
                    relative min-w-0 pl-10
                    md:grid md:grid-cols-2
                    md:gap-10 md:pl-0
                  "
                >

                  {/* Timeline Icon */}

                  <div className="
                    absolute left-0 top-3 z-10
                    flex size-8 items-center
                    justify-center rounded-full
                    border-[3px] border-[#f7f5ec]
                    bg-primary text-white
                    md:left-1/2
                    md:-translate-x-1/2
                  ">

                    <Icon size={15} />

                  </div>

                  {/* Timeline Card */}

                  <article
                    className={`
                      min-w-0 rounded-xl
                      border border-secondary/20
                      bg-white p-3 shadow-sm
                      transition-shadow
                      hover:shadow-md sm:p-4
                      ${
                        isEven
                          ? "md:col-start-1"
                          : "md:col-start-2"
                      }
                    `}
                  >

                    {/* Year */}

                    {item.year && (

                      <span className="
                        mb-2 inline-flex
                        rounded-md bg-secondary/15
                        px-2.5 py-1
                        text-xs font-semibold
                        text-primary
                      ">

                        {item.year}

                      </span>

                    )}

                    {/* Image */}

                    {item.image && (

                      <div className="
                        relative mb-3
                        aspect-[16/9] w-full
                        overflow-hidden rounded-lg
                        bg-primary/5
                      ">

                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="
                            (max-width: 767px) 85vw,
                            400px
                          "
                          className="object-cover"
                        />

                      </div>

                    )}

                    {/* Title */}

                    <h3 className="
                      break-words font-serif
                      text-base font-bold
                      leading-snug text-primary
                      sm:text-lg
                    ">

                      {item.title}

                    </h3>

                    {/* Description */}

                    <p className="
                      mt-2 break-words
                      text-xs leading-6
                      text-gray-600
                      sm:text-sm
                    ">

                      {item.description}

                    </p>

                  </article>

                </li>

              );
            })}

          </ol>

        </div>

      </div>

    </section>
  );
}