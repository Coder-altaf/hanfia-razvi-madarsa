import Image from "next/image";

import { CalendarDays } from "lucide-react";

import { historyData } from "@/data/history";

export default function HistoryOverview() {

  const { overview } = historyData;

  return (
    <section className="bg-background py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        <div className="
          mx-auto grid max-w-6xl
          items-center gap-5
          lg:grid-cols-[0.9fr_1.1fr]
          lg:gap-8
        ">

          {/* Campus Image */}

          <div className="relative min-w-0 pb-1.5 pr-1.5">

            {/* Golden Frame */}

            <div
              aria-hidden="true"
              className="
                absolute inset-0
                rounded-xl border
                border-secondary/70
              "
            />

            <div className="
              relative aspect-[16/10]
              w-full overflow-hidden
              rounded-xl bg-primary/5
              sm:aspect-[16/9]
              lg:aspect-[4/3]
            ">

              <Image
                src={overview.image}
                alt={overview.imageAlt}
                fill
                sizes="
                  (max-width: 1023px) 100vw,
                  (max-width: 1279px) 45vw,
                  500px
                "
                className="object-cover"
              />

              {/* Established Year */}

              {overview.establishedYear && (

                <div className="
                  absolute bottom-2.5 left-2.5
                  flex items-center gap-2
                  rounded-lg bg-primary-dark
                  px-3 py-2 text-white
                  shadow-md sm:bottom-3 sm:left-3
                ">

                  <CalendarDays
                    size={20}
                    className="shrink-0 text-secondary"
                  />

                  <div>

                    <p className="text-[10px] text-white/70">

                      Established

                    </p>

                    <p className="text-lg font-bold leading-tight">

                      {overview.establishedYear}

                    </p>

                  </div>

                </div>

              )}

            </div>

          </div>

          {/* History Content */}

          <div className="min-w-0">

            <div className="mb-2 flex items-center gap-2">

              <span className="h-px w-6 shrink-0 bg-secondary" />

              <span className="
                text-[10px] font-semibold
                uppercase tracking-widest
                text-secondary sm:text-xs
              ">

                {overview.eyebrow}

              </span>

            </div>

            {/* Heading */}

            <h2 className="
              font-serif text-xl font-bold
              leading-tight text-primary
              sm:text-2xl lg:text-3xl
            ">

              {overview.title}

              <span className="mt-1 block text-secondary">

                {overview.highlightedTitle}

              </span>

            </h2>

            {/* Description */}

            <div className="mt-3 space-y-2.5">

              {overview.description.map((paragraph, index) => (

                <p
                  key={index}
                  className="break-words text-sm leading-6 text-gray-600"
                >

                  {paragraph}

                </p>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}