
"use client";

import { useState } from "react";

import {
  ClipboardList,
  CircleCheck,
  RotateCcw,
} from "lucide-react";

import {
  admissionGuidelinesData,
} from "@/data/admission-guidelines";

export default function DocumentChecklist() {
  const documents =
    admissionGuidelinesData.documents;

  const [checkedDocuments, setCheckedDocuments] =
    useState<string[]>([]);

  const toggleDocument = (documentId: string) => {
    setCheckedDocuments((previous) =>
      previous.includes(documentId)
        ? previous.filter((id) => id !== documentId)
        : [...previous, documentId]
    );
  };

  const progress =
    documents.length > 0
      ? Math.round(
          (checkedDocuments.length / documents.length) * 100
        )
      : 0;

  return (
    <section className="bg-[#f7f5ec] py-5 md:py-7">

      <div className="mx-auto w-full max-w-[900px] px-3 sm:px-6">

        <div className="rounded-xl border border-border bg-white p-3 sm:p-4">

          {/* Heading */}

          <div className="flex items-start gap-2.5">

            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

              <ClipboardList size={21} />

            </div>

            <div className="min-w-0">

              <h2 className="font-serif text-lg font-bold text-primary md:text-xl">
                Document Checklist
              </h2>

              <p className="mt-1 text-xs leading-5 text-gray-500">
                Confirm the final document requirements
                with the admission office.
              </p>

            </div>

          </div>

          {/* Progress Card */}

          <div className="my-3 rounded-lg bg-[#f7f5ec] p-3">

            <div className="mb-2 flex items-center justify-between gap-2">

              <span className="text-xs font-semibold text-primary sm:text-sm">
                Preparation Progress
              </span>

              <span className="text-sm font-bold text-primary">
                {progress}%
              </span>

            </div>

            <div
              role="progressbar"
              aria-label="Document preparation progress"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-1.5 overflow-hidden rounded-full bg-primary/10"
            >

              <div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-primary transition-all duration-300"
              />

            </div>

            <div className="mt-2 flex items-center justify-between gap-2">

              <p className="text-[11px] text-gray-500 sm:text-xs">

                {checkedDocuments.length} of{" "}
                {documents.length} items checked

              </p>

              <button
                type="button"
                onClick={() => setCheckedDocuments([])}
                disabled={checkedDocuments.length === 0}
                className="inline-flex min-h-8 items-center gap-1 rounded px-2 text-xs font-medium text-primary hover:bg-primary/5"
              >
                <RotateCcw size={13} />

                Reset
              </button>

            </div>

          </div>

          {/* Document List */}

          <div className="space-y-2">

            {documents.map((document) => {

              const checked =
                checkedDocuments.includes(document.id);

              return (

                <label
                  key={document.id}
                  className={`
                    flex cursor-pointer items-start
                    gap-2.5 rounded-lg border p-3
                    transition-colors
                    ${
                      checked
                        ? "border-green-200 bg-green-50"
                        : "border-border hover:bg-[#f7f5ec]"
                    }
                  `}
                >

                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleDocument(document.id)
                    }
                    className="mt-0.5 size-4 shrink-0 cursor-pointer accent-green-800"
                  />

                  <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap items-center gap-1.5">

                      <h3 className="break-words text-xs font-semibold text-primary sm:text-sm">
                        {document.name}
                      </h3>

                      <span className="rounded bg-primary/5 px-1.5 py-0.5 text-[10px] font-medium text-gray-600">

                        {document.requirement === "if-applicable"
                          ? "If Applicable"
                          : "Confirm Requirement"}

                      </span>

                    </div>

                    <p className="mt-1 break-words text-xs leading-5 text-gray-500">
                      {document.description}
                    </p>

                  </div>

                  {checked && (

                    <CircleCheck
                      size={17}
                      className="shrink-0 text-green-700"
                    />

                  )}

                </label>

              );
            })}

          </div>

          {/* Disclaimer */}

          <p className="mt-3 text-[11px] leading-5 text-gray-500">

            This checklist is for personal preparation
            only. Checking an item does not upload or
            verify any document.

          </p>

        </div>

      </div>

    </section>
  );
}
