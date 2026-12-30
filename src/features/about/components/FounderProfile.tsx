import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  MapPin,
} from "lucide-react";

import { founderData } from "@/data/founder";

export default function FounderProfile() {

  const { profile } = founderData;

  const details = [
    {
      label: "Qualification",
      value: profile.qualification,
      icon: GraduationCap,
    },
    {
      label: "Native Place",
      value: profile.nativePlace,
      icon: MapPin,
    },
    {
      label: "Established",
      value: profile.establishedYear,
      icon: CalendarDays,
    },
  ].filter((item) => item.value);

  return (
    <section className="bg-[#f7f5ec] py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        <div className="
          relative isolate mx-auto
          max-w-4xl overflow-hidden
          rounded-xl border
          border-secondary/40
          bg-white p-4 text-center
          shadow-sm sm:p-5 lg:p-6
        ">

          {/* Islamic Corner Design */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0
              bg-[url('/images/banners/islamic-corner-pattern.png')]
              bg-right-top bg-no-repeat opacity-10
            "
          />

          <div className="relative">

            {/* Book Icon — No Portrait */}

            <div className="
              mx-auto mb-3 flex
              size-12 items-center
              justify-center rounded-xl
              border border-secondary/30
              bg-[#faf4e1]
              text-secondary
              sm:size-14
            ">

              <BookOpen
                size={27}
                strokeWidth={1.5}
              />

            </div>

            {/* Designation */}

            <p className="
              mb-2 text-[10px] font-semibold
              uppercase tracking-widest
              text-secondary sm:text-xs
            ">

              {profile.designation}

            </p>

            {/* Founder Name */}

            {profile.name && (

              <h2 className="
                break-words font-serif
                text-xl font-bold
                leading-tight text-primary
                sm:text-2xl lg:text-3xl
              ">

                {profile.name}

              </h2>

            )}

            {/* Urdu Name */}

            {profile.urduName && (

              <p
                lang="ur"
                dir="rtl"
                className="
                  mt-2 break-words
                  text-xl font-semibold
                  leading-relaxed text-primary
                  sm:text-2xl
                "
              >

                {profile.urduName}

              </p>

            )}

            {/* Institution */}

            <p className="
              mt-2 font-serif text-sm
              font-bold text-primary
              sm:text-lg
            ">

              {profile.institution}

            </p>

            {/* Divider */}

            <div className="mx-auto my-3 h-0.5 w-12 rounded-full bg-secondary" />

            {/* Introduction */}

            <p className="
              mx-auto max-w-2xl
              text-sm leading-6
              text-gray-600
            ">

              {profile.introduction}

            </p>

            {/* Verified Details */}

            {details.length > 0 && (

              <div className={`
                mx-auto mt-4 grid gap-2.5
                border-t border-border pt-4
                ${
                  details.length === 1
                    ? "max-w-xs grid-cols-1"
                    : details.length === 2
                      ? "grid-cols-2"
                      : "grid-cols-1 sm:grid-cols-3"
                }
              `}>

                {details.map((item) => {

                  const Icon = item.icon;

                  return (

                    <div
                      key={item.label}
                      className="
                        flex min-w-0 items-center
                        gap-2.5 rounded-lg
                        bg-[#f7f5ec] p-3
                        text-start
                        sm:flex-col sm:text-center
                      "
                    >

                      <div className="
                        flex size-9 shrink-0
                        items-center justify-center
                        rounded-lg bg-primary/10
                        text-primary
                      ">

                        <Icon size={19} />

                      </div>

                      <div className="min-w-0">

                        <p className="text-xs text-gray-500">

                          {item.label}

                        </p>

                        <p className="
                          mt-1 break-words
                          text-xs font-semibold
                          leading-5 text-primary
                          sm:text-sm
                        ">

                          {item.value}

                        </p>

                      </div>

                    </div>

                  );
                })}

              </div>

            )}

          </div>

        </div>

      </div>

    </section>
  );
}