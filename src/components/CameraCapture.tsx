"use client";

import React from "react";
import { useScannerContext } from "@/components/Contexts/ScannerContext";
import { FileUpload } from "@/components/Elements";

export const CameraCapture: React.FC = () => {
  const { setOriginalImage, setStep } = useScannerContext();

  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target?.result as string;
      setOriginalImage(imageData);
      setStep("crop");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="text-center py-8">
      <div className="max-w-lg mx-auto px-4">
        <div className="mb-8 flex justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-24 h-24 text-purple-600"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
            />
          </svg>
        </div>
        <h2 className="text-black">Scan Dokumen</h2>
        <p className="text-black">
          Ambil foto dokumen atau upload file gambar untuk memulai proses
          scanning
        </p>
        <div>
          <FileUpload onFileSelect={handleFileSelect} capture={true} />
          <div className="text-black">atau</div>
          <FileUpload onFileSelect={handleFileSelect} capture={false} />
        </div>
      </div>
    </div>
  );
};
