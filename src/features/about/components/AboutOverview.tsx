import Image from "next/image";

import { CircleCheck } from "lucide-react";

import { aboutPageData } from "@/data/about";

export default function AboutOverview() {
  const { overview } = aboutPageData;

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

          <div className="relative min-w-0 pr-1.5 pb-1.5">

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

            </div>

          </div>

          {/* About Content */}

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
                  className="
                    text-sm leading-6
                    text-gray-600
                  "
                >

                  {paragraph}

                </p>

              ))}

            </div>

            {/* Highlights */}

            <div className="
              mt-4 grid grid-cols-1
              gap-x-3 gap-y-2
              min-[480px]:grid-cols-2
            ">

              {overview.highlights.map((item) => (

                <div
                  key={item}
                  className="flex min-w-0 items-start gap-2"
                >

                  <CircleCheck
                    size={17}
                    className="mt-0.5 shrink-0 text-primary"
                  />

                  <span className="
                    min-w-0 break-words
                    text-xs font-medium
                    leading-5 text-primary
                    sm:text-sm
                  ">

                    {item}

                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}