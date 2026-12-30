
"use client";

import type {
  HTMLInputTypeAttribute,
} from "react";

import type {
  AdmissionApplicationData,
} from "@/types/admission";

// ==========================================
// SHARED CHANGE HANDLER
// ==========================================

export type AdmissionChangeHandler = <
  K extends keyof AdmissionApplicationData
>(
  field: K,
  value: AdmissionApplicationData[K]
) => void;

// ==========================================
// FIELD STYLES
// ==========================================

const inputClass = `
  min-h-[42px] w-full min-w-0
  rounded-lg border bg-surface
  px-3 py-2 text-sm text-primary-dark
  outline-none transition-colors
  placeholder:text-gray-400
  focus:border-primary
  focus:ring-2 focus:ring-primary/10
`;

// ==========================================
// FIELD PROPS
// ==========================================

interface AdmissionFieldProps {
  label: string;
  name: string;
  value: string;

  type?: HTMLInputTypeAttribute | "select" | "textarea";

  placeholder?: string;

  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;

  error?: string;
  helpText?: string;

  maxLength?: number;
  minLength?: number;

  min?: string;
  max?: string;

  pattern?: string;

  inputMode?:
    | "text"
    | "numeric"
    | "decimal"
    | "tel"
    | "email";

  dir?: "ltr" | "rtl" | "auto";

  lang?: string;

  rows?: number;

  options?: {
    label: string;
    value: string;
  }[];

  onChange: (value: string) => void;
}

// ==========================================
// COMPONENT
// ==========================================

export default function AdmissionField({
  label,
  name,
  value,
  type = "text",
  placeholder,
  required = false,
  disabled = false,
  readOnly = false,
  error,
  helpText,
  maxLength,
  minLength,
  min,
  max,
  pattern,
  inputMode,
  dir,
  lang,
  rows = 3,
  options = [],
  onChange,
}: AdmissionFieldProps) {

  const fieldId = `admission-${name}`;

  const descriptionId = error
    ? `${fieldId}-error`
    : helpText
      ? `${fieldId}-help`
      : undefined;

  const fieldClass = `
    ${inputClass}
    ${
      error
        ? "border-red-400"
        : "border-border"
    }
    ${
      disabled || readOnly
        ? "bg-gray-100 text-gray-500"
        : ""
    }
  `;

  return (
    <div className="min-w-0">

      {/* FIELD LABEL */}

      <label
        htmlFor={fieldId}
        className="mb-1.5 block text-xs font-semibold text-primary-dark sm:text-sm"
      >

        {label}

        {required && (
          <span className="ms-1 text-red-500">
            *
          </span>
        )}

      </label>

      {/* SELECT FIELD */}

      {type === "select" ? (

        <select
          id={fieldId}
          name={name}
          value={value}
          required={required}
          disabled={disabled || readOnly}
          aria-invalid={Boolean(error)}
          aria-describedby={descriptionId}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={fieldClass}
        >

          <option value="">
            {placeholder || `Select ${label}`}
          </option>

          {options.map((option) => (

            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>

          ))}

        </select>

      ) : type === "textarea" ? (

        /* TEXTAREA FIELD */

        <textarea
          id={fieldId}
          name={name}
          value={value}
          rows={rows}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          minLength={minLength}
          dir={dir}
          lang={lang}
          aria-invalid={Boolean(error)}
          aria-describedby={descriptionId}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={`${fieldClass} resize-y`}
        />

      ) : (

        /* NORMAL INPUT FIELD */

        <input
          id={fieldId}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          minLength={minLength}
          min={min}
          max={max}
          pattern={pattern}
          inputMode={inputMode}
          dir={dir}
          lang={lang}
          aria-invalid={Boolean(error)}
          aria-describedby={descriptionId}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={fieldClass}
        />

      )}

      {/* FIELD ERROR */}

      {error ? (

        <p
          id={`${fieldId}-error`}
          role="alert"
          className="mt-1 text-xs text-red-600"
        >
          {error}
        </p>

      ) : helpText ? (

        <p
          id={`${fieldId}-help`}
          className="mt-1 text-[11px] leading-5 text-gray-500"
        >
          {helpText}
        </p>

      ) : null}

    </div>
  );
}
