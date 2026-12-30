"use client";

import { useState } from "react";

import {
  CalendarDays,
  Clock3,
  BookOpen,
} from "lucide-react";

import {
  examSessions,
  examTypes,
  examSchedule,
} from "@/data/examinations";

export default function ExamSchedule() {

  const [session, setSession] =
    useState("2026-27");

  const [examination, setExamination] =
    useState("annual");

  const [className, setClassName] =
    useState("all");

  const classes = Array.from(
    new Set(
      examSchedule.map((item) => item.className)
    )
  );

  const filteredSchedule = examSchedule.filter(
    (item) =>
      session === "2026-27" &&
      item.examinationId === examination &&
      (
        className === "all" ||
        item.className === className
      )
  );

  const selectClass = `
    h-10 w-full min-w-0 rounded-lg
    border border-border bg-background
    px-3 text-sm outline-none
    focus:border-primary
  `;

  const formatDate = (value: string) =>
    new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeZone: "UTC",
    }).format(new Date(value));

  return (
    <div className="mx-auto max-w-5xl">

      {/* Filters */}

      <div className="
        grid gap-3 rounded-xl
        border border-border
        bg-surface p-3
        sm:grid-cols-3 sm:p-4
      ">

        <label className="min-w-0">

          <span className="mb-1.5 block text-xs font-semibold text-primary">
            Academic Session
          </span>

          <select
            value={session}
            onChange={(event) =>
              setSession(event.target.value)
            }
            className={selectClass}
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

        <label className="min-w-0">

          <span className="mb-1.5 block text-xs font-semibold text-primary">
            Examination
          </span>

          <select
            value={examination}
            onChange={(event) =>
              setExamination(event.target.value)
            }
            className={selectClass}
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

        <label className="min-w-0">

          <span className="mb-1.5 block text-xs font-semibold text-primary">
            Class / Program
          </span>

          <select
            value={className}
            onChange={(event) =>
              setClassName(event.target.value)
            }
            className={selectClass}
          >

            <option value="all">
              All Classes
            </option>

            {classes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

        </label>

      </div>

      {/* Schedule Heading */}

      <div className="mb-3 mt-5 flex flex-wrap items-center justify-between gap-2">

        <h2 className="font-serif text-xl font-bold text-primary">
          Examination Date Sheet
        </h2>

        <span className="rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-700">
          Demo Schedule
        </span>

      </div>

      {filteredSchedule.length > 0 ? (
        <>

          {/* Desktop Table */}

          <div className="
            hidden overflow-x-auto
            rounded-xl border border-border
            bg-surface md:block
          ">

            <table className="w-full text-left text-sm">

              <thead className="bg-primary text-white">

                <tr>
                  <th scope="col" className="px-4 py-3">
                    Subject
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Class
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Date
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Timing
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Duration
                  </th>
                </tr>

              </thead>

              <tbody className="divide-y divide-border">

                {filteredSchedule.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-primary/5"
                  >

                    <td className="px-4 py-3 font-semibold text-primary">
                      {item.subject}
                    </td>

                    <td className="px-4 py-3">
                      {item.className}
                    </td>

                    <td className="px-4 py-3">
                      {formatDate(item.date)}
                    </td>

                    <td className="px-4 py-3">
                      {item.time}
                    </td>

                    <td className="px-4 py-3">
                      {item.duration}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          {/* Mobile Schedule Cards */}

          <div className="space-y-2 md:hidden">

            {filteredSchedule.map((item) => (

              <article
                key={item.id}
                className="
                  rounded-xl border
                  border-border bg-surface
                  p-3
                "
              >

                <div className="flex items-start gap-3">

                  <div className="
                    flex size-9 shrink-0
                    items-center justify-center
                    rounded-lg bg-primary/10
                    text-primary
                  ">
                    <BookOpen size={18} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-sm font-bold text-primary">
                      {item.subject}
                    </h3>

                    <p className="mt-0.5 text-xs text-gray-500">
                      {item.className}
                    </p>

                    <div className="
                      mt-2 flex flex-wrap
                      items-center gap-x-3
                      gap-y-2 text-xs
                      text-gray-600
                    ">

                      <span className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        {formatDate(item.date)}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock3 size={14} />
                        {item.time}
                      </span>

                    </div>

                    <p className="mt-2 text-xs font-medium text-primary">
                      Duration: {item.duration}
                    </p>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </>
      ) : (

        <div
          role="status"
          className="
            rounded-xl border border-border
            bg-surface px-4 py-8
            text-center
          "
        >

          <CalendarDays
            size={30}
            className="mx-auto mb-3 text-primary"
          />

          <h3 className="font-semibold text-primary">
            No Schedule Available
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            Please select another examination.
          </p>

        </div>

      )}

    </div>
  );
}