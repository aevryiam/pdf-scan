"use client";

import React, { useRef, useEffect } from "react";
import { useScannerContext } from "@/components/Contexts/ScannerContext";
import { Button } from "@/components/Elements";

export const TextEditor: React.FC = () => {
  const { ocrText, setOcrText, setStep } = useScannerContext();
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && ocrText) {
      editorRef.current.innerText = ocrText;
    }
  }, [ocrText]);

  const handleInput = () => {
    if (editorRef.current) {
      setOcrText(editorRef.current.innerText);
    }
  };

  const handleCopy = () => {
    if (editorRef.current) {
      const text = editorRef.current.innerText;
      navigator.clipboard.writeText(text);
      alert("Teks berhasil disalin!");
    }
  };

  const handleNext = () => {
    if (editorRef.current) {
      setOcrText(editorRef.current.innerText);
      setStep("export");
    }
  };

  const handleBack = () => {
    setStep("crop");
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-black mb-2">
          Edit Hasil OCR
        </h2>
        <p className="text-sm text-gray-600">
          Koreksi teks hasil OCR sebelum mengekspor ke PDF
        </p>
      </div>

      <div className="mb-6">
        <div
          ref={editorRef}
          contentEditable
          onInput={handleInput}
          className="min-h-[300px] p-6 border-2 border-purple-200 rounded-lg bg-white text-base leading-7 text-black outline-none focus:border-purple-600"
          suppressContentEditableWarning
        >
          {ocrText}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex gap-4 justify-between">
          <Button onClick={handleBack} variant="outline">
            Kembali
          </Button>
          <Button onClick={handleCopy} variant="secondary">
            Salin Teks
          </Button>
        </div>
        <Button onClick={handleNext} variant="primary">
          Export ke PDF
        </Button>
      </div>
    </div>
  );
};
