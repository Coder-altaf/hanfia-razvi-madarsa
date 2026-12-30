import Image from "next/image";

import { historyPhotos } from "@/data/history";

export default function HistoryGallery() {

  if (historyPhotos.length === 0) {
    return null;
  }

  const singlePhoto =
    historyPhotos.length === 1;

  const twoPhotos =
    historyPhotos.length === 2;

  return (
    <section className="bg-background py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        {/* Gallery Heading */}

        <div className="mb-4 text-center sm:mb-5">

          <h2 className="
            font-serif text-xl
            font-bold text-primary
            sm:text-2xl
          ">

            Our Campus & Memories

          </h2>

          <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

        </div>

        {/* Gallery Grid */}

        <div className={`
          mx-auto grid gap-2.5
          sm:gap-4
          ${
            singlePhoto
              ? "max-w-xl grid-cols-1"
              : twoPhotos
                ? "max-w-3xl grid-cols-2"
                : "max-w-6xl grid-cols-2 lg:grid-cols-3"
          }
        `}>

          {historyPhotos.map((photo) => (

            <figure
              key={photo.id}
              className="
                group min-w-0 overflow-hidden
                rounded-xl border border-border
                bg-surface transition-shadow
                hover:shadow-sm
              "
            >

              {/* Gallery Image */}

              <div className={`
                relative w-full overflow-hidden
                bg-primary/5
                ${
                  singlePhoto
                    ? "aspect-[16/9]"
                    : "aspect-[4/3] sm:aspect-[16/10]"
                }
              `}>

                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes={
                    singlePhoto
                      ? "(max-width: 639px) 100vw, 576px"
                      : twoPhotos
                        ? "(max-width: 767px) 50vw, 384px"
                        : "(max-width: 1023px) 50vw, 33vw"
                  }
                  className="
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />

              </div>

              {/* Caption */}

              <figcaption className="
                flex flex-wrap items-start
                justify-between gap-1
                p-2.5 sm:p-3
              ">

                <span className="
                  min-w-0 break-words
                  text-xs font-semibold
                  leading-5 text-primary
                  sm:text-sm
                ">

                  {photo.title}

                </span>

                {photo.year && (

                  <span className="
                    shrink-0 text-[11px]
                    leading-5 text-gray-500
                    sm:text-xs
                  ">

                    {photo.year}

                  </span>

                )}

              </figcaption>

            </figure>

          ))}

        </div>

      </div>

    </section>
  );
}