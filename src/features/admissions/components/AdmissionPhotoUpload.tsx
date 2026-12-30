
"use client";

import {
  useEffect,
  useId,
  useState,
  type ChangeEvent,
} from "react";

import Image from "next/image";

import {
  UserRound,
  Upload,
  Trash2,
  Info,
} from "lucide-react";

import {
  admissionApplicationConfig,
} from "@/data/admission-application";

interface AdmissionPhotoUploadProps {
  file: File | null;

  onChange: (file: File | null) => void;
}

interface PhotoPreview {
  file: File;
  url: string;
}

export default function AdmissionPhotoUpload({
  file,
  onChange,
}: AdmissionPhotoUploadProps) {

  const inputId = useId();

  const [error, setError] = useState("");

  const [preview, setPreview] =
    useState<PhotoPreview | null>(null);

  const maxSizeMB =
    admissionApplicationConfig.maxDocumentSizeMB;

  // ==========================================
  // GENERATE LOCAL PREVIEW
  // ==========================================

  useEffect(() => {

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {

      if (typeof reader.result === "string") {

        setPreview({
          file,
          url: reader.result,
        });

      }

    };

    reader.onerror = () => {
      setError("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);

    return () => {

      reader.onload = null;
      reader.onerror = null;

      if (reader.readyState === FileReader.LOADING) {
        reader.abort();
      }

    };

  }, [file]);

  const previewUrl =
    file && preview?.file === file
      ? preview.url
      : null;

  // ==========================================
  // HANDLE PHOTO
  // ==========================================

  const handlePhoto = (
    event: ChangeEvent<HTMLInputElement>
  ) => {

    const selectedFile =
      event.target.files?.[0];

    if (!selectedFile) return;

    setError("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {

      setError("Please select a JPG or PNG image.");

      event.target.value = "";

      return;
    }

    if (
      selectedFile.size >
      maxSizeMB * 1024 * 1024
    ) {

      setError(`Image size must not exceed ${maxSizeMB} MB.`);

      event.target.value = "";

      return;
    }

    onChange(selectedFile);

    event.target.value = "";

  };

  // ==========================================
  // REMOVE PHOTO
  // ==========================================

  const removePhoto = () => {

    onChange(null);

    setPreview(null);

    setError("");

  };

  return (
    <div className="
      rounded-xl border border-dashed
      border-border bg-background
      p-3 sm:p-4
    ">

      <div className="
        flex flex-col items-center
        gap-3 text-center
        sm:flex-row sm:text-start
      ">

        {/* PHOTO PREVIEW */}

        <div className="
          relative flex h-[108px] w-[86px]
          shrink-0 items-center
          justify-center overflow-hidden
          rounded-lg border border-border
          bg-white
        ">

          {previewUrl ? (

            <Image
              src={previewUrl}
              alt="Selected sample student photograph"
              fill
              sizes="86px"
              unoptimized
              className="object-cover"
            />

          ) : (

            <UserRound
              size={42}
              className="text-gray-300"
            />

          )}

        </div>

        {/* PHOTO INFORMATION */}

        <div className="min-w-0 flex-1">

          <h3 className="text-sm font-semibold text-primary">
            Student Photograph
          </h3>

          <p className="mt-1 text-xs leading-5 text-gray-500">

            Select a sample passport-size photograph.
            JPG or PNG, maximum {maxSizeMB} MB.

          </p>

          {file && (

            <p className="mt-1 break-all text-xs font-medium text-primary">
              {file.name}
            </p>

          )}

          {/* PHOTO ACTIONS */}

          <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">

            <label
              htmlFor={inputId}
              className="
                inline-flex min-h-9
                cursor-pointer items-center
                justify-center gap-1.5
                rounded-md bg-primary
                px-3 py-2 text-xs
                font-semibold text-white
                hover:bg-primary-dark
                focus-within:ring-2
                focus-within:ring-primary
              "
            >

              <Upload size={15} />

              {file ? "Replace Photo" : "Select Photo"}

              <input
                id={inputId}
                type="file"
                accept="image/jpeg,image/png"
                onChange={handlePhoto}
                className="sr-only"
              />

            </label>

            {file && (

              <button
                type="button"
                onClick={removePhoto}
                className="
                  inline-flex min-h-9
                  items-center justify-center
                  gap-1.5 rounded-md
                  border border-red-200
                  px-3 py-2 text-xs
                  font-medium text-red-600
                  hover:bg-red-50
                "
              >

                <Trash2 size={15} />

                Remove

              </button>

            )}

          </div>

        </div>

      </div>

      {/* ERROR MESSAGE */}

      {error && (

        <p
          role="alert"
          className="mt-2 text-xs text-red-600"
        >
          {error}
        </p>

      )}

      {/* PREVIEW NOTICE */}

      <div className="mt-3 flex items-start gap-1.5 text-[11px] leading-5 text-gray-500">

        <Info
          size={14}
          className="mt-0.5 shrink-0"
        />

        <span>
          Local preview only. The selected photograph
          is not uploaded to any server.
        </span>

      </div>

    </div>
  );
}
