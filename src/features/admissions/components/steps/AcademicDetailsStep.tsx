"use client";

import {
  BookOpen,
  School,
  Info,
} from "lucide-react";

import type {
  AdmissionApplicationData,
  AdmissionFieldErrors,
  PreviousEducationType,
} from "@/types/admission";

import {
  previousEducationOptions,
} from "@/data/admission-application";

import AdmissionField, {
  type AdmissionChangeHandler,
} from "../shared/AdmissionField";

interface AcademicDetailsStepProps {
  data: AdmissionApplicationData;
  errors?: AdmissionFieldErrors;
  onChange: AdmissionChangeHandler;
}

export default function AcademicDetailsStep({
  data,
  errors = {},
  onChange,
}: AcademicDetailsStepProps) {

  const hasPreviousEducation =
    data.previousEducationType !== "" &&
    data.previousEducationType !== "new-student";

  return (
    <div className="space-y-5">

      {/* Heading */}

      <div className="flex items-start gap-3">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

          <BookOpen size={22} />

        </div>

        <div>

          <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl">

            Academic Details

          </h2>

          <p className="mt-1 text-xs leading-5 text-gray-500">

            Provide the student's previous educational information.

          </p>

        </div>

      </div>

      {/* Education Type */}

      <section className="rounded-xl border border-border p-3 sm:p-4">

        <AdmissionField
          label="Previous Education Type"
          name="previousEducationType"
          type="select"
          value={data.previousEducationType}
          options={previousEducationOptions}
          required
          error={errors.previousEducationType}
          onChange={(value) =>
            onChange(
              "previousEducationType",
              value as PreviousEducationType
            )
          }
        />

        {data.previousEducationType === "new-student" && (

          <div className="mt-3 flex items-start gap-2 rounded-lg bg-primary/5 p-3">

            <Info
              size={17}
              className="shrink-0 text-primary"
            />

            <p className="text-xs leading-5 text-gray-600">

              Previous institution details are not required
              for students beginning their education.

            </p>

          </div>

        )}

      </section>

      {/* Previous Institution */}

      {hasPreviousEducation && (

        <section className="rounded-xl border border-border p-3 sm:p-4">

          <div className="mb-4 flex items-center gap-2 text-primary">

            <School size={18} />

            <h3 className="text-sm font-semibold">

              Previous Education Information

            </h3>

          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">

            <div className="sm:col-span-2">

              <AdmissionField
                label="Previous School / Madarsa Name"
                name="previousInstitution"
                value={data.previousInstitution}
                placeholder="Enter previous institution name"
                error={errors.previousInstitution}
                onChange={(value) =>
                  onChange("previousInstitution", value)
                }
              />

            </div>

            <AdmissionField
              label="Previous Class"
              name="previousClass"
              value={data.previousClass}
              placeholder="Enter previous class"
              error={errors.previousClass}
              onChange={(value) =>
                onChange("previousClass", value)
              }
            />

            <AdmissionField
              label="Educational Qualification"
              name="qualification"
              value={data.qualification}
              placeholder="Enter qualification"
              error={errors.qualification}
              onChange={(value) =>
                onChange("qualification", value)
              }
            />

            <AdmissionField
              label="Passing Year"
              name="previousPassingYear"
              type="number"
              value={data.previousPassingYear}
              placeholder="Enter passing year"
              min="1900"
              max={String(new Date().getFullYear())}
              error={errors.previousPassingYear}
              onChange={(value) =>
                onChange("previousPassingYear", value)
              }
            />

            <AdmissionField
              label="Marks Percentage"
              name="previousPercentage"
              type="number"
              inputMode="decimal"
              value={data.previousPercentage}
              placeholder="Enter percentage"
              min="0"
              max="100"
              error={errors.previousPercentage}
              onChange={(value) =>
                onChange("previousPercentage", value)
              }
            />

            <div className="sm:col-span-2">

              <AdmissionField
                label="Previous Registration / Roll Number"
                name="previousRegistrationNumber"
                value={data.previousRegistrationNumber}
                placeholder="Enter registration or roll number"
                error={errors.previousRegistrationNumber}
                onChange={(value) =>
                  onChange("previousRegistrationNumber", value)
                }
              />

            </div>

          </div>

        </section>

      )}

      {/* Other Educational Details */}

      <section className="rounded-xl border border-border p-3 sm:p-4">

        <h3 className="mb-4 text-sm font-semibold text-primary">

          Additional Educational Information

        </h3>

        <div className="grid gap-3 sm:grid-cols-2">

          <AdmissionField
            label="Previous Quran Education"
            name="previousQuranEducation"
            type="select"
            value={data.previousQuranEducation}
            options={[
              {
                label: "No Previous Quran Education",
                value: "none",
              },
              {
                label: "Basic Qaida",
                value: "qaida",
              },
              {
                label: "Nazra Quran",
                value: "nazra",
              },
              {
                label: "Tajweed",
                value: "tajweed",
              },
              {
                label: "Partial Hifz",
                value: "partial-hifz",
              },
              {
                label: "Completed Hifz",
                value: "completed-hifz",
              },
              {
                label: "Other",
                value: "other",
              },
            ]}
            error={errors.previousQuranEducation}
            onChange={(value) =>
              onChange("previousQuranEducation", value)
            }
          />

          <div className="sm:col-span-2">

            <AdmissionField
              label="Special Educational Assistance (Optional)"
              name="specialAssistance"
              type="textarea"
              rows={3}
              value={data.specialAssistance}
              placeholder="Mention learning or accessibility assistance, if required"
              maxLength={500}
              error={errors.specialAssistance}
              onChange={(value) =>
                onChange("specialAssistance", value)
              }
            />

          </div>

        </div>

      </section>

    </div>
  );
}