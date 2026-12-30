"use client";

import {
  UsersRound,
  UserRound,
  Phone,
} from "lucide-react";

import type {
  AdmissionApplicationData,
  AdmissionFieldErrors,
} from "@/types/admission";

import {
  relationshipOptions,
} from "@/data/admission-application";

import AdmissionField, {
  type AdmissionChangeHandler,
} from "../shared/AdmissionField";

interface GuardianDetailsStepProps {
  data: AdmissionApplicationData;
  errors?: AdmissionFieldErrors;
  onChange: AdmissionChangeHandler;
}

export default function GuardianDetailsStep({
  data,
  errors = {},
  onChange,
}: GuardianDetailsStepProps) {

  return (
    <div className="space-y-5">

      {/* Step Heading */}

      <div className="flex items-start gap-3">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

          <UsersRound size={21} />

        </div>

        <div>

          <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl">

            Parents & Guardian Details

          </h2>

          <p className="mt-1 text-xs leading-5 text-gray-500">

            Provide the student's parent or guardian information.

          </p>

        </div>

      </div>

      {/* Parents Information */}

      <section className="rounded-xl border border-border p-3 sm:p-4">

        <div className="mb-4 flex items-center gap-2 text-primary">

          <UsersRound size={18} />

          <h3 className="text-sm font-semibold">

            Parents Information

          </h3>

        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">

          <AdmissionField
            label="Father's Name"
            name="fatherName"
            value={data.fatherName}
            placeholder="Enter father's full name"
            error={errors.fatherName}
            onChange={(value) =>
              onChange("fatherName", value)
            }
          />

          <AdmissionField
            label="Father's Occupation"
            name="fatherOccupation"
            value={data.fatherOccupation}
            placeholder="Enter occupation"
            error={errors.fatherOccupation}
            onChange={(value) =>
              onChange("fatherOccupation", value)
            }
          />

          <AdmissionField
            label="Mother's Name"
            name="motherName"
            value={data.motherName}
            placeholder="Enter mother's full name"
            error={errors.motherName}
            onChange={(value) =>
              onChange("motherName", value)
            }
          />

          <AdmissionField
            label="Mother's Occupation"
            name="motherOccupation"
            value={data.motherOccupation}
            placeholder="Enter occupation"
            error={errors.motherOccupation}
            onChange={(value) =>
              onChange("motherOccupation", value)
            }
          />

        </div>

      </section>

      {/* Guardian Information */}

      <section className="rounded-xl border border-border p-3 sm:p-4">

        <div className="mb-4 flex items-center gap-2 text-primary">

          <UserRound size={18} />

          <h3 className="text-sm font-semibold">

            Guardian Information

          </h3>

        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">

          <AdmissionField
            label="Guardian Full Name"
            name="guardianName"
            value={data.guardianName}
            placeholder="Enter guardian name"
            required
            error={errors.guardianName}
            onChange={(value) =>
              onChange("guardianName", value)
            }
          />

          <AdmissionField
            label="Relationship with Student"
            name="relationship"
            type="select"
            value={data.relationship}
            options={relationshipOptions}
            required
            error={errors.relationship}
            onChange={(value) =>
              onChange("relationship", value)
            }
          />

        </div>

      </section>

      {/* Contact Information */}

      <section className="rounded-xl border border-border p-3 sm:p-4">

        <div className="mb-4 flex items-center gap-2 text-primary">

          <Phone size={18} />

          <h3 className="text-sm font-semibold">

            Contact Information

          </h3>

        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">

          <AdmissionField
            label="Mobile Number"
            name="mobile"
            type="tel"
            inputMode="numeric"
            value={data.mobile}
            placeholder="10-digit mobile number"
            maxLength={10}
            pattern="[0-9]{10}"
            required
            error={errors.mobile}
            onChange={(value) =>
              onChange(
                "mobile",
                value.replace(/\D/g, "").slice(0, 10)
              )
            }
          />

          <AdmissionField
            label="Alternate Mobile Number"
            name="alternateMobile"
            type="tel"
            inputMode="numeric"
            value={data.alternateMobile}
            placeholder="Alternate mobile number"
            maxLength={10}
            pattern="[0-9]{10}"
            error={errors.alternateMobile}
            onChange={(value) =>
              onChange(
                "alternateMobile",
                value.replace(/\D/g, "").slice(0, 10)
              )
            }
          />

          <AdmissionField
            label="WhatsApp Number"
            name="whatsapp"
            type="tel"
            inputMode="numeric"
            value={data.whatsapp}
            placeholder="WhatsApp number"
            maxLength={10}
            pattern="[0-9]{10}"
            error={errors.whatsapp}
            onChange={(value) =>
              onChange(
                "whatsapp",
                value.replace(/\D/g, "").slice(0, 10)
              )
            }
          />

          <AdmissionField
            label="Emergency Contact Number"
            name="emergencyContact"
            type="tel"
            inputMode="numeric"
            value={data.emergencyContact}
            placeholder="Emergency contact number"
            maxLength={10}
            pattern="[0-9]{10}"
            error={errors.emergencyContact}
            onChange={(value) =>
              onChange(
                "emergencyContact",
                value.replace(/\D/g, "").slice(0, 10)
              )
            }
          />

          <div className="sm:col-span-2">

            <AdmissionField
              label="Email Address"
              name="email"
              type="email"
              value={data.email}
              placeholder="Enter email address"
              error={errors.email}
              onChange={(value) =>
                onChange("email", value)
              }
            />

          </div>

        </div>

      </section>

    </div>
  );
}