"use client";

import {
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  CircleCheck,
  Printer,
  Pencil,
  Info,
} from "lucide-react";

// ==========================================
// TYPES
// ==========================================

import type {
  AdmissionApplicationData,
  AdmissionApplicationDocument,
  AdmissionFieldErrors,
  AdmissionStepId,
} from "@/types/admission";

// ==========================================
// DATA
// ==========================================

import {
  admissionSteps,
  initialAdmissionApplication,
  createAdmissionDocuments,
  academicSessionOptions,
  genderOptions,
  relationshipOptions,
  previousEducationOptions,
  admissionTypeOptions,
  accommodationOptions,
} from "@/data/admission-application";

import {
  educationPrograms,
} from "@/data/education";

// ==========================================
// COMPONENTS
// ==========================================

import AdmissionProgress from "./AdmissionProgress";

import StudentDetailsStep from "./steps/StudentDetailsStep";

import GuardianDetailsStep from "./steps/GuardianDetailsStep";

import AddressDetailsStep from "./steps/AddressDetailsStep";

import AcademicDetailsStep from "./steps/AcademicDetailsStep";

import CourseSelectionStep from "./steps/CourseSelectionStep";

import DocumentUploadStep from "./steps/DocumentUploadStep";

import FeePaymentStep from "./steps/FeePaymentStep";

import ReviewApplicationStep from "./steps/ReviewApplicationStep";

// ==========================================
// PROPS
// ==========================================

interface AdmissionFormProps {
  initialProgramId?: string;
}

// ==========================================
// VALIDATION HELPERS
// ==========================================

const isValidMobile = (value: string) => {
  return /^[0-9]{10}$/.test(value);
};

const isValidPinCode = (value: string) => {
  return /^[0-9]{6}$/.test(value);
};

const isValidEmail = (value: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

function isValidOption(
  options: readonly {
    label: string;
    value: string;
  }[],
  value: string
) {

  return Boolean(
    value &&
    options.some((option) => option.value === value)
  );

}

function getTodayDate() {

  const date = new Date();

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;

}

// ==========================================
// STEP VALIDATION
// ==========================================

function validateStep(
  step: AdmissionStepId,
  data: AdmissionApplicationData
): AdmissionFieldErrors {

  const errors: AdmissionFieldErrors = {};

  switch (step) {

    // ======================================
    // STUDENT DETAILS
    // ======================================

    case "student":

      if (!data.studentName.trim()) {
        errors.studentName =
          "Please enter the student's full name.";
      }

      if (!data.dateOfBirth) {

        errors.dateOfBirth =
          "Please select date of birth.";

      } else if (
        !/^\d{4}-\d{2}-\d{2}$/.test(data.dateOfBirth) ||
        Number.isNaN(
          new Date(data.dateOfBirth).getTime()
        )
      ) {

        errors.dateOfBirth =
          "Please enter a valid date of birth.";

      } else if (
        data.dateOfBirth > getTodayDate()
      ) {

        errors.dateOfBirth =
          "Date of birth cannot be in the future.";

      }

      if (!isValidOption(genderOptions, data.gender)) {
        errors.gender =
          "Please select gender.";
      }

      break;

    // ======================================
    // GUARDIAN DETAILS
    // ======================================

    case "guardian":

      if (!data.guardianName.trim()) {
        errors.guardianName =
          "Please enter guardian name.";
      }

      if (
        !isValidOption(
          relationshipOptions,
          data.relationship
        )
      ) {

        errors.relationship =
          "Please select guardian relationship.";

      }

      if (!isValidMobile(data.mobile)) {
        errors.mobile =
          "Please enter a valid 10-digit mobile number.";
      }

      if (
        data.alternateMobile &&
        !isValidMobile(data.alternateMobile)
      ) {

        errors.alternateMobile =
          "Please enter a valid alternate mobile number.";

      }

      if (
        data.whatsapp &&
        !isValidMobile(data.whatsapp)
      ) {

        errors.whatsapp =
          "Please enter a valid WhatsApp number.";

      }

      if (
        data.emergencyContact &&
        !isValidMobile(data.emergencyContact)
      ) {

        errors.emergencyContact =
          "Please enter a valid emergency contact number.";

      }

      if (
        data.email.trim() &&
        !isValidEmail(data.email.trim())
      ) {

        errors.email =
          "Please enter a valid email address.";

      }

      break;

    // ======================================
    // ADDRESS DETAILS
    // ======================================

    case "address":

      if (!data.village.trim()) {
        errors.village =
          "Please enter village, town or city.";
      }

      if (!data.district.trim()) {
        errors.district =
          "Please enter district.";
      }

      if (!data.state.trim()) {
        errors.state =
          "Please enter state.";
      }

      if (!isValidPinCode(data.pinCode)) {
        errors.pinCode =
          "Please enter a valid 6-digit PIN code.";
      }

      // Correspondence Address

      if (!data.sameAsPermanentAddress) {

        const address = data.correspondenceAddress;

        if (!address.village.trim()) {
          errors["correspondenceAddress.village"] =
            "Please enter village, town or city.";
        }

        if (!address.district.trim()) {
          errors["correspondenceAddress.district"] =
            "Please enter district.";
        }

        if (!address.state.trim()) {
          errors["correspondenceAddress.state"] =
            "Please enter state.";
        }

        if (!isValidPinCode(address.pinCode)) {
          errors["correspondenceAddress.pinCode"] =
            "Please enter a valid PIN code.";
        }

      }

      break;

    // ======================================
    // ACADEMIC DETAILS
    // ======================================

    case "academic":

      if (
        !isValidOption(
          previousEducationOptions,
          data.previousEducationType
        )
      ) {

        errors.previousEducationType =
          "Please select previous education type.";

      }

      if (
        data.previousEducationType &&
        data.previousEducationType !== "new-student"
      ) {

        if (data.previousPassingYear.trim()) {

          const passingYear = Number(
            data.previousPassingYear
          );

          if (
            !Number.isInteger(passingYear) ||
            passingYear < 1900 ||
            passingYear > new Date().getFullYear()
          ) {

            errors.previousPassingYear =
              "Please enter a valid passing year.";

          }

        }

        if (data.previousPercentage.trim()) {

          const percentage = Number(
            data.previousPercentage
          );

          if (
            !Number.isFinite(percentage) ||
            percentage < 0 ||
            percentage > 100
          ) {

            errors.previousPercentage =
              "Percentage must be between 0 and 100.";

          }

        }

      }

      break;

    // ======================================
    // COURSE SELECTION
    // ======================================

    case "course":

      if (
        !isValidOption(
          academicSessionOptions,
          data.academicSession
        )
      ) {

        errors.academicSession =
          "Please select academic session.";

      }

      if (
        !isValidOption(
          admissionTypeOptions,
          data.admissionType
        )
      ) {

        errors.admissionType =
          "Please select admission type.";

      }

      if (
        !educationPrograms.some(
          (program) =>
            program.id === data.programId &&
            program.isActive
        )
      ) {

        errors.programId =
          "Please select an available educational program.";

      }

      if (
        !isValidOption(
          accommodationOptions,
          data.accommodationType
        )
      ) {

        errors.accommodationType =
          "Please select accommodation type.";

      }

      break;

    // ======================================
    // DOCUMENTS
    // ======================================

    case "documents":

      // Documents are optional during frontend preview.
      // Actual requirements will be verified by the office.

      break;

    // ======================================
    // PAYMENT
    // ======================================

    case "fees":

      // Payment is not required during frontend preview.

      break;

    // ======================================
    // REVIEW
    // ======================================

    case "review":

      if (!data.guardianDeclaration) {

        errors.guardianDeclaration =
          "Please confirm the guardian declaration.";

      }

      if (!data.consent) {

        errors.consent =
          "Please confirm that you have read the admission guidelines.";

      }

      break;

  }

  return errors;

}

// ==========================================
// MAIN ADMISSION FORM
// ==========================================

export default function AdmissionForm({
  initialProgramId = "",
}: AdmissionFormProps) {

  const formRef = useRef<HTMLDivElement>(null);

  const reviewRef = useRef<HTMLDivElement>(null);

  // ========================================
  // STATES
  // ========================================

  const [currentStep, setCurrentStep] =
    useState(0);

  const [errors, setErrors] =
    useState<AdmissionFieldErrors>({});

  const [previewReady, setPreviewReady] =
    useState(false);

  const [printMessage, setPrintMessage] =
    useState("");

  const [formData, setFormData] =
    useState<AdmissionApplicationData>(() => {

      const validProgramId =
        educationPrograms.some(
          (program) =>
            program.id === initialProgramId &&
            program.isActive
        )
          ? initialProgramId
          : "";

      return {
        ...initialAdmissionApplication,

        correspondenceAddress: {
          ...initialAdmissionApplication.correspondenceAddress,
        },

        programId: validProgramId,
      };

    });

  const [documents, setDocuments] =
    useState<AdmissionApplicationDocument[]>(
      () => createAdmissionDocuments()
    );

  // ========================================
  // CURRENT STEP INFORMATION
  // ========================================

  const lastStepIndex =
    admissionSteps.length - 1;

  const currentStepId =
    admissionSteps[currentStep].id;

  const isLastStep =
    currentStep === lastStepIndex;

  // ========================================
  // SCROLL TO FORM
  // ========================================

  const scrollToForm = () => {

    requestAnimationFrame(() => {

      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

    });

  };

  // ========================================
  // HANDLE FIELD CHANGE
  // ========================================

  function handleChange<
    K extends keyof AdmissionApplicationData
  >(
    field: K,
    value: AdmissionApplicationData[K]
  ) {

    setFormData((previous) => {

      const updated = {
        ...previous,
        [field]: value,
      };

      // Declaration must be confirmed again
      // if application information changes.

      if (
        field !== "consent" &&
        field !== "guardianDeclaration"
      ) {

        updated.consent = false;

        updated.guardianDeclaration = false;

      }

      return updated;

    });

    setErrors((previous) => {

      const updated = { ...previous };

      delete updated[field];

      if (
        field === "correspondenceAddress" ||
        field === "sameAsPermanentAddress"
      ) {

        Object.keys(updated).forEach((key) => {

          if (key.startsWith("correspondenceAddress.")) {
            delete updated[key];
          }

        });

      }

      return updated;

    });

    setPreviewReady(false);

    setPrintMessage("");

  }

  // ========================================
  // HANDLE DOCUMENT CHANGE
  // ========================================

  const handleDocumentChange = (
    documentId: string,
    file: File | null
  ) => {

    setDocuments((previous) =>

      previous.map((document) =>

        document.id === documentId

          ? {
              ...document,
              file,
            }

          : document

      )

    );

    setFormData((previous) => ({
      ...previous,
      consent: false,
      guardianDeclaration: false,
    }));

    setPreviewReady(false);

  };

  // ========================================
  // STUDENT PHOTO
  // ========================================

  const studentPhoto =
    documents.find(
      (document) => document.id === "student-photo"
    )?.file ?? null;

  // ========================================
  // PREVIOUS STEP
  // ========================================

  const handlePrevious = () => {

    if (currentStep <= 0) return;

    setErrors({});

    setPreviewReady(false);

    setCurrentStep(
      (previous) => previous - 1
    );

    scrollToForm();

  };

  // ========================================
  // NEXT STEP
  // ========================================

  const handleNext = () => {

    const validationErrors = validateStep(
      currentStepId,
      formData
    );

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {

      scrollToForm();

      return;

    }

    setCurrentStep((previous) =>
      Math.min(previous + 1, lastStepIndex)
    );

    scrollToForm();

  };

  // ========================================
  // EDIT SPECIFIC STEP
  // ========================================

  const handleEdit = (
    stepId: AdmissionStepId
  ) => {

    const stepIndex = admissionSteps.findIndex(
      (step) => step.id === stepId
    );

    if (stepIndex === -1) return;

    setErrors({});

    setPreviewReady(false);

    setPrintMessage("");

    setCurrentStep(stepIndex);

    scrollToForm();

  };

  // ========================================
  // FINAL APPLICATION PREVIEW
  // ========================================

  const handleFinalSubmit = () => {

    // Validate every step again.

    for (
      let index = 0;
      index < admissionSteps.length;
      index++
    ) {

      const validationErrors = validateStep(
        admissionSteps[index].id,
        formData
      );

      if (
        Object.keys(validationErrors).length > 0
      ) {

        setErrors(validationErrors);

        setCurrentStep(index);

        setPreviewReady(false);

        scrollToForm();

        return;

      }

    }

    // Frontend preview only.
    // No API request, storage or payment.

    setErrors({});

    setPrintMessage("");

    setPreviewReady(true);

    scrollToForm();

  };

  // ========================================
  // FORM SUBMISSION
  // ========================================

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    if (previewReady) return;

    if (isLastStep) {

      handleFinalSubmit();

    } else {

      handleNext();

    }

  };

  // ========================================
  // PRINT APPLICATION ONLY
  // ========================================

  const handlePrint = () => {

    if (
      !previewReady ||
      !reviewRef.current
    ) {
      return;
    }

    setPrintMessage("");

    const printWindow = window.open(
      "",
      "_blank",
      "width=900,height=700"
    );

    if (!printWindow) {

      setPrintMessage(
        "Please allow pop-ups in your browser to print the application."
      );

      return;

    }

    printWindow.opener = null;

    const printDocument = printWindow.document;

    printDocument.title =
      "Admission Application Preview";

    printDocument.documentElement.lang = "en";

    const style = printDocument.createElement("style");

    style.textContent = `
      @page {
        size: A4;
        margin: 12mm;
      }

      * {
        box-sizing: border-box;
      }

      body {
        font-family: Arial, sans-serif;
        font-size: 11px;
        line-height: 1.5;
        color: #18251f;
        margin: 0 auto;
        max-width: 800px;
        padding: 12px;
      }

      h1 {
        color: #075542;
        font-size: 23px;
        margin: 0 0 5px;
      }

      h2 {
        font-size: 16px;
        margin: 5px 0;
      }

      h3 {
        color: #075542;
        font-size: 13px;
        margin: 5px 0;
      }

      h4 {
        font-size: 11px;
        margin: 3px 0;
      }

      p {
        margin: 4px 0;
      }

      header {
        text-align: center;
        border-bottom: 2px solid #075542;
        padding-bottom: 12px;
        margin-bottom: 15px;
      }

      section {
        border: 1px solid #d7dfd9;
        border-radius: 5px;
        padding: 9px;
        margin-bottom: 10px;
        break-inside: avoid;
      }

      dl {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px 15px;
        margin: 8px 0;
      }

      dt {
        color: #666;
        font-size: 10px;
      }

      dd {
        font-weight: 600;
        margin: 2px 0;
        overflow-wrap: anywhere;
      }

      label {
        display: block;
        margin: 7px 0;
      }

      ul {
        padding-left: 16px;
        margin: 6px 0;
      }

      a {
        color: inherit;
        text-decoration: none;
      }

      button, input, svg {
        display: none !important;
      }

      footer {
        margin-top: 15px;
        text-align: center;
        font-size: 10px;
        color: #555;
      }

      @media print {
        body {
          padding: 0;
        }
      }
    `;

    printDocument.head.appendChild(style);

    // Printed Header

    const header =
      printDocument.createElement("header");

    const instituteName =
      printDocument.createElement("h1");

    instituteName.textContent =
      "MAKTAB HANFIA RAZWIA";

    const heading =
      printDocument.createElement("h2");

    heading.textContent =
      "Admission Application Preview";

    const notice =
      printDocument.createElement("p");

    notice.textContent =
      "PREVIEW ONLY — NOT AN OFFICIAL ADMISSION RECEIPT";

    header.append(
      instituteName,
      heading,
      notice
    );

    printDocument.body.appendChild(header);

    // Copy Only Review Sections

    const sections =
      reviewRef.current.querySelectorAll("section");

    sections.forEach((section) => {

      const clonedSection =
        printDocument.importNode(section, true);

      clonedSection
        .querySelectorAll("button, input, svg")
        .forEach((element) => element.remove());

      printDocument.body.appendChild(clonedSection);

    });

    // Printed Footer

    const footer =
      printDocument.createElement("footer");

    footer.textContent =
      "Declarations confirmed in the local preview. No application has been submitted, verified or paid.";

    printDocument.body.appendChild(footer);

    printWindow.focus();

    window.setTimeout(() => {

      if (!printWindow.closed) {
        printWindow.print();
      }

    }, 250);

  };

  // ========================================
  // RENDER STEP COMPONENT
  // ========================================

  const renderCurrentStep = () => {

    switch (currentStepId) {

      case "student":

        return (
          <StudentDetailsStep
            data={formData}
            photo={studentPhoto}
            errors={errors}
            onChange={handleChange}
            onPhotoChange={(file) =>
              handleDocumentChange(
                "student-photo",
                file
              )
            }
          />
        );

      case "guardian":

        return (
          <GuardianDetailsStep
            data={formData}
            errors={errors}
            onChange={handleChange}
          />
        );

      case "address":

        return (
          <AddressDetailsStep
            data={formData}
            errors={errors}
            onChange={handleChange}
          />
        );

      case "academic":

        return (
          <AcademicDetailsStep
            data={formData}
            errors={errors}
            onChange={handleChange}
          />
        );

      case "course":

        return (
          <CourseSelectionStep
            data={formData}
            errors={errors}
            onChange={handleChange}
          />
        );

      case "documents":

        return (
          <DocumentUploadStep
            documents={documents}
            onDocumentChange={handleDocumentChange}
          />
        );

      case "fees":

        return <FeePaymentStep />;

      case "review":

        return (
          <div ref={reviewRef}>

            <ReviewApplicationStep
              data={formData}
              documents={documents}
              errors={errors}
              onChange={handleChange}
              onEdit={handleEdit}
            />

          </div>
        );

      default:

        return null;

    }

  };

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <div
      ref={formRef}
      className="mx-auto w-full max-w-[850px] scroll-mt-36 sm:scroll-mt-40"
    >

      {/* Admission Progress */}

      <div className="mb-3 rounded-xl border border-border bg-surface p-3 sm:mb-4 sm:p-4">

        <AdmissionProgress
          currentStep={currentStep}
        />

      </div>

      {/* Preview Ready Message */}

      {previewReady && (

        <div
          role="status"
          className="mb-4 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-3 sm:p-4"
        >

          <CircleCheck
            size={25}
            className="mt-0.5 shrink-0 text-green-700"
          />

          <div>

            <h2 className="text-sm font-bold text-green-800 sm:text-base">

              Application Preview Ready

            </h2>

            <p className="mt-1 text-xs leading-5 text-green-700">

              Your information has passed the frontend
              validation. You may print the application
              preview or edit your details.

              No application has been sent to the
              madarsa office.

            </p>

          </div>

        </div>

      )}

      {/* Main Form Card */}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface shadow-sm"
      >

        {/* Step Information */}

        <div className="flex items-center justify-between gap-3 border-b border-border bg-primary/5 px-3 py-2.5 sm:px-5">

          <span className="text-xs font-semibold text-primary">

            Step {currentStep + 1} of{" "}

            {admissionSteps.length}

          </span>

          <span className="text-right text-xs font-medium text-primary">

            {admissionSteps[currentStep].title}

          </span>

        </div>

        {/* Form Body */}

        <div className="min-w-0 p-3 sm:p-5 lg:p-6">

          {/* Validation Message */}

          {Object.keys(errors).length > 0 && (

            <div
              role="alert"
              className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
            >

              <Info
                size={18}
                className="mt-0.5 shrink-0"
              />

              Please correct the highlighted fields
              before continuing.

            </div>

          )}

          {/* Current Component */}

          {renderCurrentStep()}

        </div>

        {/* Navigation Footer */}

        <div className="border-t border-border bg-gray-50/60 p-3 sm:p-4">

          {previewReady ? (

            <>
              {/* Preview Actions */}

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

                <button
                  type="button"
                  onClick={() => handleEdit("student")}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary/20 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5"
                >

                  <Pencil size={16} />

                  Edit Application

                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
                >

                  <Printer size={18} />

                  Print Application

                </button>

              </div>

              {printMessage && (

                <p
                  role="alert"
                  className="mt-3 text-xs text-red-600"
                >

                  {printMessage}

                </p>

              )}

            </>

          ) : (

            /* Previous & Next Buttons */

            <div className="grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="
                  flex min-h-11 items-center
                  justify-center gap-2 rounded-lg
                  border border-primary/20
                  px-3 py-2.5 text-xs
                  font-semibold text-primary
                  hover:bg-primary/5
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                  sm:justify-self-start
                  sm:px-5 sm:text-sm
                "
              >

                <ArrowLeft size={17} />

                Previous

              </button>

              <button
                type="submit"
                className="
                  flex min-h-11 items-center
                  justify-center gap-2 rounded-lg
                  bg-primary px-3 py-2.5
                  text-xs font-semibold
                  text-white transition-colors
                  hover:bg-primary-dark
                  sm:justify-self-end
                  sm:px-5 sm:text-sm
                "
              >

                {isLastStep ? (

                  <>
                    <ClipboardCheck size={17} />

                    Preview Application
                  </>

                ) : (

                  <>
                    Next Step

                    <ArrowRight size={17} />
                  </>

                )}

              </button>

            </div>

          )}

        </div>

      </form>

      {/* Information Footer */}

      <p className="mx-auto mt-4 max-w-xl px-2 text-center text-[11px] leading-5 text-gray-500">

        This is a frontend admission preview.
        Please use sample information only.
        Your application and documents are not stored
        or submitted to the institution.

      </p>

    </div>
  );
}