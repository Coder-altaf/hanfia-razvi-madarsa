import Image from "next/image";

import type { Facility } from "@/data/facilities";

// ==========================================
// PROPS
// ==========================================

interface FacilityCardProps {
  facility: Facility;
}

// ==========================================
// COMPONENT
// ==========================================

export default function FacilityCard({
  facility,
}: FacilityCardProps) {
  return (
    <article
      className="
        group flex h-full min-w-0 flex-col
        overflow-hidden rounded-xl
        border border-border
        bg-surface
        transition-shadow duration-300
        hover:border-secondary/60
        hover:shadow-md
      "
    >

      {/* ==================================
          FACILITY IMAGE
      ================================== */}

      <div
        className="
          relative aspect-[4/3]
          w-full overflow-hidden
          bg-primary/5
          sm:aspect-[16/10]
        "
      >

        <Image
          src={facility.image}
          alt={facility.imageAlt}
          fill
          sizes="
            (max-width: 359px) 100vw,
            (max-width: 767px) 50vw,
            (max-width: 1023px) 33vw,
            25vw
          "
          className="
            object-cover object-center
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        {/* Category Badge */}

        <div
          className="
            absolute left-2 top-2
            rounded-md
            bg-primary-dark/90
            px-2 py-1
            text-[9px] font-medium
            leading-tight text-white
            sm:text-[10px]
          "
        >

          {facility.category}

        </div>

      </div>

      {/* ==================================
          FACILITY CONTENT
      ================================== */}

      <div
        className="
          flex flex-1 flex-col
          p-2.5 sm:p-3
        "
      >

        {/* Facility Title */}

        <h3
          className="
            break-words
            text-[13px] font-semibold
            leading-5 text-primary
            sm:text-sm
            md:text-[15px]
          "
        >

          {facility.title}

        </h3>

        {/* Small Divider */}

        <div
          className="
            mt-1.5 h-[2px] w-6
            rounded-full bg-secondary
          "
        />

        {/* Description */}

        <p
          className="
            mt-2 break-words
            text-xs leading-[18px]
            text-gray-600
            sm:leading-5
          "
        >

          {facility.description}

        </p>

        {/* Illustrative Image Notice */}

        {facility.imageIsIllustration && (

          <p
            className="
              mt-auto pt-2
              text-[10px]
              leading-4 text-gray-400
            "
          >

            Illustrative image

          </p>

        )}

      </div>

    </article>
  );
}