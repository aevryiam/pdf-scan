"use client";

import React, { useEffect, useState } from "react";
import { createWorker } from "tesseract.js";
import Image from "next/image";
import { useScannerContext } from "@/components/Contexts/ScannerContext";
import { LoadingSpinner, Button } from "@/components/Elements";

export const OCRProcessor: React.FC = () => {
  const { croppedImage, setOcrText, setStep, isProcessing, setIsProcessing } =
    useScannerContext();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Memulai OCR...");

  useEffect(() => {
    const processOCR = async () => {
      if (!croppedImage || isProcessing) return;

      setIsProcessing(true);
      setProgress(0);
      setStatus("Menginisialisasi Tesseract...");

      try {
        const worker = await createWorker("ind", 1, {
          logger: (m) => {
            if (m.status === "recognizing text") {
              setProgress(Math.round(m.progress * 100));
              setStatus(`Mengenali teks: ${Math.round(m.progress * 100)}%`);
            } else {
              setStatus(m.status);
            }
          },
        });

        const {
          data: { text },
        } = await worker.recognize(croppedImage);

        await worker.terminate();

        setOcrText(text);
        setIsProcessing(false);
        setStep("edit");
      } catch (error) {
        console.error("OCR Error:", error);
        setStatus("Gagal memproses OCR. Silakan coba lagi.");
        setIsProcessing(false);
      }
    };

    processOCR();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [croppedImage]);

  const handleBack = () => {
    setStep("crop");
  };

  const handleRetry = () => {
    setIsProcessing(false);
    setStep("crop");
  };

  return (
    <div className="max-w-3xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-black mb-2">Proses OCR</h2>
        <p className="text-sm text-gray-600">
          Mengekstrak teks dari gambar dokumen
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {croppedImage && (
          <div className="text-center">
            <Image
              src={croppedImage}
              alt="Dokumen yang akan di-OCR"
              width={500}
              height={500}
              className="max-w-full h-auto rounded-lg shadow-md mx-auto"
            />
          </div>
        )}

        {isProcessing ? (
          <div className="text-center py-8">
            <LoadingSpinner text={status} />
            <div className="w-full h-2 bg-purple-200 rounded mt-6 overflow-hidden">
              <div
                className="h-full bg-purple-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-lg font-semibold text-purple-600 mt-4">
              {progress}%
            </p>
          </div>
        ) : (
          <div className="flex gap-4 justify-center">
            <Button onClick={handleBack} variant="outline">
              Kembali
            </Button>
            <Button onClick={handleRetry} variant="primary">
              Ulangi OCR
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
