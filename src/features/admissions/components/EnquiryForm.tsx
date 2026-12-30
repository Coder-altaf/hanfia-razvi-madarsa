"use client";

import {
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";

import {
  MessageCircle,
  Send,
  Info,
  CircleCheck,
  RotateCcw,
} from "lucide-react";

import {
  educationPrograms,
} from "@/data/education";

import type {
  AdmissionEnquiryData,
} from "@/types/admission-enquiry";

// ==========================================
// DEFAULT FORM
// ==========================================

const initialFormData: AdmissionEnquiryData = {
  studentName: "",
  guardianName: "",
  mobile: "",
  email: "",
  programId: "",
  enquiryType: "",
  message: "",
  consent: false,
};

// ==========================================
// INPUT STYLE
// ==========================================

const inputClass = `
  min-h-[42px] w-full
  rounded-lg border border-border
  bg-background px-3 py-2
  text-sm text-primary-dark
  outline-none transition-colors
  placeholder:text-gray-400
  focus:border-primary
  focus:ring-2 focus:ring-primary/10
`;

// ==========================================
// COMPONENT PROPS
// ==========================================

interface EnquiryFormProps {
  initialProgramId?: string;
}

// ==========================================
// ENQUIRY FORM
// ==========================================

export default function EnquiryForm({
  initialProgramId = "",
}: EnquiryFormProps) {

  const activePrograms =
    educationPrograms.filter(
      (program) => program.isActive
    );

  const validProgramId =
    activePrograms.some(
      (program) =>
        program.id === initialProgramId
    )

      ? initialProgramId

      : "";

  // ========================================
  // STATES
  // ========================================

  const [formData, setFormData] =
    useState<AdmissionEnquiryData>({

      ...initialFormData,

      programId: validProgramId,

    });

  const [error, setError] =
    useState("");

  const [previewCompleted, setPreviewCompleted] =
    useState(false);

  // ========================================
  // CHANGE HANDLER
  // ========================================

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
    >
  ) => {

    const { name, value } = event.target;

    setFormData((previous) => ({

      ...previous,

      [name]: value,

    }));

    setError("");

    setPreviewCompleted(false);

  };

  // ========================================
  // SUBMIT HANDLER
  // ========================================

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    setError("");

    setPreviewCompleted(false);

    if (!formData.studentName.trim()) {

      setError(
        "Please enter the student name."
      );

      return;
    }

    if (!formData.guardianName.trim()) {

      setError(
        "Please enter the guardian name."
      );

      return;
    }

    if (!/^[0-9]{10}$/.test(formData.mobile)) {

      setError(
        "Please enter a valid 10-digit mobile number."
      );

      return;
    }

    if (!formData.enquiryType) {

      setError(
        "Please select an enquiry category."
      );

      return;
    }

    if (formData.message.trim().length < 10) {

      setError(
        "Please enter a message of at least 10 characters."
      );

      return;
    }

    if (!formData.consent) {

      setError(
        "Please confirm that you have reviewed the information."
      );

      return;
    }

    // Frontend preview only.
    // Real API submission will be integrated later.

    setPreviewCompleted(true);

  };

  // ========================================
  // RESET FORM
  // ========================================

  const resetForm = () => {

    setFormData({

      ...initialFormData,

      programId: validProgramId,

    });

    setError("");

    setPreviewCompleted(false);

  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">

      {/* Form Header */}

      <div className="flex items-center gap-3 border-b border-border bg-primary/5 p-4 sm:p-5">

        <div className="rounded-lg bg-primary p-2.5 text-white">

          <MessageCircle size={23} />

        </div>

        <div>

          <h2 className="font-serif text-lg font-bold text-primary sm:text-xl">

            Send an Admission Enquiry

          </h2>

          <p className="mt-1 text-xs text-gray-500">

            Tell us how we can assist you.

          </p>

        </div>

      </div>

      <form
        onSubmit={handleSubmit}
        className="p-4 sm:p-6"
      >

        {/* Form Fields */}

        <div className="grid gap-4 sm:grid-cols-2">

          {/* Student Name */}

          <div>

            <label
              htmlFor="studentName"
              className="mb-1.5 block text-sm font-medium text-primary-dark"
            >

              Student Name

              <span className="ms-1 text-red-500">
                *
              </span>

            </label>

            <input
              id="studentName"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              required
              maxLength={100}
              placeholder="Enter student name"
              className={inputClass}
            />

          </div>

          {/* Guardian Name */}

          <div>

            <label
              htmlFor="guardianName"
              className="mb-1.5 block text-sm font-medium text-primary-dark"
            >

              Parent / Guardian Name

              <span className="ms-1 text-red-500">
                *
              </span>

            </label>

            <input
              id="guardianName"
              name="guardianName"
              value={formData.guardianName}
              onChange={handleChange}
              required
              maxLength={100}
              placeholder="Enter guardian name"
              className={inputClass}
            />

          </div>

          {/* Mobile */}

          <div>

            <label
              htmlFor="mobile"
              className="mb-1.5 block text-sm font-medium text-primary-dark"
            >

              Mobile Number

              <span className="ms-1 text-red-500">
                *
              </span>

            </label>

            <input
              id="mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              value={formData.mobile}
              onChange={handleChange}
              required
              maxLength={10}
              pattern="[0-9]{10}"
              placeholder="10-digit mobile number"
              className={inputClass}
            />

          </div>

          {/* Email */}

          <div>

            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-primary-dark"
            >

              Email Address

            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Optional"
              className={inputClass}
            />

          </div>

          {/* Educational Program */}

          <div>

            <label
              htmlFor="programId"
              className="mb-1.5 block text-sm font-medium text-primary-dark"
            >

              Interested Program

            </label>

            <select
              id="programId"
              name="programId"
              value={formData.programId}
              onChange={handleChange}
              className={inputClass}
            >

              <option value="">

                Select Program

              </option>

              {activePrograms.map((program) => (

                <option
                  key={program.id}
                  value={program.id}
                >

                  {program.title}

                </option>

              ))}

              <option value="not-decided">

                Not Decided Yet

              </option>

            </select>

          </div>

          {/* Enquiry Category */}

          <div>

            <label
              htmlFor="enquiryType"
              className="mb-1.5 block text-sm font-medium text-primary-dark"
            >

              Enquiry Category

              <span className="ms-1 text-red-500">
                *
              </span>

            </label>

            <select
              id="enquiryType"
              name="enquiryType"
              value={formData.enquiryType}
              onChange={handleChange}
              required
              className={inputClass}
            >

              <option value="">

                Select Category

              </option>

              <option value="admission">

                Admission Information

              </option>

              <option value="courses">

                Course Information

              </option>

              <option value="fees">

                Fee Information

              </option>

              <option value="eligibility">

                Eligibility & Documents

              </option>

              <option value="hostel">

                Hostel Information

              </option>

              <option value="other">

                Other Enquiry

              </option>

            </select>

          </div>

          {/* Message */}

          <div className="sm:col-span-2">

            <label
              htmlFor="message"
              className="mb-1.5 block text-sm font-medium text-primary-dark"
            >

              Your Message

              <span className="ms-1 text-red-500">
                *
              </span>

            </label>

            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              minLength={10}
              maxLength={1000}
              rows={4}
              placeholder="Write your enquiry..."
              className={`${inputClass} resize-y`}
            />

            <div className="mt-1 text-right text-[11px] text-gray-400">

              {formData.message.length}/1000

            </div>

          </div>

        </div>

        {/* Confirmation */}

        <label className="mt-4 flex items-start gap-2.5 rounded-lg bg-primary/5 p-3">

          <input
            type="checkbox"
            required
            checked={formData.consent}
            onChange={(event) => {

              setFormData((previous) => ({

                ...previous,

                consent:
                  event.target.checked,

              }));

              setPreviewCompleted(false);

            }}
            className="mt-1 size-4 shrink-0 accent-green-800"
          />

          <span className="text-xs leading-6 text-gray-600">

            I have reviewed the information and
            understand that this preview does not
            send an actual enquiry.

          </span>

        </label>

        {/* Validation Error */}

        {error && (

          <div
            role="alert"
            className="
              mt-4 flex items-start gap-2
              rounded-lg border border-red-200
              bg-red-50 p-3
              text-sm text-red-700
            "
          >

            <Info
              size={18}
              className="shrink-0"
            />

            {error}

          </div>

        )}

        {/* Preview Completed */}

        {previewCompleted && (

          <div
            role="status"
            className="
              mt-4 flex items-start gap-3
              rounded-lg border border-green-200
              bg-green-50 p-4
            "
          >

            <CircleCheck
              size={22}
              className="shrink-0 text-green-700"
            />

            <div>

              <h3 className="text-sm font-semibold text-green-800">

                Enquiry Preview Complete

              </h3>

              <p className="mt-1 text-xs leading-6 text-green-700">

                Your information has passed
                frontend validation. No enquiry
                has been sent or saved.

              </p>

            </div>

          </div>

        )}

        {/* Buttons */}

        <div className="mt-5 flex items-center gap-3">

          <button
            type="button"
            onClick={resetForm}
            className="
              inline-flex min-h-11 shrink-0
              items-center justify-center gap-2
              rounded-lg border border-border
              px-3 text-xs font-semibold text-primary
              hover:bg-primary/5 sm:px-4
              sm:text-sm
            "
          >

            <RotateCcw size={15} />

            Reset

          </button>

          <button
            type="submit"
            className="
              inline-flex min-h-11 flex-1
              items-center justify-center gap-2
              rounded-lg bg-primary px-4
              text-sm font-semibold text-white
              hover:bg-primary-dark
            "
          >

            <Send size={17} />

            Preview Enquiry

          </button>

        </div>

      </form>

    </div>
  );
}