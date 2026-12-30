
"use client";

import {
  genderOptions,
  bloodGroupOptions,
  motherTongueOptions,
} from "@/data/admission-application";

import type {
  AdmissionApplicationData,
  AdmissionFieldErrors,
} from "@/types/admission";

import AdmissionField, {
  type AdmissionChangeHandler,
} from "../shared/AdmissionField";

import AdmissionPhotoUpload from "../AdmissionPhotoUpload";

// ==========================================
// COMPONENT PROPS
// ==========================================

interface StudentDetailsStepProps {
  data: AdmissionApplicationData;

  photo: File | null;

  errors?: AdmissionFieldErrors;

  onChange: AdmissionChangeHandler;

  onPhotoChange: (file: File | null) => void;
}

// ==========================================
// STUDENT DETAILS STEP
// ==========================================

export default function StudentDetailsStep({
  data,
  photo,
  errors = {},
  onChange,
  onPhotoChange,
}: StudentDetailsStepProps) {

  const today = new Date();

  const maxDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <div className="space-y-4">

      {/* ==================================
          STUDENT PHOTO
      ================================== */}

      <AdmissionPhotoUpload
        file={photo}
        onChange={onPhotoChange}
      />

      {/* ==================================
          PERSONAL INFORMATION
      ================================== */}

      <div>

        <h3 className="mb-3 font-serif text-base font-bold text-primary">
          Personal Information
        </h3>

        <div className="
          grid grid-cols-1 gap-3
          sm:grid-cols-2
        ">

          {/* Full Name */}

          <AdmissionField
            label="Student Full Name"
            name="studentName"
            value={data.studentName}
            placeholder="Enter full name"
            maxLength={100}
            error={errors.studentName}
            required
            onChange={(value) =>
              onChange("studentName", value)
            }
          />

          {/* Urdu Name */}

          <AdmissionField
            label="Name in Urdu"
            name="urduName"
            value={data.urduName}
            placeholder="طالب علم کا نام"
            dir="rtl"
            lang="ur"
            maxLength={150}
            error={errors.urduName}
            onChange={(value) =>
              onChange("urduName", value)
            }
          />

          {/* Date of Birth */}

          <AdmissionField
            label="Date of Birth"
            name="dateOfBirth"
            type="date"
            value={data.dateOfBirth}
            max={maxDate}
            error={errors.dateOfBirth}
            required
            onChange={(value) =>
              onChange("dateOfBirth", value)
            }
          />

          {/* Gender */}

          <AdmissionField
            label="Gender"
            name="gender"
            type="select"
            value={data.gender}
            options={genderOptions}
            error={errors.gender}
            required
            onChange={(value) =>
              onChange("gender", value)
            }
          />

          {/* Blood Group */}

          <AdmissionField
            label="Blood Group"
            name="bloodGroup"
            type="select"
            value={data.bloodGroup}
            options={bloodGroupOptions}
            placeholder="Select blood group (optional)"
            error={errors.bloodGroup}
            onChange={(value) =>
              onChange("bloodGroup", value)
            }
          />

          {/* Nationality */}

          <AdmissionField
            label="Nationality"
            name="nationality"
            value={data.nationality}
            placeholder="Enter nationality"
            maxLength={60}
            error={errors.nationality}
            onChange={(value) =>
              onChange("nationality", value)
            }
          />

          {/* Mother Tongue */}

          <AdmissionField
            label="Mother Tongue"
            name="motherTongue"
            type="select"
            value={data.motherTongue}
            options={motherTongueOptions}
            error={errors.motherTongue}
            onChange={(value) =>
              onChange("motherTongue", value)
            }
          />

        </div>

      </div>

      {/* Required Field Information */}

      <p className="border-t border-border pt-3 text-xs text-gray-500">

        <span className="font-semibold text-red-500">*</span>

        {" "}Indicates required fields.

      </p>

    </div>
  );
}
