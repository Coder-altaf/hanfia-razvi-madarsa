import {
  Landmark,
  ShieldCheck,
  ClipboardList,
  Wallet,
  FileText,
  Users,
  type LucideIcon,
} from "lucide-react";

import type {
  ManagementMember,
} from "@/data/management";

// ==========================================
// CARD PROPS
// ==========================================

interface ManagementCardProps {
  member: ManagementMember;
}

// ==========================================
// ICON MAPPING
// ==========================================

const memberIcons: Record<string, LucideIcon> = {
  Landmark,
  ShieldCheck,
  ClipboardList,
  Wallet,
  FileText,
  Users,
};

// ==========================================
// MANAGEMENT CARD
// ==========================================

export default function ManagementCard({
  member,
}: ManagementCardProps) {

  const Icon =
    memberIcons[member.icon] ?? Users;

  return (
    <article className="
      group flex h-full min-w-0
      flex-col overflow-hidden
      rounded-xl border border-border
      bg-surface
      transition-all duration-300
      hover:border-secondary/50
      hover:shadow-sm
    ">

      {/* Top Border */}

      <div className="
        h-[3px] shrink-0 bg-primary
        transition-colors
        group-hover:bg-secondary
      " />

      <div className="
        flex min-w-0 flex-1
        flex-col items-center
        p-3 text-center
        sm:p-4
      ">

        {/* Designation Icon — No Photo */}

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

          <Icon
            size={22}
            strokeWidth={1.7}
          />

        </div>

        {/* Name / Designation */}

        <h3 className="
          w-full break-words
          font-serif text-sm
          font-bold leading-5
          text-primary
          sm:text-base
        ">

          {member.name || member.designation}

        </h3>

        {/* Urdu Name */}

        {member.urduName && (

          <p
            lang="ur"
            dir="rtl"
            className="
              mt-1 w-full break-words
              text-base leading-relaxed
              text-primary
              sm:text-lg
            "
          >

            {member.urduName}

          </p>

        )}

        {/* Designation */}

        {member.name && (

          <p className="
            mt-1.5 break-words
            text-xs font-semibold
            leading-5 text-secondary
            sm:text-sm
          ">

            {member.designation}

          </p>

        )}

        {/* Divider */}

        <div className="my-2.5 h-px w-8 bg-secondary/50" />

        {/* Description */}

        <p className="
          w-full break-words
          text-xs leading-5
          text-gray-600
          sm:leading-6
        ">

          {member.description}

        </p>

      </div>

    </article>
  );
}