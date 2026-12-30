
"use client";

import {
  Printer,
  GraduationCap,
} from "lucide-react";

import type { StudentResult } from "@/types/result";

import { examinations } from "@/data/results";

import {
  getTotalMaximumMarks,
  getTotalObtainedMarks,
  getPercentage,
  getResultStatus,
  getGrade,
} from "@/utils/result.utils";

interface ResultMarksheetProps {
  result: StudentResult;
}

export default function ResultMarksheet({
  result,
}: ResultMarksheetProps) {
  // ========================================
  // RESULT CALCULATIONS
  // ========================================

  const maximumMarks =
    getTotalMaximumMarks(result.subjects);

  const obtainedMarks =
    getTotalObtainedMarks(result.subjects);

  const percentage =
    getPercentage(result.subjects);

  const status =
    getResultStatus(result.subjects);

  const grade =
    getGrade(percentage, status);

  const examinationName =
    examinations.find(
      (exam) => exam.id === result.examinationId
    )?.title || "Examination";

  // ========================================
  // STUDENT INFORMATION
  // ========================================

  const studentDetails = [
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
      label: "Examination",
      value: examinationName,
    },
  ];

  // ========================================
  // RESULT SUMMARY
  // ========================================

  const resultSummary = [
    {
      title: "Total Marks",
      value: `${obtainedMarks}/${maximumMarks}`,
    },
    {
      title: "Percentage",
      value: `${percentage}%`,
    },
    {
      title: "Grade",
      value: grade,
    },
    {
      title: "Result",
      value: status,
    },
  ];

  // ========================================
  // PRINT / SAVE PDF
  // ========================================

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="
      mx-auto mt-4 w-full
      max-w-[800px]
      print:mt-0 print:max-w-none
    ">

      {/* ==================================
          PRINT TOOLBAR
      ================================== */}

      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 print:hidden">

        <h2 className="font-serif text-lg font-bold text-primary">
          Result Details
        </h2>

        <button
          type="button"
          onClick={handlePrint}
          className="
            inline-flex min-h-9 items-center
            justify-center gap-1.5
            rounded-md bg-primary
            px-3 py-2 text-xs
            font-semibold text-white
            transition-colors
            hover:bg-primary-dark
          "
        >
          <Printer size={15} />

          Print / Save PDF
        </button>

      </div>

      {/* ==================================
          PRINTABLE MARKSHEET
      ================================== */}

      <article
        id="printable-marksheet"
        className="
          overflow-hidden rounded-lg
          border border-secondary/50 bg-white
          print:rounded-none
          print:shadow-none
          print:[print-color-adjust:exact]
        "
      >

        {/* ==================================
            MARKSHEET HEADER
        ================================== */}

        <div className="
          border-b border-secondary/40
          bg-[#f7f5ec]
          px-3 py-3 text-center
          sm:py-4
        ">

          <GraduationCap
            size={28}
            className="mx-auto mb-1.5 text-primary"
          />

          <h2 className="
            font-serif text-[18px]
            font-bold leading-tight
            text-primary sm:text-[22px]
          ">
            MAKTAB HANFIA RAZWIA
          </h2>

          <p className="
            mt-1 text-xs font-semibold
            text-primary sm:text-sm
          ">
            {examinationName}
          </p>

          <p className="mt-1 text-[11px] text-gray-600">
            Academic Session:{" "}
            {result.academicSession}
          </p>

          {result.isDemo && (
            <div className="mt-2">

              <span className="
                inline-block rounded
                bg-amber-100 px-2 py-1
                text-[10px] font-semibold
                text-amber-800
              ">
                SAMPLE MARKSHEET — NOT OFFICIAL
              </span>

            </div>
          )}

        </div>

        {/* ==================================
            MARKSHEET BODY
        ================================== */}

        <div className="px-3 py-3 sm:p-4">

          {/* STUDENT DETAILS */}

          <div className="
            grid grid-cols-2
            gap-x-3 gap-y-2.5
            sm:grid-cols-3 sm:gap-x-5
            print:grid-cols-3
          ">

            {studentDetails.map((item) => (

              <div
                key={item.label}
                className="min-w-0"
              >

                <p className="text-[11px] text-gray-500">
                  {item.label}
                </p>

                <p className="
                  mt-0.5 break-words
                  text-xs font-semibold
                  leading-5 text-primary
                  sm:text-[13px]
                ">
                  {item.value}
                </p>

              </div>

            ))}

          </div>

          {/* ==================================
              RESULT SUMMARY
          ================================== */}

          <div className="
            mt-3.5 grid grid-cols-2
            gap-2 sm:grid-cols-4
            print:grid-cols-4
          ">

            {resultSummary.map((item) => (

              <div
                key={item.title}
                className="
                  min-w-0 rounded-md border
                  border-primary/10
                  bg-primary/5 px-2 py-2
                  text-center
                "
              >

                <p className="text-[11px] text-gray-500">
                  {item.title}
                </p>

                <p
                  className={`
                    mt-0.5 break-words
                    text-base font-bold
                    sm:text-lg
                    ${
                      String(item.value).toUpperCase() === "FAIL"
                        ? "text-red-600"
                        : "text-primary"
                    }
                  `}
                >
                  {item.value}
                </p>

              </div>

            ))}

          </div>

          {/* ==================================
              SUBJECT-WISE MARKS
          ================================== */}

          <div className="mt-4">

            <h3 className="
              mb-2 font-serif text-base
              font-bold text-primary
            ">
              Subject-wise Marks
            </h3>

            <div className="
              overflow-hidden rounded-md
              border border-border
            ">

              <table className="
                w-full table-fixed
                text-left text-[11px]
                sm:text-xs
              ">

                {/* RESPONSIVE COLUMN WIDTH */}

                <colgroup>
                  <col className="w-[34%]" />
                  <col className="w-[13%]" />
                  <col className="w-[13%]" />
                  <col className="w-[21%]" />
                  <col className="w-[19%]" />
                </colgroup>

                {/* TABLE HEADER */}

                <thead className="bg-primary text-white">

                  <tr>

                    <th
                      scope="col"
                      className="px-1.5 py-2 sm:px-3"
                    >
                      Subject
                    </th>

                    <th
                      scope="col"
                      className="px-1 py-2 text-center"
                    >
                      Max
                    </th>

                    <th
                      scope="col"
                      className="px-1 py-2 text-center"
                    >
                      Pass
                    </th>

                    <th
                      scope="col"
                      className="px-1 py-2 text-center"
                    >
                      <span className="sm:hidden">
                        Marks
                      </span>

                      <span className="hidden sm:inline">
                        Obtained
                      </span>
                    </th>

                    <th
                      scope="col"
                      className="px-1 py-2 text-center"
                    >
                      Status
                    </th>

                  </tr>

                </thead>

                {/* TABLE BODY */}

                <tbody className="divide-y divide-border">

                  {result.subjects.map((subject, index) => {

                    const passed =
                      subject.obtainedMarks >=
                      subject.passingMarks;

                    return (

                      <tr
                        key={subject.id}
                        className={`
                          print:break-inside-avoid
                          ${
                            index % 2 === 0
                              ? "bg-white"
                              : "bg-gray-50/60"
                          }
                        `}
                      >

                        <th
                          scope="row"
                          className="
                            break-words px-1.5
                            py-2 font-medium
                            text-primary sm:px-3
                          "
                        >
                          {subject.subject}
                        </th>

                        <td className="px-1 py-2 text-center">
                          {subject.maximumMarks}
                        </td>

                        <td className="px-1 py-2 text-center">
                          {subject.passingMarks}
                        </td>

                        <td className="
                          px-1 py-2 text-center
                          font-semibold text-gray-800
                        ">
                          {subject.obtainedMarks}
                        </td>

                        <td className="px-1 py-2 text-center">

                          <span
                            className={`
                              inline-block rounded
                              px-1 py-0.5
                              text-[10px] font-semibold
                              sm:px-2
                              ${
                                passed
                                  ? "bg-green-50 text-green-700"
                                  : "bg-red-50 text-red-700"
                              }
                            `}
                          >
                            {passed ? "PASS" : "FAIL"}
                          </span>

                        </td>

                      </tr>

                    );
                  })}

                </tbody>

                {/* TOTAL MARKS */}

                <tfoot className="
                  border-t border-secondary/30
                  bg-[#f7f5ec]
                  font-bold text-primary
                ">

                  <tr>

                    <td className="px-1.5 py-2 sm:px-3">
                      Total
                    </td>

                    <td className="px-1 py-2 text-center">
                      {maximumMarks}
                    </td>

                    <td className="px-1 py-2 text-center">
                      —
                    </td>

                    <td className="px-1 py-2 text-center">
                      {obtainedMarks}
                    </td>

                    <td
                      className={`
                        break-words px-1 py-2
                        text-center
                        ${
                          String(status).toUpperCase() === "FAIL"
                            ? "text-red-600"
                            : "text-green-700"
                        }
                      `}
                    >
                      {status}
                    </td>

                  </tr>

                </tfoot>

              </table>

            </div>

          </div>

          {/* ==================================
              MARKSHEET FOOTER
          ================================== */}

          <div className="
            mt-3 border-t border-border
            pt-2.5 text-center
          ">

            <p className="
              mx-auto max-w-lg
              text-[11px] leading-5
              text-gray-500
            ">
              {result.isDemo
                ? "This is a demonstration marksheet and cannot be used as an official academic document."
                : "Please verify the result with the madarsa examination office."}
            </p>

          </div>

        </div>

      </article>

    </div>
  );
}
