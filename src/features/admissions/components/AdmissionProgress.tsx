import {
  UserRound,
  UsersRound,
  MapPin,
  BookOpen,
  GraduationCap,
  FileText,
  Wallet,
  ClipboardCheck,
  Check,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { admissionSteps } from "@/data/admission-application";

import type { AdmissionStepId } from "@/types/admission";

interface AdmissionProgressProps {
  currentStep: number;
}

const stepIcons: Record<AdmissionStepId, LucideIcon> = {
  student: UserRound,
  guardian: UsersRound,
  address: MapPin,
  academic: BookOpen,
  course: GraduationCap,
  documents: FileText,
  fees: Wallet,
  review: ClipboardCheck,
};

export default function AdmissionProgress({
  currentStep,
}: AdmissionProgressProps) {

  const totalSteps = admissionSteps.length;

  const activeStep = Math.max(
    0,
    Math.min(currentStep, totalSteps - 1)
  );

  const progress = totalSteps
    ? Math.round(((activeStep + 1) / totalSteps) * 100)
    : 0;

  return (
    <div className="space-y-3">

      {/* Progress Heading */}

      <div className="flex items-center justify-between gap-3">

        <span className="text-xs font-semibold text-primary sm:text-sm">
          Application Progress
        </span>

        <span className="text-xs font-bold text-primary sm:text-sm">
          {progress}%
        </span>

      </div>

      {/* Progress Bar */}

      <div
        role="progressbar"
        aria-label="Application step progress"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 overflow-hidden rounded-full bg-primary/10"
      >

        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${progress}%` }}
        />

      </div>

      {/* Steps */}

      <ol className="grid grid-cols-4 gap-2 md:grid-cols-8">

        {admissionSteps.map((step, index) => {

          const Icon = stepIcons[step.id] ?? UserRound;

          const isCompleted = index < activeStep;

          const isCurrent = index === activeStep;

          return (
            <li
              key={step.id}
              aria-current={isCurrent ? "step" : undefined}
              className={`
                flex min-w-0 flex-col items-center
                gap-1.5 rounded-lg border px-1
                py-2 text-center transition-colors
                ${
                  isCurrent
                    ? "border-secondary bg-secondary/10"
                    : isCompleted
                      ? "border-green-200 bg-green-50"
                      : "border-border bg-background"
                }
              `}
            >

              <div
                className={`
                  flex size-8 items-center
                  justify-center rounded-full sm:size-9
                  ${
                    isCurrent
                      ? "bg-primary text-white"
                      : isCompleted
                        ? "bg-green-700 text-white"
                        : "bg-primary/10 text-gray-500"
                  }
                `}
              >

                {isCompleted
                  ? <Check size={17} />
                  : <Icon size={17} />
                }

              </div>

              <span
                className={`
                  w-full break-words text-[10px]
                  font-semibold leading-4 sm:text-[11px]
                  ${
                    isCurrent || isCompleted
                      ? "text-primary"
                      : "text-gray-500"
                  }
                `}
              >
                {step.shortTitle}
              </span>

            </li>
          );

        })}

      </ol>

    </div>
  );
}
