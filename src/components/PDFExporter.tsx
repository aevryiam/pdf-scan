"use client";

import React, { useState } from "react";
import { jsPDF } from "jspdf";
import NextImage from "next/image";
import { useScannerContext } from "@/components/Contexts/ScannerContext";
import { Button } from "@/components/Elements";

export const PDFExporter: React.FC = () => {
  const { ocrText, croppedImage, resetScanner } = useScannerContext();
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  const handleExportPDF = async () => {
    setIsExporting(true);

    try {
      const pdf = new jsPDF();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      const maxWidth = pageWidth - 2 * margin;

      // Add image if available
      if (croppedImage) {
        const img = new Image();
        img.src = croppedImage;
        await new Promise((resolve) => {
          img.onload = resolve;
        });

        const imgWidth = img.width;
        const imgHeight = img.height;
        const ratio = Math.min(maxWidth / imgWidth, pageHeight / 2 / imgHeight);
        const scaledWidth = imgWidth * ratio;
        const scaledHeight = imgHeight * ratio;

        pdf.addImage(
          croppedImage,
          "JPEG",
          margin,
          margin,
          scaledWidth,
          scaledHeight
        );
      }

      // Add text
      const startY = croppedImage ? pageHeight / 2 + 20 : margin;
      pdf.setFontSize(12);
      const splitText = pdf.splitTextToSize(ocrText, maxWidth);

      let currentY = startY;
      splitText.forEach((line: string) => {
        if (currentY > pageHeight - margin) {
          pdf.addPage();
          currentY = margin;
        }
        pdf.text(line, margin, currentY);
        currentY += 7;
      });

      // Save PDF
      const fileName = `scan-${Date.now()}.pdf`;
      pdf.save(fileName);

      setExportComplete(true);
    } catch (error) {
      console.error("Error exporting PDF:", error);
      alert("Gagal mengekspor PDF. Silakan coba lagi.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleNewScan = () => {
    setExportComplete(false);
    resetScanner();
  };

  return (
    <div className="max-w-3xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-black mb-2">Export PDF</h2>
        <p className="text-sm text-gray-600">
          {exportComplete
            ? "PDF berhasil dibuat dan diunduh!"
            : "Siap untuk mengekspor dokumen Anda ke PDF"}
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {!exportComplete ? (
          <>
            <div className="flex flex-col gap-8">
              {croppedImage && (
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h3 className="text-base font-semibold text-black mb-4">
                    Preview Gambar:
                  </h3>
                  <NextImage
                    src={croppedImage}
                    alt="Preview"
                    width={500}
                    height={500}
                    className="max-w-full h-auto rounded"
                  />
                </div>
              )}
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-base font-semibold text-black mb-4">
                  Preview Teks:
                </h3>
                <div className="max-h-48 overflow-y-auto p-4 bg-white rounded border border-gray-200 text-sm leading-6 text-gray-700 whitespace-pre-wrap">
                  {ocrText || "Tidak ada teks"}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <Button
                onClick={handleExportPDF}
                variant="primary"
                disabled={isExporting}
                fullWidth
              >
                {isExporting ? "Mengekspor..." : "Download PDF"}
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="flex justify-center mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-20 h-20 text-purple-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              PDF Berhasil Dibuat!
            </h3>
            <p className="text-base text-gray-600 mb-8">
              File PDF telah diunduh ke perangkat Anda.
            </p>
            <Button onClick={handleNewScan} variant="primary" fullWidth>
              Scan Dokumen Baru
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
