"use client";

import React from "react";
import { staticSiteImages } from "@/lib/static-site-images";

interface ImagePlaceholderProps {
  slotKey?: string;
  label?: string;
  sublabel?: string;
  className?: string;
  aspect?: string;
  height?: string;
  compact?: boolean;
}

export function ImagePlaceholder({
  slotKey,
  label = "Khung ảnh dự án",
  sublabel = "Chờ bổ sung ảnh",
  className = "",
  aspect = "aspect-video",
  height,
  compact = false,
}: ImagePlaceholderProps) {
  const savedImage = slotKey ? staticSiteImages[slotKey] : undefined;

  return (
    <div
      className={`relative w-full ${
        height ? height : aspect
      } rounded-2xl overflow-hidden transition-all ${
        savedImage
          ? "border border-[#21151A]/10 bg-[#FFF0F3] shadow-sm"
          : "bg-[#FFF0F3] border-2 border-dashed border-[#EF6F8E]/40 flex flex-col items-center justify-center p-4 text-center"
      } ${className}`}
    >
      {savedImage ? (
        <img
          src={savedImage.url}
          alt={savedImage.caption || label}
          className="w-full h-full object-cover"
        />
      ) : (
        <>
          <div
            className={`${
              compact ? "w-6 h-6 mb-0" : "w-10 h-10 sm:w-12 sm:h-12 mb-2.5"
            } rounded-full bg-white shadow-sm flex items-center justify-center text-[#EF6F8E]`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={compact ? "14" : "20"}
              height={compact ? "14" : "20"}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          </div>

          {!compact && (
            <>
              <span className="font-heading font-bold text-xs sm:text-sm text-[#21151A] max-w-[240px] leading-snug">
                {label}
              </span>
              <span className="font-sans text-[11px] text-[#D93863] font-medium mt-1 bg-white/70 px-2.5 py-0.5 rounded-full border border-[#EF6F8E]/20">
                {sublabel}
              </span>
            </>
          )}
        </>
      )}
    </div>
  );
}
