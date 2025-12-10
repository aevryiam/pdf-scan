"use client";

import React, { useRef, useState } from "react";
import Cropper, { ReactCropperElement } from "react-cropper";
import "react-cropper/node_modules/cropperjs/dist/cropper.css";
import { useScannerContext } from "@/components/Contexts/ScannerContext";
import { Button } from "@/components/Elements";

export const ImageCropper: React.FC = () => {
  const { originalImage, setCroppedImage, setStep } = useScannerContext();
  const cropperRef = useRef<ReactCropperElement>(null);
  const [rotation, setRotation] = useState(0);

  const handleCrop = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const croppedCanvas = cropper.getCroppedCanvas();
      const croppedImage = croppedCanvas.toDataURL();
      setCroppedImage(croppedImage);
      setStep("ocr");
    }
  };

  const handleRotate = () => {
    const newRotation = (rotation + 90) % 360;
    setRotation(newRotation);
    cropperRef.current?.cropper.rotateTo(newRotation);
  };

  const handleReset = () => {
    cropperRef.current?.cropper.reset();
    setRotation(0);
  };

  const handleBack = () => {
    setStep("upload");
  };

  if (!originalImage) return null;

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-black mb-2">
          Crop & Sesuaikan Dokumen
        </h2>
        <p className="text-sm text-black">
          Potong gambar dan sesuaikan perspektif dokumen
        </p>
      </div>

      <div className="bg-gray-100 rounded-lg p-4 mb-6 min-h-[300px]">
        <Cropper
          ref={cropperRef}
          src={originalImage}
          style={{ height: "100%", width: "100%", maxHeight: "500px" }}
          initialAspectRatio={1}
          guides={true}
          viewMode={1}
          minCropBoxHeight={50}
          minCropBoxWidth={50}
          background={false}
          responsive={true}
          autoCropArea={0.9}
          checkOrientation={false}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex gap-4 justify-center">
          <Button onClick={handleRotate} variant="outline">
            Putar 90°
          </Button>
          <Button onClick={handleReset} variant="secondary">
            Reset
          </Button>
        </div>
        <div className="flex gap-4 justify-between">
          <Button onClick={handleBack} variant="outline">
            Kembali
          </Button>
          <Button onClick={handleCrop} variant="primary">
            Lanjutkan ke OCR
          </Button>
        </div>
      </div>
    </div>
  );
};
