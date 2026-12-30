"use client";

import {
  useEffect,
  useState,
} from "react";

import Image from "next/image";

import {
  UploadCloud,
  FileText,
  CircleCheck,
  Eye,
  Trash2,
  X,
  Info,
} from "lucide-react";

import type {
  AdmissionApplicationDocument,
} from "@/types/admission";

// ==========================================
// PROPS
// ==========================================

interface DocumentUploadStepProps {
  documents: AdmissionApplicationDocument[];

  onDocumentChange: (
    documentId: string,
    file: File | null
  ) => void;
}

interface DocumentPreview {
  name: string;
  url: string;
  type: string;
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function DocumentUploadStep({
  documents,
  onDocumentChange,
}: DocumentUploadStepProps) {

  const [errors, setErrors] = useState<
    Record<string, string>
  >({});

  const [preview, setPreview] =
    useState<DocumentPreview | null>(null);

  // Exclude Student Photo

  const uploadDocuments = documents.filter(
    (document) => document.id !== "student-photo"
  );

  const selectedCount = uploadDocuments.filter(
    (document) => document.file !== null
  ).length;

  // Preparation Progress

  const progress = uploadDocuments.length
    ? Math.round(
        (selectedCount / uploadDocuments.length) * 100
      )
    : 0;

  // ========================================
  // CLEANUP PREVIEW URL
  // ========================================

  useEffect(() => {

    const url = preview?.url;

    return () => {
      if (url) {
        URL.revokeObjectURL(url);
      }
    };

  }, [preview]);

  // ========================================
  // CLOSE PREVIEW ON ESCAPE
  // ========================================

  useEffect(() => {

    if (!preview) return;

    const handleKeyDown = (event: KeyboardEvent) => {

      if (event.key === "Escape") {
        setPreview(null);
      }

    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };

  }, [preview]);

  // ========================================
  // FORMAT FILE SIZE
  // ========================================

  const formatFileSize = (size: number) => {

    if (size >= 1024 * 1024) {
      return `${(size / (1024 * 1024)).toFixed(2)} MB`;
    }

    return `${Math.ceil(size / 1024)} KB`;

  };

  // ========================================
  // VALIDATE FILE
  // ========================================

  const handleFileSelection = (
    document: AdmissionApplicationDocument,
    file: File | null
  ) => {

    if (!file) return;

    setErrors((previous) => ({
      ...previous,
      [document.id]: "",
    }));

    const extension =
      file.name.split(".").pop()?.toLowerCase() || "";

    const validType = document.acceptedTypes.some(
      (acceptedType) => {

        const type = acceptedType.toLowerCase();

        if (type.startsWith(".")) {
          return type === `.${extension}`;
        }

        if (type.endsWith("/*")) {
          return file.type.startsWith(type.slice(0, -1));
        }

        return (
          type === file.type ||
          type === extension ||
          (type === "jpg" && extension === "jpeg")
        );
      }
    );

    if (!validType) {

      setErrors((previous) => ({
        ...previous,
        [document.id]:
          "Please select a supported PDF, JPG or PNG file.",
      }));

      return;

    }

    const maximumSize =
      document.maxSizeMB * 1024 * 1024;

    if (file.size > maximumSize) {

      setErrors((previous) => ({
        ...previous,
        [document.id]:
          `File size must not exceed ${document.maxSizeMB} MB.`,
      }));

      return;

    }

    if (file.size === 0) {

      setErrors((previous) => ({
        ...previous,
        [document.id]: "The selected file is empty.",
      }));

      return;

    }

    onDocumentChange(document.id, file);

  };

  // ========================================
  // REMOVE DOCUMENT
  // ========================================

  const handleRemove = (documentId: string) => {

    setPreview(null);

    onDocumentChange(documentId, null);

    setErrors((previous) => ({
      ...previous,
      [documentId]: "",
    }));

  };

  // ========================================
  // DOCUMENT PREVIEW
  // ========================================

  const handlePreview = (file: File) => {

    setPreview({
      name: file.name,
      url: URL.createObjectURL(file),
      type: file.type,
    });

  };

  return (
    <div className="space-y-4">

      {/* Heading */}

      <div className="flex items-start gap-3">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

          <UploadCloud size={22} />

        </div>

        <div>

          <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl">

            Document Upload

          </h2>

          <p className="mt-1 text-xs leading-5 text-gray-500">

            Select the applicable admission documents.

          </p>

        </div>

      </div>

      {/* Upload Instructions */}

      <div className="flex items-start gap-2 rounded-lg border border-secondary/20 bg-[#fcf5e1] p-3">

        <Info
          size={18}
          className="mt-0.5 shrink-0 text-primary"
        />

        <div className="text-xs leading-5 text-gray-600">

          <p className="font-semibold text-primary">

            Document Selection Guidelines

          </p>

          <ul className="mt-1 list-disc space-y-0.5 pl-4">

            <li>Supported formats: PDF, JPG and PNG.</li>

            <li>Use clear and readable documents.</li>

            <li>Confirm the final requirements with the office.</li>

            <li>Use sample files only during frontend testing.</li>

          </ul>

        </div>

      </div>

      {/* Preparation Progress */}

      <div className="rounded-xl border border-border bg-primary/5 p-3 sm:p-4">

        <div className="mb-2 flex items-center justify-between gap-3">

          <span className="text-xs font-semibold text-primary">

            Document Preparation

          </span>

          <span className="text-sm font-bold text-primary">

            {progress}%

          </span>

        </div>

        <div
          role="progressbar"
          aria-label="Document preparation"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 overflow-hidden rounded-full bg-primary/10"
        >

          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

        <p className="mt-2 text-xs text-gray-500">

          {selectedCount} of {uploadDocuments.length} documents selected

        </p>

      </div>

      {/* Document List */}

      <div className="grid gap-3">

        {uploadDocuments.map((document) => (

          <article
            key={document.id}
            className={`
              min-w-0 rounded-xl border p-3 sm:p-4
              ${
                document.file
                  ? "border-green-200 bg-green-50/40"
                  : "border-border bg-surface"
              }
            `}
          >

            <div className="flex items-start gap-3">

              {/* Document Icon */}

              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

                {document.file ? (
                  <CircleCheck size={21} />
                ) : (
                  <FileText size={21} />
                )}

              </div>

              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center gap-2">

                  <h3 className="text-sm font-semibold text-primary">

                    {document.name}

                  </h3>

                  <span className="rounded bg-primary/5 px-2 py-0.5 text-[10px] font-medium text-gray-600">

                    {document.requirement === "if-applicable"
                      ? "If Applicable"
                      : document.requirement === "optional"
                        ? "Optional"
                        : "Confirm Requirement"}

                  </span>

                </div>

                <p className="mt-1 text-xs leading-5 text-gray-500">

                  {document.description}

                </p>

                <p className="mt-1 text-[11px] text-gray-500">

                  Maximum size: {document.maxSizeMB} MB

                </p>

              </div>

            </div>

            {/* Selected File */}

            {document.file && (

              <div className="mt-3 flex min-w-0 items-center gap-2 rounded-lg border border-green-200 bg-white p-2.5">

                <FileText
                  size={18}
                  className="shrink-0 text-green-700"
                />

                <div className="min-w-0 flex-1">

                  <p
                    title={document.file.name}
                    className="truncate text-xs font-medium text-primary"
                  >

                    {document.file.name}

                  </p>

                  <p className="mt-0.5 text-[10px] text-gray-500">

                    {formatFileSize(document.file.size)}

                  </p>

                </div>

                <button
                  type="button"
                  aria-label={`Preview ${document.name}`}
                  onClick={() => {
                    if (document.file) {
                      handlePreview(document.file);
                    }
                  }}
                  className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/5 text-primary hover:bg-primary/10"
                >

                  <Eye size={17} />

                </button>

                <button
                  type="button"
                  aria-label={`Remove ${document.name}`}
                  onClick={() =>
                    handleRemove(document.id)
                  }
                  className="flex size-9 shrink-0 items-center justify-center rounded-md bg-red-50 text-red-600 hover:bg-red-100"
                >

                  <Trash2 size={16} />

                </button>

              </div>

            )}

            {/* File Selection */}

            <label className="mt-3 inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-primary/20 px-3 py-2 text-xs font-semibold text-primary hover:bg-primary/5 focus-within:ring-2 focus-within:ring-primary/30">

              <UploadCloud size={16} />

              {document.file
                ? "Replace Document"
                : "Choose Document"}

              <input
                type="file"
                aria-label={`Select ${document.name}`}
                accept=".pdf,.jpg,.jpeg,.png"
                className="sr-only"
                onChange={(event) => {

                  handleFileSelection(
                    document,
                    event.currentTarget.files?.[0] ?? null
                  );

                  event.currentTarget.value = "";

                }}
              />

            </label>

            {/* Validation Error */}

            {errors[document.id] && (

              <p
                role="alert"
                className="mt-2 text-xs text-red-600"
              >

                {errors[document.id]}

              </p>

            )}

          </article>

        ))}

      </div>

      {/* Privacy Information */}

      <p className="text-xs leading-5 text-gray-500">

        Selected documents remain in this form during the
        preview. They are not uploaded to the madarsa server.

      </p>

      {/* Document Preview Modal */}

      {preview && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 sm:p-5"
          onClick={() => setPreview(null)}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Document preview"
            className="w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-xl"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="flex items-center justify-between gap-3 border-b border-border p-3">

              <h3 className="min-w-0 truncate text-sm font-semibold text-primary">

                {preview.name}

              </h3>

              <button
                type="button"
                autoFocus
                aria-label="Close preview"
                onClick={() => setPreview(null)}
                className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
              >

                <X size={20} />

              </button>

            </div>

            {preview.type.startsWith("image/") ? (

              <div className="relative h-[60dvh] w-full bg-gray-100">

                <Image
                  src={preview.url}
                  alt="Selected document preview"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain"
                />

              </div>

            ) : preview.type === "application/pdf" ? (

              <iframe
                src={preview.url}
                title="PDF document preview"
                className="h-[60dvh] w-full border-0"
              />

            ) : (

              <div className="p-8 text-center text-sm text-gray-500">

                Preview is unavailable for this file type.

              </div>

            )}

            <div className="flex justify-center border-t border-border p-3">

              <a
                href={preview.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-primary hover:underline"
              >

                Open in New Tab

              </a>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}