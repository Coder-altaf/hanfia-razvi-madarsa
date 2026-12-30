"use client";

import {
  GraduationCap,
  BookOpen,
  House,
  Info,
  CircleCheck,
} from "lucide-react";

import type {
  AdmissionApplicationData,
  AdmissionFieldErrors,
  AdmissionType,
  AccommodationType,
} from "@/types/admission";

import {
  academicSessionOptions,
  admissionTypeOptions,
  accommodationOptions,
} from "@/data/admission-application";

import {
  educationPrograms,
} from "@/data/education";

import AdmissionField, {
  type AdmissionChangeHandler,
} from "../shared/AdmissionField";

interface CourseSelectionStepProps {
  data: AdmissionApplicationData;
  errors?: AdmissionFieldErrors;
  onChange: AdmissionChangeHandler;
}

export default function CourseSelectionStep({
  data,
  errors = {},
  onChange,
}: CourseSelectionStepProps) {

  const programs = educationPrograms
    .filter((program) => program.isActive)
    .sort(
      (a, b) => a.displayOrder - b.displayOrder
    );

  const selectedProgram = programs.find(
    (program) => program.id === data.programId
  );

  const programOptions = programs.map(
    (program) => ({
      label: program.title,
      value: program.id,
    })
  );

  return (
    <div className="space-y-5">

      {/* Heading */}

      <div className="flex items-start gap-3">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

          <GraduationCap size={23} />

        </div>

        <div>

          <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl">

            Course & Admission Selection

          </h2>

          <p className="mt-1 text-xs leading-5 text-gray-500">

            Select the preferred educational program
            and admission details.

          </p>

        </div>

      </div>

      {/* Admission Information */}

      <section className="rounded-xl border border-border p-3 sm:p-4">

        <div className="mb-4 flex items-center gap-2 text-primary">

          <GraduationCap size={19} />

          <h3 className="text-sm font-semibold">

            Admission Information

          </h3>

        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">

          <AdmissionField
            label="Academic Session"
            name="academicSession"
            type="select"
            value={data.academicSession}
            options={academicSessionOptions}
            required
            error={errors.academicSession}
            onChange={(value) =>
              onChange("academicSession", value)
            }
          />

          <AdmissionField
            label="Admission Type"
            name="admissionType"
            type="select"
            value={data.admissionType}
            options={admissionTypeOptions}
            required
            error={errors.admissionType}
            onChange={(value) =>
              onChange(
                "admissionType",
                value as AdmissionType
              )
            }
          />

          <div className="sm:col-span-2">

            <AdmissionField
              label="Select Educational Program"
              name="programId"
              type="select"
              value={data.programId}
              options={programOptions}
              required
              error={errors.programId}
              onChange={(value) => {
                onChange("programId", value);
                onChange("admissionClass", "");
                onChange("preferredBatch", "");
              }}
            />

          </div>

          <AdmissionField
            label="Preferred Admission Class"
            name="admissionClass"
            value={data.admissionClass}
            placeholder="Enter preferred class"
            error={errors.admissionClass}
            onChange={(value) =>
              onChange("admissionClass", value)
            }
          />

          <AdmissionField
            label="Preferred Batch"
            name="preferredBatch"
            value={data.preferredBatch}
            placeholder="Enter preferred batch"
            error={errors.preferredBatch}
            onChange={(value) =>
              onChange("preferredBatch", value)
            }
          />

        </div>

        {programs.length === 0 && (

          <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">

            No educational programs are currently listed.
            Please contact the admission office.

          </p>

        )}

      </section>

      {/* Selected Course */}

      {selectedProgram && (

        <article className="rounded-xl border border-green-200 bg-green-50 p-3 sm:p-4">

          <div className="mb-3 flex items-center gap-2 text-green-800">

            <CircleCheck size={18} />

            <span className="text-xs font-semibold">

              Selected Educational Program

            </span>

          </div>

          <div className="flex items-start gap-3">

            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

              <BookOpen size={21} />

            </div>

            <div className="min-w-0">

              <h3 className="font-serif text-base font-bold text-primary sm:text-lg">

                {selectedProgram.title}

              </h3>

              <span className="mt-1 inline-block rounded-md bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary">

                {selectedProgram.category}

              </span>

              <p className="mt-2 text-xs leading-6 text-gray-600 sm:text-sm">

                {selectedProgram.description}

              </p>

            </div>

          </div>

        </article>

      )}

      {/* Accommodation */}

      <section className="rounded-xl border border-border p-3 sm:p-4">

        <div className="mb-4 flex items-center gap-2 text-primary">

          <House size={18} />

          <h3 className="text-sm font-semibold">

            Accommodation Preference

          </h3>

        </div>

        <AdmissionField
          label="Accommodation Type"
          name="accommodationType"
          type="select"
          value={data.accommodationType}
          options={accommodationOptions}
          required
          error={errors.accommodationType}
          onChange={(value) =>
            onChange(
              "accommodationType",
              value as AccommodationType
            )
          }
        />

        {data.accommodationType === "hostel" && (

          <div className="mt-3 rounded-lg border border-secondary/20 bg-[#fcf5e1] p-3">

            <h4 className="text-xs font-semibold text-primary">

              Hostel Accommodation

            </h4>

            <p className="mt-1 text-xs leading-5 text-gray-600">

              Hostel accommodation is subject to availability,
              eligibility and approval by the madarsa office.

            </p>

          </div>

        )}

      </section>

      {/* Important Information */}

      <div className="flex items-start gap-2 rounded-lg bg-[#fcf5e1] p-3">

        <Info
          size={18}
          className="mt-0.5 shrink-0 text-primary"
        />

        <p className="text-xs leading-5 text-gray-600">

          Course, class, batch and accommodation preferences
          are subject to final institutional approval.

        </p>

      </div>

    </div>
  );
}