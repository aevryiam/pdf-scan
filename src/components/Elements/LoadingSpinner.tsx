"use client";

import React from "react";

export const LoadingSpinner: React.FC<{ text?: string }> = ({
  text = "Loading...",
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-200 border-t-purple-600"></div>
      {text && <p className="mt-4 text-purple-700 font-medium">{text}</p>}
    </div>
  );
};
