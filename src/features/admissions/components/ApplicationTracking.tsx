"use client";

import {
  useState,
  useRef,
  type FormEvent,
} from "react";

import Link from "next/link";

import {
  Search,
  ClipboardList,
  CircleCheck,
  Circle,
  Clock3,
  Printer,
  Info,
  Phone,
  FileSearch,
} from "lucide-react";

import {
  findDemoAdmissionApplication,
  trackingStatusLabels,
  type DemoAdmissionTrackingRecord,
} from "@/data/admission-tracking";

export default function ApplicationTracking() {

  const receiptRef = useRef<HTMLDivElement>(null);

  const [applicationNumber, setApplicationNumber] =
    useState("");

  const [application, setApplication] =
    useState<DemoAdmissionTrackingRecord | null>(null);

  const [error, setError] =
    useState("");

  // ========================================
  // TRACK APPLICATION
  // ========================================

  const handleTrack = (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    setError("");

    setApplication(null);

    if (!applicationNumber.trim()) {

      setError(
        "Please enter your application number."
      );

      return;

    }

    const result = findDemoAdmissionApplication(
      applicationNumber
    );

    if (!result) {

      setError(
        "No matching demo application found. Actual admission tracking is not connected yet."
      );

      return;

    }

    setApplication(result);

  };

  // ========================================
  // PRINT ACKNOWLEDGEMENT
  // ========================================

  const handlePrint = () => {

    if (!receiptRef.current || !application) {
      return;
    }

    const printWindow = window.open(
      "",
      "_blank",
      "width=850,height=700"
    );

    if (!printWindow) {

      setError(
        "Please allow pop-ups to print the receipt."
      );

      return;

    }

    printWindow.opener = null;

    const doc = printWindow.document;

    doc.title = "Demo Admission Acknowledgement";

    doc.documentElement.lang = "en";

    const style = doc.createElement("style");

    style.textContent = `
      @page {
        size: A4;
        margin: 15mm;
      }

      body {
        font-family: Arial, sans-serif;
        color: #18251f;
        font-size: 13px;
        line-height: 1.6;
        max-width: 700px;
        margin: 20px auto;
      }

      h2, h3 {
        color: #075542;
      }

      h2 {
        text-align: center;
        font-size: 24px;
        margin-bottom: 5px;
      }

      h3 {
        text-align: center;
        font-size: 18px;
      }

      dl {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
        padding: 15px;
        border: 1px solid #ccc;
      }

      dt {
        color: #666;
        font-size: 11px;
      }

      dd {
        margin: 0;
        font-weight: 600;
        overflow-wrap: anywhere;
      }

      p {
        font-size: 12px;
      }

      button, svg {
        display: none;
      }
    `;

    doc.head.appendChild(style);

    const receipt = doc.importNode(
      receiptRef.current,
      true
    );

    receipt
      .querySelectorAll("button, svg")
      .forEach((element) => element.remove());

    doc.body.appendChild(receipt);

    printWindow.focus();

    window.setTimeout(() => {

      if (!printWindow.closed) {

        printWindow.print();

      }

    }, 250);

  };

  // ========================================
  // APPLICATION DETAILS
  // ========================================

  const details = application ? [

    {
      label: "Application Number",
      value: application.applicationNumber,
    },

    {
      label: "Student Name",
      value: application.studentName,
    },

    {
      label: "Academic Session",
      value: application.academicSession,
    },

    {
      label: "Educational Program",
      value: application.program,
    },

    {
      label: "Admission Type",
      value: application.admissionType,
    },

    {
      label: "Accommodation",
      value: application.accommodation,
    },

    {
      label: "Document Status",
      value: application.documentStatus,
    },

    {
      label: "Payment Status",
      value: application.paymentStatus,
    },

  ] : [];

  return (
    <div className="mx-auto w-full max-w-3xl space-y-4">

      {/* Tracking Form */}

      <section className="rounded-xl border border-border bg-surface p-4 sm:p-5">

        <div className="mb-4 flex items-center gap-3">

          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

            <FileSearch size={22} />

          </div>

          <div>

            <h2 className="font-serif text-lg font-bold text-primary sm:text-xl">

              Track Your Application

            </h2>

            <p className="mt-1 text-xs text-gray-500">

              Enter your application number.

            </p>

          </div>

        </div>

        <form
          onSubmit={handleTrack}
          className="space-y-3"
        >

          <div>

            <label
              htmlFor="applicationNumber"
              className="mb-2 block text-sm font-medium text-primary"
            >

              Application Number

            </label>

            <input
              id="applicationNumber"
              type="text"
              required
              maxLength={40}
              autoComplete="off"
              placeholder="Enter application number"
              value={applicationNumber}
              onChange={(event) => {

                setApplicationNumber(
                  event.target.value.toUpperCase()
                );

                setApplication(null);

                setError("");

              }}
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm uppercase outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
            />

          </div>

          <button
            type="submit"
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-dark"
          >

            <Search size={17} />

            Track Application

          </button>

        </form>

        {/* Demo Information */}

        <div className="mt-4 rounded-lg border border-secondary/20 bg-[#fcf5e1] p-3">

          <div className="flex items-start gap-2">

            <Info
              size={17}
              className="mt-0.5 shrink-0 text-primary"
            />

            <div>

              <p className="text-xs font-semibold text-primary">

                Demo Application Number

              </p>

              <button
                type="button"
                onClick={() => {

                  setApplicationNumber(
                    "HFR-DEMO-2026-0001"
                  );

                  setApplication(null);

                  setError("");

                }}
                className="mt-1 break-all text-left text-xs font-semibold text-primary underline"
              >

                HFR-DEMO-2026-0001

              </button>

              <p className="mt-1 text-[11px] leading-5 text-gray-600">

                Click the number to fill the search field.
                Actual application tracking is not connected.

              </p>

            </div>

          </div>

        </div>

        {/* Error Message */}

        {error && (

          <div
            role="alert"
            className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
          >

            {error}

          </div>

        )}

      </section>

      {/* Application Result */}

      {application && (

        <>

          {/* Application Acknowledgement */}

          <section className="overflow-hidden rounded-xl border border-border bg-surface">

            <div
              ref={receiptRef}
              className="p-4 sm:p-5"
            >

              <div className="mb-4 border-b border-border pb-4 text-center">

                <h2 className="font-serif text-lg font-bold text-primary sm:text-2xl">

                  MAKTAB HANFIA RAZWIA

                </h2>

                <h3 className="mt-1 text-sm font-semibold text-primary">

                  Admission Acknowledgement Preview

                </h3>

                <span className="mt-2 inline-block rounded-md bg-amber-100 px-2.5 py-1 text-[10px] font-semibold text-amber-800">

                  DEMO — NOT AN OFFICIAL RECEIPT

                </span>

              </div>

              {/* Application Status */}

              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-primary/5 p-3">

                <span className="text-xs font-semibold text-primary">

                  Application Status

                </span>

                <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">

                  {trackingStatusLabels[application.status]}

                </span>

              </div>

              {/* Student Details */}

              <dl className="grid gap-3 sm:grid-cols-2 sm:gap-4">

                {details.map((item) => (

                  <div
                    key={item.label}
                    className="min-w-0 rounded-lg border border-border p-3"
                  >

                    <dt className="text-[11px] text-gray-500">

                      {item.label}

                    </dt>

                    <dd className="mt-1 break-words text-sm font-semibold text-primary">

                      {item.value}

                    </dd>

                  </div>

                ))}

              </dl>

              <p className="mt-4 text-center text-xs leading-5 text-gray-500">

                This is a demonstration acknowledgement.
                It does not prove application submission,
                fee payment or admission confirmation.

              </p>

            </div>

            {/* Print Button */}

            <div className="border-t border-border bg-gray-50 p-3 sm:p-4">

              <button
                type="button"
                onClick={handlePrint}
                className="flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
              >

                <Printer size={17} />

                Print Demo Acknowledgement

              </button>

            </div>

          </section>

          {/* Status Timeline */}

          <section className="rounded-xl border border-border bg-surface p-4 sm:p-5">

            <div className="mb-5 flex items-center gap-2 text-primary">

              <ClipboardList size={21} />

              <h2 className="font-serif text-lg font-bold sm:text-xl">

                Application Timeline

              </h2>

            </div>

            <ol>

              {application.timeline.map((item, index) => {

                const Icon =
                  item.status === "completed"

                    ? CircleCheck

                    : item.status === "current"

                      ? Clock3

                      : Circle;

                return (

                  <li
                    key={item.id}
                    className="relative flex gap-3 pb-5 last:pb-0"
                  >

                    {index !== application.timeline.length - 1 && (

                      <div className="absolute bottom-0 left-[17px] top-9 w-px bg-border" />

                    )}

                    <div
                      className={`
                        relative flex size-9 shrink-0
                        items-center justify-center
                        rounded-full
                        ${
                          item.status === "completed"

                            ? "bg-green-100 text-green-700"

                            : item.status === "current"

                              ? "bg-amber-100 text-amber-700"

                              : "bg-gray-100 text-gray-400"
                        }
                      `}
                    >

                      <Icon size={18} />

                    </div>

                    <div className="min-w-0 flex-1 pt-1">

                      <h3 className="text-sm font-semibold text-primary">

                        {item.title}

                      </h3>

                      <p className="mt-1 text-xs leading-5 text-gray-500">

                        {item.description}

                      </p>

                    </div>

                  </li>

                );

              })}

            </ol>

          </section>

        </>

      )}

      {/* Contact Support */}

      <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 text-center sm:flex-row sm:text-left">

        <div>

          <h3 className="text-sm font-semibold text-primary">

            Need Admission Assistance?

          </h3>

          <p className="mt-1 text-xs text-gray-500">

            Contact the admission office for verified information.

          </p>

        </div>

        <Link
          href="/contact"
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-primary px-3 py-2 text-xs font-semibold text-primary hover:bg-primary/5"
        >

          <Phone size={16} />

          Contact Office

        </Link>

      </div>

    </div>
  );
}