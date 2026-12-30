import { Users } from "lucide-react";

import {
  managementData,
  managementMembers,
} from "@/data/management";

import ManagementCard from "./ManagementCard";

export default function ManagementCommittee() {

  const { overview } = managementData;

  const activeMembers = managementMembers
    .filter((member) => member.isActive)
    .sort(
      (a, b) =>
        a.displayOrder - b.displayOrder
    );

  return (
    <section className="bg-background py-5 sm:py-7 lg:py-8">

      <div className="site-container">

        <div className="mx-auto max-w-6xl">

          {/* Section Heading */}

          <div className="mx-auto mb-4 max-w-2xl text-center sm:mb-5">

            <p className="
              mb-1.5 text-[10px]
              font-semibold uppercase
              tracking-widest text-secondary
              sm:text-xs
            ">

              {overview.eyebrow}

            </p>

            <h2 className="
              font-serif text-xl
              font-bold text-primary
              sm:text-2xl
            ">

              {overview.title}

            </h2>

            <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

            <p className="
              mt-3 text-xs leading-6
              text-gray-600 sm:text-sm
            ">

              {overview.description}

            </p>

          </div>

          {/* Management Grid */}

          {activeMembers.length > 0 ? (

            <div className="
              grid grid-cols-1 gap-2.5
              min-[360px]:grid-cols-2
              md:grid-cols-3 md:gap-3
              xl:grid-cols-4 xl:gap-4
            ">

              {activeMembers.map((member) => (

                <ManagementCard
                  key={member.id}
                  member={member}
                />

              ))}

            </div>

          ) : (

            <div className="
              mx-auto max-w-lg
              rounded-xl border border-border
              bg-surface px-4 py-7
              text-center
            ">

              <Users
                size={28}
                className="mx-auto mb-2 text-primary"
              />

              <p className="text-xs leading-6 text-gray-500 sm:text-sm">

                Management committee information
                will be available soon.

              </p>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}