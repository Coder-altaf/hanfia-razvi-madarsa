
import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";

import {
  Home,
  ChevronRight,
  Bell,
  CalendarDays,
  FileText,
  Download,
  Eye,
  ArrowLeft,
  ArrowRight,
  Info,
} from "lucide-react";

import { notices } from "@/data/notices";

export const metadata: Metadata = {
  title: "Notice Details | MAKTAB HANFIA RAZWIA",
  description:
    "View detailed announcements and important notices from Maktab Hanfia Razwia.",
};

interface NoticeDetailsPageProps {
  searchParams: Promise<{
    id?: string | string[];
  }>;
}

// VALIDATE ATTACHMENT URL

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

// NOTICE DETAILS

async function NoticeDetails({
  searchParams,
}: NoticeDetailsPageProps) {
  const params = await searchParams;

  const noticeId = Array.isArray(params.id)
    ? params.id[0]
    : params.id;

  const notice = notices.find(
    (item) =>
      item.id === noticeId && item.isActive
  );

  // NOTICE NOT FOUND

  if (!notice) {
    return (
      <section className="bg-background px-4 py-8">
        <div className="mx-auto max-w-md rounded-xl border border-border bg-surface p-5 text-center">
          <Bell
            size={32}
            className="mx-auto mb-3 text-primary"
          />

          <h1 className="font-serif text-xl font-bold text-primary">
            Notice Not Found
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            The requested notice is unavailable
            or has been removed.
          </p>

          <Link
            href="/notices"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
          >
            <ArrowLeft size={15} />
            Back to All Notices
          </Link>
        </div>
      </section>
    );
  }

  // RELATED NOTICES

  const relatedNotices = notices
    .filter(
      (item) =>
        item.isActive && item.id !== notice.id
    )
    .sort(
      (a, b) =>
        Number(b.category === notice.category) -
        Number(a.category === notice.category)
    )
    .slice(0, 4);

  const content = notice.content?.length
    ? notice.content
    : [notice.description];

  const attachmentUrl = getAttachmentUrl(
    notice.attachment?.url
  );

  return (
    <>
      {/* PAGE HERO */}

      <section className="relative isolate overflow-hidden bg-primary-dark">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[url('/images/banners/islamic-corner-pattern.png')] bg-right-top bg-no-repeat opacity-20"
        />

        <div className="relative mx-auto max-w-[1100px] px-4 py-5 sm:px-6 md:py-7">
          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex flex-wrap items-center gap-1.5 text-xs"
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

            <Link
              href="/notices"
              className="text-white/80 hover:text-secondary"
            >
              Notices
            </Link>

            <ChevronRight
              size={12}
              className="text-white/50"
            />

            <span
              aria-current="page"
              className="text-secondary"
            >
              Notice Details
            </span>
          </nav>

          <h1 className="font-serif text-[26px] font-bold leading-tight text-white md:text-[30px]">
            Notice Details
          </h1>

          <div className="mt-2.5 h-0.5 w-10 rounded-full bg-secondary" />
        </div>
      </section>

      {/* MAIN CONTENT */}

      <section className="bg-background py-4 md:py-6">
        <div className="mx-auto w-full max-w-[1100px] px-3 sm:px-6">
          <div
            className={`grid items-start gap-4 ${
              relatedNotices.length > 0
                ? "lg:grid-cols-[minmax(0,1fr)_280px]"
                : "grid-cols-1"
            }`}
          >

            {/* NOTICE ARTICLE */}

            <article className="min-w-0 rounded-xl border border-border bg-surface p-4 sm:p-5">

              {/* BADGES */}

              <div className="mb-3 flex flex-wrap items-center gap-1.5">
                {notice.category && (
                  <span className="rounded-md bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary">
                    {notice.category}
                  </span>
                )}

                {notice.isImportant && (
                  <span className="rounded-md bg-red-50 px-2 py-1 text-[11px] font-semibold text-red-700">
                    Important Notice
                  </span>
                )}

                {notice.isDemo && (
                  <span className="rounded-md bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-700">
                    Sample Notice
                  </span>
                )}
              </div>

              {/* TITLE */}

              <h2 className="break-words font-serif text-xl font-bold leading-tight text-primary md:text-2xl">
                {notice.title}
              </h2>

              {/* PUBLISHED DATE */}

              {notice.publishedDate && (
                <div className="mt-2.5 flex items-center gap-1.5 text-xs text-gray-500">
                  <CalendarDays
                    size={15}
                    className="shrink-0 text-primary"
                  />

                  Published: {notice.publishedDate}
                </div>
              )}

              {/* NOTICE CONTENT */}

              <div className="mt-4 space-y-3 border-t border-border pt-4">
                {content.map((paragraph, index) => (
                  <p
                    key={index}
                    className="whitespace-pre-line break-words text-sm leading-6 text-gray-600 sm:leading-7"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* DEMO WARNING */}

              {notice.isDemo && (
                <div className="mt-4 flex items-start gap-2 rounded-lg border border-secondary/25 bg-[#fcf5e1] p-3">
                  <Info
                    size={17}
                    className="mt-0.5 shrink-0 text-primary"
                  />

                  <p className="text-xs leading-5 text-gray-600">
                    This is a sample notice for website
                    demonstration. It is not an official
                    announcement.
                  </p>
                </div>
              )}

              {/* PDF ATTACHMENT */}

              {notice.attachment && attachmentUrl && (
                <div className="mt-5 border-t border-border pt-4">
                  <h3 className="mb-3 font-serif text-lg font-bold text-primary">
                    Notice Attachment
                  </h3>

                  <div className="rounded-lg border border-secondary/25 bg-[#f7f5ec] p-3 sm:p-4">

                    {/* FILE INFORMATION */}

                    <div className="flex items-center gap-3">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-700">
                        <FileText size={23} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="break-words text-sm font-semibold text-primary">
                          {notice.attachment.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          PDF Document
                        </p>
                      </div>
                    </div>

                    {/* PDF ACTION BUTTONS */}

                    <div className="mt-3 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">

                      {/* VIEW PDF */}

                      <a
                        href={attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-primary px-3 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/5 sm:text-sm"
                      >
                        <Eye size={17} />
                        View PDF
                      </a>

                      {/* DOWNLOAD PDF */}

                      {attachmentUrl.startsWith("/") && (
                        <a
                          href={attachmentUrl}
                          download
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary-dark sm:text-sm"
                        >
                          <Download size={17} />
                          Download PDF
                        </a>
                      )}

                    </div>
                  </div>
                </div>
              )}

              {/* BACK BUTTON */}

              <div className="mt-5 border-t border-border pt-3">
                <Link
                  href="/notices"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-secondary"
                >
                  <ArrowLeft size={15} />
                  Back to All Notices
                </Link>
              </div>
            </article>

            {/* RELATED NOTICES */}

            {relatedNotices.length > 0 && (
              <aside className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface">
                <div className="bg-primary px-3 py-3">
                  <h2 className="flex items-center gap-2 font-serif text-base font-bold text-white">
                    <Bell size={17} />
                    Related Notices
                  </h2>
                </div>

                <div className="divide-y divide-border">
                  {relatedNotices.map((item) => (
                    <Link
                      key={item.id}
                      href={`/notices/details?id=${encodeURIComponent(
                        item.id
                      )}`}
                      className="group flex items-start gap-2.5 p-3 transition-colors hover:bg-background"
                    >
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                        <Bell size={15} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="break-words text-sm font-semibold leading-5 text-primary group-hover:text-secondary">
                          {item.title}
                        </h3>

                        {item.category && (
                          <p className="mt-1 text-[11px] text-gray-500">
                            {item.category}
                          </p>
                        )}

                        {item.isDemo && (
                          <p className="mt-1 text-[11px] text-amber-700">
                            Sample Notice
                          </p>
                        )}
                      </div>

                      <ArrowRight
                        size={13}
                        className="mt-1 shrink-0 text-primary"
                      />
                    </Link>
                  ))}
                </div>

                <div className="border-t border-border p-3">
                  <Link
                    href="/notices"
                    className="flex min-h-10 w-full items-center justify-center gap-1.5 rounded-md border border-primary px-3 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-white"
                  >
                    View All Notices
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </aside>
            )}

          </div>
        </div>
      </section>
    </>
  );
}

// PAGE WITH SUSPENSE

export default function NoticeDetailsPage({
  searchParams,
}: NoticeDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="bg-background py-8 text-center text-sm text-primary"
        >
          Loading notice...
        </div>
      }
    >
      <NoticeDetails searchParams={searchParams} />
    </Suspense>
  );
}
