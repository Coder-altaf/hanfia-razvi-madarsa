"use client";

import Link from "next/link";

import {
  ClipboardCheck,
  UserRound,
  UsersRound,
  MapPin,
  BookOpen,
  GraduationCap,
  FileText,
  Wallet,
  Pencil,
  CircleCheck,
  ShieldCheck,
  Info,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type {
  AdmissionApplicationData,
  AdmissionApplicationDocument,
  AdmissionFieldErrors,
  AdmissionStepId,
} from "@/types/admission";

import {
  genderOptions,
  relationshipOptions,
  previousEducationOptions,
  admissionTypeOptions,
  accommodationOptions,
  academicSessionOptions,
} from "@/data/admission-application";

import {
  educationPrograms,
} from "@/data/education";

import type {
  AdmissionChangeHandler,
} from "../shared/AdmissionField";

// ==========================================
// TYPES
// ==========================================

interface ReviewApplicationStepProps {
  data: AdmissionApplicationData;

  documents: AdmissionApplicationDocument[];

  errors?: AdmissionFieldErrors;

  onChange: AdmissionChangeHandler;

  onEdit: (step: AdmissionStepId) => void;
}

interface ReviewItem {
  label: string;
  value?: string;
}

interface ReviewSectionProps {
  title: string;
  icon: LucideIcon;
  items: ReviewItem[];
  onEdit: () => void;
}

// ==========================================
// HELPERS
// ==========================================

function getOptionLabel(
  options: readonly {
    label: string;
    value: string;
  }[],
  value: string
) {

  return options.find(
    (option) => option.value === value
  )?.label || value;

}

function formatDate(value: string) {

  if (!value) return "";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);

}

// ==========================================
// REUSABLE REVIEW SECTION
// ==========================================

function ReviewSection({
  title,
  icon: Icon,
  items,
  onEdit,
}: ReviewSectionProps) {

  const visibleItems = items.filter(
    (item) => item.value?.trim()
  );

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface">

      {/* Section Header */}

      <div className="flex items-center justify-between gap-3 border-b border-border bg-primary/5 px-3 py-2.5 sm:px-4">

        <div className="flex min-w-0 items-center gap-2 text-primary">

          <Icon
            size={18}
            className="shrink-0"
          />

          <h3 className="text-sm font-semibold">

            {title}

          </h3>

        </div>

        <button
          type="button"
          onClick={onEdit}
          className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-md border border-primary/15 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10"
        >

          <Pencil size={13} />

          Edit

        </button>

      </div>

      {/* Section Details */}

      {visibleItems.length > 0 ? (

        <dl className="grid gap-3 p-3 sm:grid-cols-2 sm:p-4">

          {visibleItems.map((item) => (

            <div
              key={item.label}
              className="min-w-0"
            >

              <dt className="text-[11px] text-gray-500 sm:text-xs">

                {item.label}

              </dt>

              <dd className="mt-1 break-words text-sm font-medium text-primary">

                {item.value}

              </dd>

            </div>

          ))}

        </dl>

      ) : (

        <p className="p-4 text-xs text-gray-500">

          No information provided.

        </p>

      )}

    </section>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function ReviewApplicationStep({
  data,
  documents,
  errors = {},
  onChange,
  onEdit,
}: ReviewApplicationStepProps) {

  const selectedProgram = educationPrograms.find(
    (program) => program.id === data.programId
  );

  const selectedDocuments = documents.filter(
    (document) => document.file !== null
  );

  const permanentAddress = [
    data.houseNumber,
    data.village,
    data.postOffice,
    data.policeStation,
    data.block,
    data.district,
    data.state,
    data.pinCode,
    data.country,
  ]
    .filter(Boolean)
    .join(", ");

  const correspondenceAddress =
    data.sameAsPermanentAddress

      ? permanentAddress

      : [
          data.correspondenceAddress.houseNumber,
          data.correspondenceAddress.village,
          data.correspondenceAddress.postOffice,
          data.correspondenceAddress.policeStation,
          data.correspondenceAddress.block,
          data.correspondenceAddress.district,
          data.correspondenceAddress.state,
          data.correspondenceAddress.pinCode,
          data.correspondenceAddress.country,
        ]
          .filter(Boolean)
          .join(", ");

  const hasPreviousEducation =
    data.previousEducationType !== "" &&
    data.previousEducationType !== "new-student";

  return (
    <div className="space-y-4">

      {/* ==================================
          STEP HEADING
      ================================== */}

      <div className="flex items-start gap-3">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

          <ClipboardCheck size={22} />

        </div>

        <div>

          <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl">

            Review Your Application

          </h2>

          <p className="mt-1 text-xs leading-5 text-gray-500">

            Verify your information before completing
            the application preview.

          </p>

        </div>

      </div>

      {/* Important Information */}

      <div className="flex items-start gap-2 rounded-lg border border-secondary/20 bg-[#fcf5e1] p-3">

        <Info
          size={18}
          className="mt-0.5 shrink-0 text-primary"
        />

        <p className="text-xs leading-5 text-gray-600">

          Please review all information carefully.
          Use the Edit buttons to correct any details.
          This application is currently a frontend preview.

        </p>

      </div>

      {/* ==================================
          STUDENT DETAILS
      ================================== */}

      <ReviewSection
        title="Student Details"
        icon={UserRound}
        onEdit={() => onEdit("student")}
        items={[
          {
            label: "Student Full Name",
            value: data.studentName,
          },
          {
            label: "Name in Urdu",
            value: data.urduName,
          },
          {
            label: "Date of Birth",
            value: formatDate(data.dateOfBirth),
          },
          {
            label: "Gender",
            value: getOptionLabel(
              genderOptions,
              data.gender
            ),
          },
          {
            label: "Blood Group",
            value: data.bloodGroup,
          },
          {
            label: "Nationality",
            value: data.nationality,
          },
          {
            label: "Mother Tongue",
            value: data.motherTongue,
          },
        ]}
      />

      {/* ==================================
          GUARDIAN DETAILS
      ================================== */}

      <ReviewSection
        title="Parents & Guardian Details"
        icon={UsersRound}
        onEdit={() => onEdit("guardian")}
        items={[
          {
            label: "Father's Name",
            value: data.fatherName,
          },
          {
            label: "Father's Occupation",
            value: data.fatherOccupation,
          },
          {
            label: "Mother's Name",
            value: data.motherName,
          },
          {
            label: "Mother's Occupation",
            value: data.motherOccupation,
          },
          {
            label: "Guardian Name",
            value: data.guardianName,
          },
          {
            label: "Relationship",
            value: getOptionLabel(
              relationshipOptions,
              data.relationship
            ),
          },
          {
            label: "Mobile Number",
            value: data.mobile,
          },
          {
            label: "Alternate Mobile",
            value: data.alternateMobile,
          },
          {
            label: "WhatsApp Number",
            value: data.whatsapp,
          },
          {
            label: "Emergency Contact",
            value: data.emergencyContact,
          },
          {
            label: "Email Address",
            value: data.email,
          },
        ]}
      />

      {/* ==================================
          ADDRESS DETAILS
      ================================== */}

      <ReviewSection
        title="Address Details"
        icon={MapPin}
        onEdit={() => onEdit("address")}
        items={[
          {
            label: "Permanent Address",
            value: permanentAddress,
          },
          {
            label: "Correspondence Address",
            value: data.sameAsPermanentAddress
              ? "Same as Permanent Address"
              : correspondenceAddress,
          },
        ]}
      />

      {/* ==================================
          ACADEMIC DETAILS
      ================================== */}

      <ReviewSection
        title="Previous Academic Details"
        icon={BookOpen}
        onEdit={() => onEdit("academic")}
        items={[
          {
            label: "Previous Education Type",
            value: getOptionLabel(
              previousEducationOptions,
              data.previousEducationType
            ),
          },

          ...(hasPreviousEducation
            ? [
                {
                  label: "Previous Institution",
                  value: data.previousInstitution,
                },
                {
                  label: "Previous Class",
                  value: data.previousClass,
                },
                {
                  label: "Qualification",
                  value: data.qualification,
                },
                {
                  label: "Passing Year",
                  value: data.previousPassingYear,
                },
                {
                  label: "Marks Percentage",
                  value: data.previousPercentage
                    ? `${data.previousPercentage}%`
                    : "",
                },
                {
                  label: "Registration Number",
                  value: data.previousRegistrationNumber,
                },
              ]
            : []),

          {
            label: "Previous Quran Education",
            value: data.previousQuranEducation
              .replace(/-/g, " "),
          },
          {
            label: "Special Assistance",
            value: data.specialAssistance,
          },
        ]}
      />

      {/* ==================================
          ADMISSION DETAILS
      ================================== */}

      <ReviewSection
        title="Course & Admission Details"
        icon={GraduationCap}
        onEdit={() => onEdit("course")}
        items={[
          {
            label: "Selected Program",
            value: selectedProgram?.title
              || "Not Selected",
          },
          {
            label: "Academic Session",
            value: getOptionLabel(
              academicSessionOptions,
              data.academicSession
            ),
          },
          {
            label: "Admission Type",
            value: getOptionLabel(
              admissionTypeOptions,
              data.admissionType
            ),
          },
          {
            label: "Preferred Class",
            value: data.admissionClass,
          },
          {
            label: "Preferred Batch",
            value: data.preferredBatch,
          },
          {
            label: "Accommodation",
            value: getOptionLabel(
              accommodationOptions,
              data.accommodationType
            ),
          },
        ]}
      />

      {/* ==================================
          SELECTED DOCUMENTS
      ================================== */}

      <section className="overflow-hidden rounded-xl border border-border bg-surface">

        <div className="flex items-center justify-between gap-3 border-b border-border bg-primary/5 px-3 py-2.5 sm:px-4">

          <div className="flex items-center gap-2 text-primary">

            <FileText size={18} />

            <h3 className="text-sm font-semibold">

              Selected Documents

            </h3>

          </div>

          <button
            type="button"
            onClick={() => onEdit("documents")}
            className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-md border border-primary/15 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10"
          >

            <Pencil size={13} />

            Edit

          </button>

        </div>

        <div className="divide-y divide-border">

          {documents.map((document) => (

            <div
              key={document.id}
              className="flex items-center gap-3 p-3"
            >

              {document.file ? (

                <CircleCheck
                  size={19}
                  className="shrink-0 text-green-700"
                />

              ) : (

                <FileText
                  size={18}
                  className="shrink-0 text-gray-400"
                />

              )}

              <div className="min-w-0 flex-1">

                <h4 className="text-xs font-semibold text-primary sm:text-sm">

                  {document.name}

                </h4>

                {document.file && (

                  <p className="mt-1 truncate text-[11px] text-gray-500">

                    {document.file.name}

                  </p>

                )}

              </div>

              {document.file ? (

                <span className="shrink-0 rounded-md bg-green-50 px-2 py-1 text-[10px] font-semibold text-green-700">

                  Selected

                </span>

              ) : (

                <span className="shrink-0 rounded-md bg-gray-100 px-2 py-1 text-[10px] text-gray-500">

                  Not Selected

                </span>

              )}

              {document.id === "student-photo" && (

                <button
                  type="button"
                  aria-label="Edit student photograph"
                  onClick={() => onEdit("student")}
                  className="shrink-0 rounded-md p-2 text-primary hover:bg-primary/10"
                >

                  <Pencil size={15} />

                </button>

              )}

            </div>

          ))}

        </div>

        <div className="border-t border-border p-3">

          <p className="text-xs text-gray-500">

            {selectedDocuments.length} of{" "}

            {documents.length} files selected.

            {" "}Document verification is pending.

          </p>

        </div>

      </section>

      {/* ==================================
          PAYMENT SUMMARY
      ================================== */}

      <ReviewSection
        title="Fee & Payment Information"
        icon={Wallet}
        onEdit={() => onEdit("fees")}
        items={[
          {
            label: "Total Payable Fee",
            value: "To be confirmed by office",
          },
          {
            label: "Payment Status",
            value: "No Payment Collected",
          },
          {
            label: "Online Payment",
            value: "Not Available",
          },
        ]}
      />

      {/* ==================================
          DECLARATION
      ================================== */}

      <section className="rounded-xl border border-secondary/30 bg-[#fcf5e1] p-3 sm:p-4">

        <div className="mb-3 flex items-center gap-2 text-primary">

          <ShieldCheck size={21} />

          <h3 className="font-serif text-lg font-bold">

            Parent / Guardian Declaration

          </h3>

        </div>

        <ul className="mb-4 list-disc space-y-1.5 pl-5 text-xs leading-5 text-gray-600 sm:text-sm">

          <li>

            The information entered in the application
            should be accurate and complete.

          </li>

          <li>

            Original documents may be required during
            institutional verification.

          </li>

          <li>

            Submission of an application does not
            guarantee admission.

          </li>

          <li>

            Admission is subject to eligibility,
            availability and institutional approval.

          </li>

          <li>

            Final fees and payment instructions must be
            confirmed with the admission office.

          </li>

        </ul>

        {/* Guardian Declaration Checkbox */}

        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-secondary/20 bg-white/70 p-3">

          <input
            type="checkbox"
            name="guardianDeclaration"
            checked={data.guardianDeclaration}
            onChange={(event) =>
              onChange(
                "guardianDeclaration",
                event.target.checked
              )
            }
            aria-invalid={Boolean(errors.guardianDeclaration)}
            aria-describedby={
              errors.guardianDeclaration
                ? "guardian-declaration-error"
                : undefined
            }
            className="mt-0.5 size-4 shrink-0 accent-green-800"
          />

          <span className="text-xs leading-5 text-gray-700">

            I confirm that I have reviewed the student
            and guardian information entered in this
            application.

          </span>

        </label>

        {errors.guardianDeclaration && (

          <p
            id="guardian-declaration-error"
            role="alert"
            className="mt-1 text-xs text-red-600"
          >

            {errors.guardianDeclaration}

          </p>

        )}

        {/* Consent Checkbox */}

        <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-lg border border-secondary/20 bg-white/70 p-3">

          <input
            type="checkbox"
            name="consent"
            checked={data.consent}
            onChange={(event) =>
              onChange(
                "consent",
                event.target.checked
              )
            }
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent
                ? "admission-consent-error"
                : undefined
            }
            className="mt-0.5 size-4 shrink-0 accent-green-800"
          />

          <span className="text-xs leading-5 text-gray-700">

            I have read the{" "}

            <Link
              href="/admissions/guidelines"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline"
            >

              Admission Guidelines

            </Link>

            {" "}and understand that this is an
            application preview, not a confirmed admission.

          </span>

        </label>

        {errors.consent && (

          <p
            id="admission-consent-error"
            role="alert"
            className="mt-1 text-xs text-red-600"
          >

            {errors.consent}

          </p>

        )}

      </section>

      {/* Preview Status */}

      <div className="flex items-start gap-2 rounded-lg border border-primary/10 bg-primary/5 p-3">

        <Info
          size={17}
          className="mt-0.5 shrink-0 text-primary"
        />

        <p className="text-xs leading-5 text-gray-600">

          Completing this preview does not send information,
          upload documents or confirm admission with
          MAKTAB HANFIA RAZWIA.

        </p>

      </div>

    </div>
  );
}