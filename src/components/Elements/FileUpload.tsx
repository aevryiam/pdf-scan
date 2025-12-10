"use client";

import React, { useRef } from "react";
import { Button } from "./Button";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  capture?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  accept = "image/*",
  capture = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        {...(capture ? { capture: "environment" as const } : {})}
        onChange={handleFileChange}
        className="hidden"
      />
      <Button onClick={handleClick} variant="primary" fullWidth>
        {capture ? "Ambil Foto" : "Pilih File"}
      </Button>
    </>
  );
};
