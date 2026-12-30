"use client";

import {
  MapPin,
  House,
  Mail,
} from "lucide-react";

import type {
  AdmissionApplicationData,
  AdmissionFieldErrors,
  CorrespondenceAddress,
} from "@/types/admission";

import AdmissionField, {
  type AdmissionChangeHandler,
} from "../shared/AdmissionField";

// ==========================================
// TYPES
// ==========================================

interface AddressDetailsStepProps {
  data: AdmissionApplicationData;
  errors?: AdmissionFieldErrors;
  onChange: AdmissionChangeHandler;
}

interface AddressFieldsProps {
  address: CorrespondenceAddress;
  prefix?: string;
  errors: AdmissionFieldErrors;

  onChange: (
    field: keyof CorrespondenceAddress,
    value: string
  ) => void;
}

// ==========================================
// ADDRESS FIELDS
// ==========================================

function AddressFields({
  address,
  prefix = "",
  errors,
  onChange,
}: AddressFieldsProps) {

  const getName = (
    field: keyof CorrespondenceAddress
  ) => {
    return prefix ? `${prefix}.${field}` : field;
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">

      <div className="sm:col-span-2">

        <AdmissionField
          label="House Number / Street / Mohalla"
          name={getName("houseNumber")}
          value={address.houseNumber}
          placeholder="Enter house number, street or mohalla"
          error={errors[getName("houseNumber")]}
          onChange={(value) =>
            onChange("houseNumber", value)
          }
        />

      </div>

      <AdmissionField
        label="Village / Town / City"
        name={getName("village")}
        value={address.village}
        placeholder="Enter village or city"
        required
        error={errors[getName("village")]}
        onChange={(value) =>
          onChange("village", value)
        }
      />

      <AdmissionField
        label="Post Office"
        name={getName("postOffice")}
        value={address.postOffice}
        placeholder="Enter post office"
        error={errors[getName("postOffice")]}
        onChange={(value) =>
          onChange("postOffice", value)
        }
      />

      <AdmissionField
        label="Police Station"
        name={getName("policeStation")}
        value={address.policeStation}
        placeholder="Enter police station"
        error={errors[getName("policeStation")]}
        onChange={(value) =>
          onChange("policeStation", value)
        }
      />

      <AdmissionField
        label="Block"
        name={getName("block")}
        value={address.block}
        placeholder="Enter block name"
        error={errors[getName("block")]}
        onChange={(value) =>
          onChange("block", value)
        }
      />

      <AdmissionField
        label="District"
        name={getName("district")}
        value={address.district}
        placeholder="Enter district"
        required
        error={errors[getName("district")]}
        onChange={(value) =>
          onChange("district", value)
        }
      />

      <AdmissionField
        label="State"
        name={getName("state")}
        value={address.state}
        placeholder="Enter state"
        required
        error={errors[getName("state")]}
        onChange={(value) =>
          onChange("state", value)
        }
      />

      <AdmissionField
        label="PIN Code"
        name={getName("pinCode")}
        value={address.pinCode}
        placeholder="6-digit PIN code"
        inputMode="numeric"
        maxLength={6}
        pattern="[0-9]{6}"
        required
        error={errors[getName("pinCode")]}
        onChange={(value) =>
          onChange(
            "pinCode",
            value.replace(/\D/g, "").slice(0, 6)
          )
        }
      />

      <AdmissionField
        label="Country"
        name={getName("country")}
        value={address.country}
        readOnly
        onChange={(value) =>
          onChange("country", value)
        }
      />

    </div>
  );
}

// ==========================================
// MAIN ADDRESS STEP
// ==========================================

export default function AddressDetailsStep({
  data,
  errors = {},
  onChange,
}: AddressDetailsStepProps) {

  const permanentAddress: CorrespondenceAddress = {
    houseNumber: data.houseNumber,
    village: data.village,
    postOffice: data.postOffice,
    policeStation: data.policeStation,
    block: data.block,
    district: data.district,
    state: data.state,
    pinCode: data.pinCode,
    country: data.country,
  };

  return (
    <div className="space-y-5">

      {/* Step Heading */}

      <div className="flex items-start gap-3">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

          <MapPin size={22} />

        </div>

        <div>

          <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl">

            Address Details

          </h2>

          <p className="mt-1 text-xs leading-5 text-gray-500">

            Enter the student's residential and correspondence address.

          </p>

        </div>

      </div>

      {/* Permanent Address */}

      <section className="rounded-xl border border-border p-3 sm:p-4">

        <div className="mb-4 flex items-center gap-2 text-primary">

          <House size={18} />

          <h3 className="text-sm font-semibold">

            Permanent Address

          </h3>

        </div>

        <AddressFields
          address={permanentAddress}
          errors={errors}
          onChange={(field, value) => {
            onChange(field, value);
          }}
        />

      </section>

      {/* Correspondence Address */}

      <section className="rounded-xl border border-border p-3 sm:p-4">

        <div className="mb-4 flex items-center gap-2 text-primary">

          <Mail size={18} />

          <h3 className="text-sm font-semibold">

            Correspondence Address

          </h3>

        </div>

        {/* Same Address Checkbox */}

        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-primary/15 bg-primary/5 p-3">

          <input
            type="checkbox"
            checked={data.sameAsPermanentAddress}
            onChange={(event) =>
              onChange(
                "sameAsPermanentAddress",
                event.target.checked
              )
            }
            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-green-800"
          />

          <div>

            <span className="block text-sm font-medium text-primary">

              Same as Permanent Address

            </span>

            <span className="mt-1 block text-xs leading-5 text-gray-500">

              Select this if both addresses are the same.

            </span>

          </div>

        </label>

        {/* Separate Address Fields */}

        {!data.sameAsPermanentAddress && (

          <div className="mt-4">

            <AddressFields
              address={data.correspondenceAddress}
              prefix="correspondenceAddress"
              errors={errors}
              onChange={(field, value) => {
                onChange("correspondenceAddress", {
                  ...data.correspondenceAddress,
                  [field]: value,
                });
              }}
            />

          </div>

        )}

      </section>

      {/* Information */}

      <div className="flex items-start gap-2 rounded-lg bg-[#fcf5e1] p-3">

        <MapPin
          size={17}
          className="mt-0.5 shrink-0 text-primary"
        />

        <p className="text-xs leading-5 text-gray-600">

          Please provide a complete postal address.
          Use sample information while testing this
          admission form.

        </p>

      </div>

    </div>
  );
}