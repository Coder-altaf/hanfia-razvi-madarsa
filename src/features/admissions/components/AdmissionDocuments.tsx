
import {
  FileText,
  Download,
  ExternalLink,
} from "lucide-react";

import { admissionData } from "@/data/admissions";

export default function AdmissionDocuments() {
  if (admissionData.documents.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#f7f5ec] py-5 md:py-7">

      <div className="mx-auto w-full max-w-[1000px] px-3 sm:px-6">

        {/* Heading */}

        <div className="mb-4 text-center">

          <h2 className="font-serif text-xl font-bold text-primary md:text-2xl">
            Admission Documents
          </h2>

          <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-secondary" />

        </div>

        {/* PDF Documents */}

        <div className="space-y-2.5">

          {admissionData.documents.map((document) => (

            <article
              key={document.id}
              className="
                flex flex-col gap-3
                rounded-lg border border-border
                bg-white p-3
                sm:flex-row sm:items-center
                sm:justify-between
              "
            >

              {/* File Information */}

              <div className="flex min-w-0 flex-1 items-center gap-3">

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                  <FileText size={21} />
                </div>

                <div className="min-w-0 flex-1">

                  <h3 className="break-words text-sm font-semibold text-primary">
                    {document.title}
                  </h3>

                  <p className="mt-1 break-words text-xs leading-5 text-gray-500">
                    {document.description}
                  </p>

                </div>

              </div>

              {/* PDF Actions */}

              <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">

                <a
                  href={document.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex min-h-10 items-center
                    justify-center gap-1.5
                    rounded-md border border-primary/20
                    px-3 py-2 text-xs font-semibold
                    text-primary hover:bg-primary/10
                  "
                >
                  <ExternalLink size={15} />
                  View PDF
                </a>

                <a
                  href={document.url}
                  download
                  className="
                    inline-flex min-h-10 items-center
                    justify-center gap-1.5
                    rounded-md bg-primary px-3 py-2
                    text-xs font-semibold text-white
                    hover:bg-primary-dark
                  "
                >
                  <Download size={15} />
                  Download
                </a>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}
