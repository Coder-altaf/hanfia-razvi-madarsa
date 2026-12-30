"use client";

import {
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";

import {
  Search,
  RotateCcw,
  Info,
  FileQuestion,
} from "lucide-react";

import {
  academicSessions,
  examinations,
  studentResults,
} from "@/data/results";

import type {
  ResultSearchData,
  StudentResult,
} from "@/types/result";

import ResultMarksheet from "./ResultMarksheet";

const initialForm: ResultSearchData = {
  session: "",
  examination: "",
  rollNumber: "",
  registrationNumber: "",
};

const inputClass = `
  min-h-[42px] w-full
  rounded-lg border border-border
  bg-background px-3 py-2
  text-sm text-primary-dark
  outline-none focus:border-primary
  focus:ring-2 focus:ring-primary/10
`;

export default function ResultSearch() {

  // ========================================
  // STATES
  // ========================================

  const [formData, setFormData] =
    useState<ResultSearchData>(initialForm);

  const [result, setResult] =
    useState<StudentResult | null>(null);

  const [error, setError] =
    useState("");

  const [searched, setSearched] =
    useState(false);

  // ========================================
  // INPUT CHANGE
  // ========================================

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {

    const { name, value } = event.target;

    setFormData((previous) => ({

      ...previous,

      [name]: value,

    }));

    setError("");
    setResult(null);
    setSearched(false);

  };

  // ========================================
  // SEARCH RESULT
  // ========================================

  const handleSearch = (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    setResult(null);
    setError("");
    setSearched(false);

    const roll =
      formData.rollNumber.trim().toUpperCase();

    const registration =
      formData.registrationNumber.trim().toUpperCase();

    if (
      !formData.session ||
      !formData.examination ||
      !roll ||
      !registration
    ) {

      setError(
        "Please complete all result search fields."
      );

      return;
    }

    const matchedResult =
      studentResults.find(
        (item) =>

          item.isDemo &&

          item.isPublished &&

          item.academicSession ===
            formData.session &&

          item.examinationId ===
            formData.examination &&

          item.rollNumber.toUpperCase() ===
            roll &&

          item.registrationNumber.toUpperCase() ===
            registration
      );

    setSearched(true);

    if (matchedResult) {

      setResult(matchedResult);

    }

  };

  // ========================================
  // RESET
  // ========================================

  const resetForm = () => {

    setFormData(initialForm);

    setResult(null);

    setError("");

    setSearched(false);

  };

  // ========================================
  // FILL DEMO CREDENTIALS
  // ========================================

  const fillDemo = () => {

    setFormData({
      session: "2026-27",
      examination: "annual",
      rollNumber: "DEMO-001",
      registrationNumber: "DEMO-REG-001",
    });

    setResult(null);
    setError("");
    setSearched(false);

  };

  return (
    <div className="mx-auto max-w-[850px]">

      {/* Search Card */}

      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">

        {/* Card Header */}

        <div className="flex items-center gap-3 border-b border-border bg-primary/5 p-4">

          <div className="rounded-lg bg-primary p-2.5 text-white">

            <Search size={22} />

          </div>

          <div>

            <h2 className="font-serif text-lg font-bold text-primary sm:text-xl">

              Search Your Result

            </h2>

            <p className="mt-1 text-xs text-gray-500">

              Enter your examination information.

            </p>

          </div>

        </div>

        <form
          onSubmit={handleSearch}
          className="p-4 sm:p-6"
        >

          <div className="grid gap-4 sm:grid-cols-2">

            {/* Academic Session */}

            <div>

              <label
                htmlFor="session"
                className="mb-1.5 block text-sm font-medium text-primary-dark"
              >

                Academic Session *

              </label>

              <select
                id="session"
                name="session"
                required
                value={formData.session}
                onChange={handleChange}
                className={inputClass}
              >

                <option value="">

                  Select Session

                </option>

                {academicSessions.map(
                  (session) => (

                    <option
                      key={session.id}
                      value={session.id}
                    >

                      {session.label}

                    </option>

                  )
                )}

              </select>

            </div>

            {/* Examination */}

            <div>

              <label
                htmlFor="examination"
                className="mb-1.5 block text-sm font-medium text-primary-dark"
              >

                Examination *

              </label>

              <select
                id="examination"
                name="examination"
                required
                value={formData.examination}
                onChange={handleChange}
                className={inputClass}
              >

                <option value="">

                  Select Examination

                </option>

                {examinations.map((exam) => (

                  <option
                    key={exam.id}
                    value={exam.id}
                  >

                    {exam.title}

                  </option>

                ))}

              </select>

            </div>

            {/* Roll Number */}

            <div>

              <label
                htmlFor="rollNumber"
                className="mb-1.5 block text-sm font-medium text-primary-dark"
              >

                Roll Number *

              </label>

              <input
                id="rollNumber"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                required
                placeholder="Enter roll number"
                className={inputClass}
              />

            </div>

            {/* Registration Number */}

            <div>

              <label
                htmlFor="registrationNumber"
                className="mb-1.5 block text-sm font-medium text-primary-dark"
              >

                Registration Number *

              </label>

              <input
                id="registrationNumber"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                required
                placeholder="Enter registration number"
                className={inputClass}
              />

            </div>

          </div>

          {/* Errors */}

          {error && (

            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >

              <Info size={18} />

              {error}

            </div>

          )}

          {/* Buttons */}

          <div className="mt-5 flex gap-3">

            <button
              type="button"
              onClick={resetForm}
              className="
                inline-flex min-h-11 items-center
                gap-2 rounded-lg border
                border-border px-4
                text-sm font-medium text-primary
              "
            >

              <RotateCcw size={16} />

              Reset

            </button>

            <button
              type="submit"
              className="
                inline-flex min-h-11 flex-1
                items-center justify-center gap-2
                rounded-lg bg-primary
                px-4 text-sm font-semibold text-white
                hover:bg-primary-dark
              "
            >

              <Search size={17} />

              View Result

            </button>

          </div>

          {/* Demo Button */}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#f7f5ec] p-3">

            <p className="text-xs text-gray-600">

              Testing the result page? Use sample credentials.

            </p>

            <button
              type="button"
              onClick={fillDemo}
              className="text-xs font-semibold text-primary underline"

            >

              Fill Demo Data

            </button>

          </div>

        </form>

      </div>

      {/* Result Not Found */}

      {searched && !result && (

        <div
          role="status"
          className="mt-5 rounded-xl border border-border bg-surface p-7 text-center"
        >

          <FileQuestion
            size={38}
            className="mx-auto mb-3 text-primary"
          />

          <h3 className="font-serif text-xl font-bold text-primary">

            Result Not Found

          </h3>

          <p className="mt-2 text-sm leading-7 text-gray-500">

            Please check your information or confirm
            whether the examination result is published.

          </p>

        </div>

      )}

      {/* Result Marksheet */}

      {result && (

        <ResultMarksheet result={result} />

      )}

    </div>
  );
}