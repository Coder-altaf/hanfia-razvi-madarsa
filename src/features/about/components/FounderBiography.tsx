import {
  ScrollText,
  CircleCheck,
} from "lucide-react";

import { founderData } from "@/data/founder";

export default function FounderBiography() {

  const {
    biography,
    contributions,
  } = founderData;

  return (
    <section className="bg-background py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        <div className="mx-auto max-w-4xl">

          {/* Biography Heading */}

          <div className="mb-3 flex items-center gap-2.5">

            <div className="
              flex size-10 shrink-0
              items-center justify-center
              rounded-lg bg-primary/10
              text-primary
            ">

              <ScrollText size={21} />

            </div>

            <h2 className="
              font-serif text-xl
              font-bold text-primary
              sm:text-2xl
            ">

              {biography.title}

            </h2>

          </div>

          {/* Biography Paragraphs */}

          <div className="space-y-3">

            {biography.paragraphs.map((paragraph, index) => (

              <p
                key={index}
                className="
                  break-words text-sm
                  leading-6 text-gray-600
                "
              >

                {paragraph}

              </p>

            ))}

          </div>

          {/* Contributions */}

          {contributions.length > 0 && (

            <div className="mt-5 border-t border-border pt-5">

              <h3 className="
                mb-3 font-serif text-lg
                font-bold text-primary
                sm:text-xl
              ">

                Contributions & Achievements

              </h3>

              <div className="
                grid gap-2.5
                md:grid-cols-2 md:gap-3
              ">

                {contributions.map((item) => (

                  <article
                    key={item.id}
                    className="
                      flex min-w-0
                      items-start gap-2.5
                      rounded-lg border
                      border-border bg-surface
                      p-3 sm:p-4
                      transition-colors
                      hover:border-secondary/50
                    "
                  >

                    <CircleCheck
                      size={18}
                      className="
                        mt-0.5 shrink-0
                        text-primary
                      "
                    />

                    <div className="min-w-0">

                      <h4 className="
                        break-words text-sm
                        font-semibold
                        text-primary
                      ">

                        {item.title}

                      </h4>

                      <p className="
                        mt-1.5 break-words
                        text-xs leading-6
                        text-gray-600
                        sm:text-sm
                      ">

                        {item.description}

                      </p>

                    </div>

                  </article>

                ))}

              </div>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}