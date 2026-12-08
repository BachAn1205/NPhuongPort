"use client";

import React, { useRef, useState } from "react";
import { Upload, Trash2, Loader2 } from "lucide-react";
import { useSiteImages, compressImageFile } from "@/context/SiteImagesContext";
import { useLanguage } from "@/context/LanguageContext";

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
  sublabel = "Bấm để tải ảnh lên",
  className = "",
  aspect = "aspect-video",
  height,
  compact = false,
}: ImagePlaceholderProps) {
  const { images, saveImage, removeImage } = useSiteImages();
  const { language } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const savedImage = slotKey ? images[slotKey] : undefined;

  const handleClickUpload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!slotKey || uploading) return;
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !slotKey) return;

    setUploading(true);
    try {
      const compressedDataUrl = await compressImageFile(file);
      const result = await saveImage(slotKey, compressedDataUrl, label);
      if (!result.success) {
        alert(
          result.error ||
            (language === "vi"
              ? "Không thể lưu ảnh, vui lòng thử lại."
              : "Could not save the image. Please try again.")
        );
      }
    } catch (err) {
      console.error(err);
      alert(
        language === "vi"
          ? "File ảnh không hợp lệ hoặc quá lớn."
          : "Invalid image file."
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemove = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!slotKey || uploading) return;
    setUploading(true);
    try {
      await removeImage(slotKey);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      onClick={handleClickUpload}
      title={
        slotKey
          ? language === "vi"
            ? "Bấm để tải ảnh lên"
            : "Click to upload image"
          : undefined
      }
      className={`relative w-full ${
        height ? height : aspect
      } rounded-2xl overflow-hidden transition-all group cursor-pointer ${
        savedImage
          ? "border border-[#21151A]/10 bg-[#FFF0F3] shadow-sm"
          : "bg-[#FFF0F3] border-2 border-dashed border-[#EF6F8E]/40 hover:border-[#EF6F8E] flex flex-col items-center justify-center p-4 text-center"
      } ${className}`}
    >
      {slotKey && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      )}

      {savedImage ? (
        <>
          <img
            src={savedImage.url}
            alt={label}
            className="w-full h-full object-cover"
          />

          {/* Hover overlay for replacing / deleting */}
          <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
            {uploading ? (
              <div className="px-3 py-1.5 rounded-full bg-white text-[#21151A] text-xs font-semibold flex items-center gap-1.5 shadow">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D93863]" />
                {!compact && (
                  <span>{language === "vi" ? "Đang lưu..." : "Saving..."}</span>
                )}
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleClickUpload}
                  className="px-2.5 py-1.5 rounded-xl bg-white text-[#21151A] hover:bg-[#FEE79A] text-xs font-bold flex items-center gap-1 shadow transition-colors"
                  title={language === "vi" ? "Đổi ảnh" : "Change image"}
                >
                  <Upload className="w-3.5 h-3.5 text-[#D93863]" />
                  {!compact && (
                    <span>{language === "vi" ? "Đổi ảnh" : "Change"}</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleRemove}
                  className="p-1.5 rounded-xl bg-white/90 text-red-600 hover:bg-red-50 shadow transition-colors"
                  title={language === "vi" ? "Xóa ảnh" : "Remove image"}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <div
            className={`${
              compact ? "w-6 h-6 mb-0" : "w-10 h-10 sm:w-12 sm:h-12 mb-2.5"
            } rounded-full bg-white shadow-sm flex items-center justify-center text-[#EF6F8E] group-hover:scale-110 transition-transform`}
          >
            {uploading ? (
              <Loader2 className={`${compact ? "w-3.5 h-3.5" : "w-5 h-5"} animate-spin`} />
            ) : (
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
            )}
          </div>

          {!compact && (
            <>
              <span className="font-heading font-bold text-xs sm:text-sm text-[#21151A] max-w-[240px] leading-snug">
                {label}
              </span>
              <span className="font-sans text-[11px] text-[#D93863] font-medium mt-1 bg-white/70 px-2.5 py-0.5 rounded-full border border-[#EF6F8E]/20">
                {uploading
                  ? language === "vi"
                    ? "Đang tải ảnh lên..."
                    : "Uploading..."
                  : slotKey
                  ? language === "vi"
                    ? "Bấm để tải ảnh lên"
                    : "Click to upload"
                  : sublabel}
              </span>
            </>
          )}
        </>
      )}
    </div>
  );
}
