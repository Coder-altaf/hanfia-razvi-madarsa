"use client";

import { useState } from "react";

import Image from "next/image";

import {
  Landmark,
  ShieldCheck,
  ClipboardList,
  Wallet,
  FileText,
  Users,
  Phone,
  type LucideIcon,
} from "lucide-react";

import type { ManagementMember } from "@/data/management";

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

export default function ManagementCard({ member }: ManagementCardProps) {
  const Icon = memberIcons[member.icon] ?? Users;

  const [failedImage, setFailedImage] = useState<string | null>(null);

  const image = member.image?.trim() || "";

  const phone = member.phone?.trim() || "";

  const phoneNumber = phone.replace(/[^\d+]/g, "");

  const showImage = Boolean(image) && failedImage !== image;

  return (
    <article
      className="
      group flex h-full min-w-0
      flex-col overflow-hidden
      rounded-xl border border-border
      bg-surface
      transition-all duration-300
      hover:border-secondary/50
      hover:shadow-md
    "
    >
      {/* ==================================
          TOP BORDER
      ================================== */}

      <div
        className="
        h-[3px] shrink-0 bg-primary
        transition-colors
        group-hover:bg-secondary
      "
      />

      {/* ==================================
          CARD BODY
      ================================== */}

      <div
        className="
        flex min-w-0 flex-1
        flex-col items-center
        p-4 text-center
        sm:p-5
      "
      >
        {/* ==================================
            PROFILE PHOTO
        ================================== */}

        <div
          className="
          relative mb-3 size-24
          shrink-0 overflow-hidden
          rounded-full border-2
          border-secondary/60
          bg-primary/5 p-1
          sm:size-28 lg:size-32
        "
        >
          <div
            className="
            relative flex h-full w-full
            items-center justify-center
            overflow-hidden rounded-full
            bg-primary/10
          "
          >
            {showImage ? (
              <Image
                src={image}
                alt={
                  member.isDemoImage
                    ? "Illustrated profile avatar"
                    : member.name || member.designation
                }
                fill
                unoptimized
                sizes="128px"
                className="
                  object-cover object-center
                  transition-transform
                  duration-300
                  group-hover:scale-105
                "
                onError={() => setFailedImage(image)}
              />
            ) : (
              <Icon size={36} strokeWidth={1.7} className="text-primary" />
            )}
          </div>
        </div>

        {/* Demo Image Label */}

        {showImage && member.isDemoImage && (
          <p className="mb-2 text-[10px] text-gray-500">Illustrated profile</p>
        )}

        {/* ==================================
            ENGLISH NAME
        ================================== */}

        <h3
          className="
          w-full break-words
          font-serif text-base
          font-bold leading-snug
          text-primary sm:text-lg
        "
        >
          {member.name || member.designation}
        </h3>

        {/* ==================================
            URDU NAME
        ================================== */}

        {member.urduName && (
          <p
            lang="ur"
            dir="rtl"
            className="
              mt-1.5 w-full break-words
              text-lg leading-relaxed
              font-medium text-primary
              sm:text-xl
            "
          >
            {member.urduName}
          </p>
        )}

        {/* ==================================
            DESIGNATION
        ================================== */}

        <div
          className="
          mt-3 inline-flex max-w-full
          items-center justify-center
          gap-1.5 rounded-full
          border border-secondary/20
          bg-secondary/10
          px-3 py-1.5
          text-xs font-semibold
          text-primary
        "
        >
          <Icon size={13} className="shrink-0" />

          <span className="min-w-0 break-words">{member.designation}</span>
        </div>

        {/* Divider */}

        <div
          className="
          my-3 h-px w-10
          shrink-0 bg-secondary/50
        "
        />

        {/* ==================================
            DESCRIPTION
        ================================== */}

        <p
          className="
          w-full flex-1 break-words
          text-xs leading-6
          text-gray-600 sm:text-sm
        "
        >
          {member.description}
        </p>

        {/* ==================================
            PHONE NUMBER
        ================================== */}

        {phoneNumber && (
          <div
            className="
            mt-4 w-full
            border-t border-border pt-3
          "
          >
            <a
              href={`tel:${phoneNumber}`}
              aria-label={`Call ${member.name}`}
              className="
                flex min-h-10 w-full
                items-center justify-center
                gap-2 rounded-lg
                border border-primary/15
                bg-primary/5
                px-3 py-2
                text-xs font-semibold
                text-primary
                transition-colors
                hover:border-primary
                hover:bg-primary
                hover:text-white
                sm:text-sm
              "
            >
              <Phone size={15} className="shrink-0" />

              <span className="break-all">{phone}</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
