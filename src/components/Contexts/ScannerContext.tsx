"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface ScannerContextType {
  step: "upload" | "crop" | "ocr" | "edit" | "export";
  setStep: (step: "upload" | "crop" | "ocr" | "edit" | "export") => void;
  originalImage: string | null;
  setOriginalImage: (image: string | null) => void;
  croppedImage: string | null;
  setCroppedImage: (image: string | null) => void;
  ocrText: string;
  setOcrText: (text: string) => void;
  isProcessing: boolean;
  setIsProcessing: (processing: boolean) => void;
  resetScanner: () => void;
}

const ScannerContext = createContext<ScannerContextType | undefined>(undefined);

export const ScannerProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [step, setStep] = useState<
    "upload" | "crop" | "ocr" | "edit" | "export"
  >("upload");
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [ocrText, setOcrText] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const resetScanner = () => {
    setStep("upload");
    setOriginalImage(null);
    setCroppedImage(null);
    setOcrText("");
    setIsProcessing(false);
  };

  return (
    <ScannerContext.Provider
      value={{
        step,
        setStep,
        originalImage,
        setOriginalImage,
        croppedImage,
        setCroppedImage,
        ocrText,
        setOcrText,
        isProcessing,
        setIsProcessing,
        resetScanner,
      }}
    >
      {children}
    </ScannerContext.Provider>
  );
};

export const useScannerContext = () => {
  const context = useContext(ScannerContext);
  if (!context) {
    throw new Error("useScannerContext must be used within a ScannerProvider");
  }
  return context;
};
