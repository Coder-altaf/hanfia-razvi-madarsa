"use client";

import {
  useState,
  useRef,
  type FormEvent,
} from "react";

import {
  Search,
  Printer,
  IdCard,
  Info,
} from "lucide-react";

import {
  admitCards,
  examSessions,
  examTypes,
  type AdmitCard,
} from "@/data/examinations";

export default function AdmitCardSearch() {

  const [rollNumber, setRollNumber] =
    useState("");

  const [session, setSession] =
    useState("2026-27");

  const [examination, setExamination] =
    useState("annual");

  const [result, setResult] =
    useState<AdmitCard | null>(null);

  const [message, setMessage] =
    useState("");

  const printRef =
    useRef<HTMLDivElement>(null);

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setResult(null);
    setMessage("");

    const found = admitCards.find(
      (item) =>
        item.rollNumber.toUpperCase() ===
          rollNumber.trim().toUpperCase() &&
        item.academicSession === session &&
        item.examinationId === examination
    );

    if (!found) {
      setMessage(
        "Admit card not found. Please check your details."
      );

      return;
    }

    setResult(found);
  };

  // Print Only Admit Card

  const handlePrint = () => {

    if (!printRef.current) return;

    const printWindow = window.open(
      "",
      "_blank",
      "width=800,height=700"
    );

    if (!printWindow) {
      setMessage(
        "Please allow pop-ups to print the admit card."
      );

      return;
    }

    printWindow.opener = null;

    const doc = printWindow.document;

    doc.title = "Examination Admit Card";

    const style = doc.createElement("style");

    style.textContent = `
      @page {
        size: A4;
        margin: 15mm;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        font-family: Arial, sans-serif;
        color: #111;
        font-size: 13px;
      }

      .admit-print {
        width: 100%;
        max-width: 750px;
        margin: 0 auto;
        border: 1px solid #174f3d;
        padding: 20px;
      }

      .admit-print h2,
      .admit-print h3 {
        text-align: center;
        color: #174f3d;
        margin: 8px 0;
      }

      .admit-print header {
        text-align: center;
        border-bottom: 2px solid #174f3d;
        padding-bottom: 12px;
      }

      .admit-print dl {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
        margin: 24px 0;
      }

      .admit-print dt {
        color: #555;
        font-size: 11px;
      }

      .admit-print dd {
        margin: 5px 0 0;
        font-weight: bold;
      }

      .admit-print footer {
        margin-top: 30px;
        border-top: 1px solid #999;
        padding-top: 12px;
      }

      .admit-print p {
        line-height: 1.6;
      }

      .demo-label {
        text-align: center;
        font-weight: bold;
        color: #9a6700;
      }
    `;

    doc.head.appendChild(style);

    doc.body.appendChild(
      printRef.current.cloneNode(true)
    );

    printWindow.focus();
    printWindow.print();
  };

  const inputClass = `
    h-10 w-full rounded-lg
    border border-border bg-background
    px-3 text-sm outline-none
    focus:border-primary
  `;

  const studentDetails = result
    ? [
        {
          label: "Student Name",
          value: result.studentName,
        },
        {
          label: "Guardian Name",
          value: result.guardianName,
        },
        {
          label: "Roll Number",
          value: result.rollNumber,
        },
        {
          label: "Registration Number",
          value: result.registrationNumber,
        },
        {
          label: "Class / Program",
          value: result.className,
        },
        {
          label: "Academic Session",
          value: result.academicSession,
        },
        {
          label: "Examination",
          value: result.examination,
        },
        {
          label: "Examination Centre",
          value: result.center,
        },
      ]
    : [];

  return (
    <div className="mx-auto max-w-3xl">

      {/* Search Form */}

      <section className="
        rounded-xl border border-border
        bg-surface p-4 sm:p-5
      ">

        <div className="mb-4 flex items-center gap-2 text-primary">

          <IdCard size={23} />

          <h2 className="font-serif text-xl font-bold">
            Search Admit Card
          </h2>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-3"
        >

          <div className="grid gap-3 sm:grid-cols-2">

            <label>

              <span className="mb-1.5 block text-xs font-semibold">
                Academic Session
              </span>

              <select
                value={session}
                onChange={(event) => {
                  setSession(event.target.value);
                  setResult(null);
                  setMessage("");
                }}
                className={inputClass}
              >

                {examSessions.map((item) => (
                  <option
                    key={item.id}
                    value={item.id}
                  >
                    {item.label}
                  </option>
                ))}

              </select>

            </label>

            <label>

              <span className="mb-1.5 block text-xs font-semibold">
                Examination
              </span>

              <select
                value={examination}
                onChange={(event) => {
                  setExamination(event.target.value);
                  setResult(null);
                  setMessage("");
                }}
                className={inputClass}
              >

                {examTypes.map((item) => (
                  <option
                    key={item.id}
                    value={item.id}
                  >
                    {item.label}
                  </option>
                ))}

              </select>

            </label>

          </div>

          <label className="block">

            <span className="mb-1.5 block text-xs font-semibold">
              Roll Number *
            </span>

            <input
              type="text"
              required
              value={rollNumber}
              onChange={(event) => {
                setRollNumber(event.target.value);
                setResult(null);
                setMessage("");
              }}
              placeholder="Enter roll number"
              className={inputClass}
            />

          </label>

          <button
            type="submit"
            className="
              flex min-h-10 w-full
              items-center justify-center
              gap-2 rounded-lg bg-primary
              px-4 py-2 text-sm
              font-semibold text-white
              hover:bg-primary-dark
            "
          >
            <Search size={17} />

            Search Admit Card
          </button>

        </form>

        <div className="
          mt-3 flex items-start gap-2
          rounded-lg bg-primary/5 p-3
          text-xs text-primary
        ">
          <Info size={16} className="shrink-0" />

          Demo Roll Number: DEMO-001
        </div>

        {message && (
          <p
            role="status"
            className="
              mt-3 rounded-lg
              bg-amber-50 p-3
              text-sm text-amber-800
            "
          >
            {message}
          </p>
        )}

      </section>

      {/* Admit Card */}

      {result && (

        <section className="
          mt-4 overflow-hidden
          rounded-xl border border-border
          bg-white
        ">

          <div
            ref={printRef}
            className="admit-print p-4 sm:p-6"
          >

            <header className="border-b border-border pb-4 text-center">

              <h2
                lang="ur"
                dir="rtl"
                className="text-xl font-bold text-primary"
              >
                مکتب حنفیہ رضویہ
              </h2>

              <h2 className="
                mt-1 font-serif text-lg
                font-bold text-primary
                sm:text-xl
              ">
                MAKTAB HANFIA RAZWIA
              </h2>

              <h3 className="mt-3 text-sm font-bold">
                EXAMINATION ADMIT CARD
              </h3>

              {result.isDemo && (
                <p className="demo-label mt-2 text-xs text-amber-700">
                  DEMO — NOT VALID FOR EXAMINATION
                </p>
              )}

            </header>

            <dl className="my-4 grid grid-cols-2 gap-4">

              {studentDetails.map((item) => (

                <div
                  key={item.label}
                  className="min-w-0"
                >

                  <dt className="text-xs text-gray-500">
                    {item.label}
                  </dt>

                  <dd className="
                    mt-1 break-words
                    text-xs font-semibold
                    text-primary sm:text-sm
                  ">
                    {item.value}
                  </dd>

                </div>

              ))}

            </dl>

            <footer className="border-t border-border pt-3">

              <p className="text-xs leading-5 text-gray-600">
                Verify your examination details and
                contact the madarsa office for official
                admit card issuance.
              </p>

            </footer>

          </div>

          {/* Print Button */}

          <div className="border-t border-border bg-background p-3">

            <button
              type="button"
              onClick={handlePrint}
              className="
                flex min-h-10 w-full
                items-center justify-center
                gap-2 rounded-lg
                bg-primary px-4 py-2
                text-sm font-semibold
                text-white hover:bg-primary-dark
              "
            >
              <Printer size={17} />

              Print / Save as PDF
            </button>

          </div>

        </section>

      )}

    </div>
  );
}