"use client";

import React from "react";
import { useScannerContext } from "@/components/Contexts/ScannerContext";
import { CameraCapture } from "@/components/CameraCapture";
import { ImageCropper } from "@/components/ImageCropper";
import { OCRProcessor } from "@/components/OCRProcessor";
import { TextEditor } from "@/components/TextEditor";
import { PDFExporter } from "@/components/PDFExporter";

export default function ScannerPage() {
  const { step } = useScannerContext();

  const steps = [
    { id: "upload", label: "Upload", number: 1 },
    { id: "crop", label: "Crop", number: 2 },
    { id: "ocr", label: "OCR", number: 3 },
    { id: "edit", label: "Edit", number: 4 },
    { id: "export", label: "Export", number: 5 },
  ];

  const getStepStatus = (stepId: string, index: number) => {
    const currentIndex = steps.findIndex((s) => s.id === step);
    if (stepId === step) return "active";
    if (index < currentIndex) return "completed";
    return "pending";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-2 sm:p-4">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Progress Indicator */}
        <div className="bg-purple-50 border-b-2 border-purple-200 px-3 py-4 sm:px-6 sm:py-6 overflow-x-auto">
          <div className="flex items-center justify-between min-w-max sm:min-w-0 mx-auto max-w-4xl">
            {steps.map((s, index) => {
              const status = getStepStatus(s.id, index);
              return (
                <React.Fragment key={s.id}>
                  {/* Step */}
                  <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                    <div
                      className={`
                        w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center 
                        font-semibold text-sm sm:text-base transition-all duration-300
                        ${
                          status === "completed"
                            ? "bg-purple-700 text-white scale-100"
                            : status === "active"
                            ? "bg-purple-600 text-white scale-110 shadow-lg ring-4 ring-purple-200"
                            : "bg-purple-100 text-purple-400 scale-100"
                        }
                      `}
                    >
                      {status === "completed" ? (
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      ) : (
                        s.number
                      )}
                    </div>
                    <div
                      className={`
                        text-xs sm:text-sm font-medium text-center whitespace-nowrap
                        ${
                          status === "active"
                            ? "text-purple-700 font-semibold"
                            : status === "completed"
                            ? "text-purple-600"
                            : "text-gray-400"
                        }
                      `}
                    >
                      {s.label}
                    </div>
                  </div>

                  {/* Line */}
                  {index < steps.length - 1 && (
                    <div className="flex-1 mx-1.5 sm:mx-3 h-0.5 bg-purple-200 relative">
                      <div
                        className={`
                          absolute inset-0 bg-purple-600 transition-all duration-500
                          ${status === "completed" ? "w-full" : "w-0"}
                        `}
                      ></div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-8">
          {step === "upload" && <CameraCapture />}
          {step === "crop" && <ImageCropper />}
          {step === "ocr" && <OCRProcessor />}
          {step === "edit" && <TextEditor />}
          {step === "export" && <PDFExporter />}
        </div>
      </div>
    </div>
  );
}
