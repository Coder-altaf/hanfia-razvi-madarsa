
import type { Metadata } from "next";
import Link from "next/link";

import {
  Bell,
  Home,
  ChevronRight,
  CalendarDays,
  ArrowRight,
  FileText,
  Download,
  Eye,
} from "lucide-react";

import { notices } from "@/data/notices";

export const metadata: Metadata = {
  title: "Notices & Announcements | MAKTAB HANFIA RAZWIA",
  description:
    "Official announcements, admission notices, examination information and events from Maktab Hanfia Razwia.",
};

function getAttachmentUrl(value?: string) {
  if (!value || /[\u0000-\u001F\u007F\\]/.test(value)) {
    return null;
  }

  if (value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }

  if (value.startsWith("https://")) {
    return value;
  }

  return null;
}

export default function NoticesPage() {
  const activeNotices = notices.filter(
    (notice) => notice.isActive
  );

  return (
    <>
      {/* PAGE HERO */}

      <section className="relative isolate overflow-hidden bg-primary-dark">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[url('/images/banners/islamic-corner-pattern.png')] bg-right-top bg-no-repeat opacity-20"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 py-5 text-center sm:px-6 md:py-7">
          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex items-center justify-center gap-1.5 text-xs"
          >
            <Link
              href="/"
              className="flex items-center gap-1 text-white/80 hover:text-secondary"
            >
              <Home size={13} />
              Home
            </Link>

            <ChevronRight
              size={12}
              className="text-white/50"
            />

            <span
              aria-current="page"
              className="text-secondary"
            >
              Notices
            </span>
          </nav>

          <h1 className="font-serif text-[26px] font-bold leading-tight text-white md:text-[32px]">
            Notices & Announcements
          </h1>

          <div className="my-2.5 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-secondary" />

            <span className="size-1.5 rotate-45 border border-secondary" />

            <span className="h-px w-8 bg-secondary" />
          </div>

          <p className="mx-auto max-w-lg text-xs leading-5 text-white/80 sm:text-sm sm:leading-6">
            Stay informed about admissions, examinations,
            important announcements and upcoming events.
          </p>
        </div>
      </section>

      {/* NOTICE LIST */}

      <section className="bg-background py-5 md:py-7">
        <div className="mx-auto w-full max-w-[1000px] px-3 sm:px-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-primary md:text-[23px]">
              <Bell size={20} />
              Latest Notices
            </h2>

            <span className="text-xs text-gray-500">
              {activeNotices.length} Notices
            </span>
          </div>

          {/* EMPTY STATE */}

          {activeNotices.length === 0 && (
            <div className="rounded-xl border border-dashed border-border bg-surface px-4 py-8 text-center">
              <Bell
                size={28}
                className="mx-auto mb-3 text-primary"
              />

              <h3 className="font-serif text-lg font-bold text-primary">
                No Notices Available
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Please check again later.
              </p>
            </div>
          )}

          {/* NOTICE CARDS */}

          <div className="space-y-3">
            {activeNotices.map((notice) => {
              const attachmentUrl = getAttachmentUrl(
                notice.attachment?.url
              );

              const detailsUrl = `/notices/details?id=${encodeURIComponent(
                notice.id
              )}`;

              return (
                <article
                  key={notice.id}
                  className="group rounded-lg border border-border bg-surface p-3 transition-shadow hover:border-secondary/50 hover:shadow-sm sm:p-4"
                >
                  <div className="flex items-start gap-3">

                    {/* NOTICE ICON */}

                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary sm:size-10">
                      <Bell size={18} />
                    </div>

                    {/* NOTICE INFORMATION */}

                    <div className="min-w-0 flex-1">

                      {/* BADGES */}

                      <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                        {notice.category && (
                          <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                            {notice.category}
                          </span>
                        )}

                        {notice.isImportant && (
                          <span className="rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">
                            Important
                          </span>
                        )}

                        {notice.isDemo && (
                          <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                            Sample Notice
                          </span>
                        )}
                      </div>

                      {/* TITLE */}

                      <h3 className="break-words font-serif text-base font-bold text-primary sm:text-lg">
                        <Link
                          href={detailsUrl}
                          className="hover:text-secondary"
                        >
                          {notice.title}
                        </Link>
                      </h3>

                      <p className="mt-1.5 break-words text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                        {notice.description}
                      </p>

                      {/* DATE */}

                      {notice.publishedDate && (
                        <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
                          <CalendarDays size={14} />
                          {notice.publishedDate}
                        </div>
                      )}

                      {/* ATTACHMENT INFORMATION */}

                      {notice.attachment && attachmentUrl && (
                        <div className="mt-2.5 flex items-center gap-2 rounded-md border border-secondary/20 bg-[#f7f5ec] px-2.5 py-2">
                          <FileText
                            size={17}
                            className="shrink-0 text-primary"
                          />

                          <span className="min-w-0 break-words text-xs font-medium text-primary">
                            {notice.attachment.name}
                          </span>
                        </div>
                      )}

                      {/* ACTION BUTTONS */}

                      <div className="mt-3 flex flex-wrap items-center gap-2">

                        {/* VIEW PDF */}

                        {attachmentUrl && (
                          <a
                            href={attachmentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-primary/25 px-3 py-2 text-xs font-semibold text-primary hover:bg-primary/5"
                          >
                            <Eye size={15} />
                            View PDF
                          </a>
                        )}

                        {/* DOWNLOAD PDF */}

                        {attachmentUrl?.startsWith("/") && (
                          <a
                            href={attachmentUrl}
                            download
                            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-dark"
                          >
                            <Download size={15} />
                            Download PDF
                          </a>
                        )}

                        {/* VIEW DETAILS */}

                        <Link
                          href={detailsUrl}
                          className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-primary/25 px-3 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-white sm:ml-auto"
                        >
                          View Details
                          <ArrowRight size={14} />
                        </Link>

                      </div>

                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
