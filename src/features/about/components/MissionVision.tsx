import {
  Target,
  Eye,
} from "lucide-react";

import { aboutPageData } from "@/data/about";

export default function MissionVision() {

  const { mission, vision } = aboutPageData;

  const items = [
    {
      id: "mission",
      data: mission,
      icon: Target,
      cardClass: "border-primary/10 bg-[#edf5ef]",
      iconClass: "bg-primary text-white",
    },
    {
      id: "vision",
      data: vision,
      icon: Eye,
      cardClass: "border-secondary/25 bg-[#fcf4de]",
      iconClass: "bg-secondary text-primary-dark",
    },
  ];

  return (
    <section className="bg-[#f7f5ec] py-5 sm:py-7">

      <div className="site-container">

        <div className="
          mx-auto grid max-w-6xl
          gap-3 md:grid-cols-2
          md:gap-4
        ">

          {items.map((item) => {

            const Icon = item.icon;

            return (

              <article
                key={item.id}
                className={`
                  min-w-0 rounded-xl border
                  p-4 sm:p-5
                  transition-shadow
                  hover:shadow-sm
                  ${item.cardClass}
                `}
              >

                {/* Icon & Heading */}

                <div className="flex items-center gap-3">

                  <div className={`
                    flex size-10 shrink-0
                    items-center justify-center
                    rounded-lg sm:size-11
                    ${item.iconClass}
                  `}>

                    <Icon size={22} />

                  </div>

                  <h2 className="
                    font-serif text-lg
                    font-bold text-primary
                    sm:text-xl
                  ">

                    {item.data.title}

                  </h2>

                </div>

                {/* Divider */}

                <div className="my-3 h-0.5 w-10 rounded-full bg-secondary" />

                {/* Description */}

                <p className="
                  text-sm leading-6
                  text-gray-600
                ">

                  {item.data.description}

                </p>

              </article>

            );
          })}

        </div>

      </div>

    </section>
  );
}