"use client";

import React, { useRef, useState } from "react";
import { Upload, Trash2, Loader2 } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { useSiteImages, compressImageFile } from "@/context/SiteImagesContext";

export function StatsSection() {
  const { language } = useLanguage();
  const t = translations[language];
  const { images, saveImage, removeImage } = useSiteImages();
  const bgInputRef = useRef<HTMLInputElement>(null);
  const [uploadingBg, setUploadingBg] = useState(false);

  const statsBg = images["stats_bg"];

  const handleBgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingBg(true);
    try {
      const dataUrl = await compressImageFile(file);
      const result = await saveImage("stats_bg", dataUrl, t.stats.bgLabel);
      if (!result.success) {
        alert(
          result.error ||
            (language === "vi"
              ? "Không thể lưu ảnh, vui lòng thử lại."
              : "Could not save the image. Please try again.")
        );
      }
    } catch {
      alert(
        language === "vi"
          ? "File ảnh không hợp lệ hoặc quá lớn."
          : "Invalid image file."
      );
    } finally {
      setUploadingBg(false);
      if (bgInputRef.current) bgInputRef.current.value = "";
    }
  };

  const handleRemoveBg = async () => {
    if (uploadingBg) return;
    setUploadingBg(true);
    try {
      await removeImage("stats_bg");
    } finally {
      setUploadingBg(false);
    }
  };

  return (
    <section className="w-full py-12 md:py-16">
      <div className="relative w-full rounded-3xl overflow-hidden min-h-[400px] p-6 sm:p-10 md:p-12 flex flex-col justify-between shadow-xl border border-black/10 bg-[#21151A] text-white">
        {/* Background Visual Placeholder */}
        <div className="absolute inset-0 z-0 opacity-40">
          <ImagePlaceholder
            slotKey="stats_bg"
            label={t.stats.bgLabel}
            sublabel={`[${t.common.waitingPhoto}]`}
            aspect="aspect-auto"
            className="w-full h-full bg-[#341F27] border-white/20 text-white/70"
          />
        </div>

        {/* Gradient overlay to ensure high readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#21151A] via-[#21151A]/60 to-transparent z-[1] pointer-events-none"></div>

        {/* Accessible Background Photo Upload Controls (above gradient overlay) */}
        <input
          ref={bgInputRef}
          type="file"
          accept="image/*"
          onChange={handleBgUpload}
          className="hidden"
        />
        <div className="relative z-20 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="max-w-lg">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white leading-[1.2] drop-shadow-md">
              {t.stats.headline}
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start flex-shrink-0">
            <button
              type="button"
              onClick={() => !uploadingBg && bgInputRef.current?.click()}
              disabled={uploadingBg}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/25 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              {uploadingBg ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FEE79A]" />
              ) : (
                <Upload className="w-3.5 h-3.5 text-[#FEE79A]" />
              )}
              <span>
                {uploadingBg
                  ? language === "vi"
                    ? "Đang tải..."
                    : "Uploading..."
                  : statsBg
                  ? language === "vi"
                    ? "Đổi ảnh nền"
                    : "Change BG"
                  : language === "vi"
                  ? "Tải ảnh nền"
                  : "Upload BG"}
              </span>
            </button>
            {statsBg && (
              <button
                type="button"
                onClick={handleRemoveBg}
                disabled={uploadingBg}
                className="p-1.5 rounded-xl bg-white/15 hover:bg-red-500/80 backdrop-blur-md text-white border border-white/25 transition-colors cursor-pointer"
                title={language === "vi" ? "Xóa ảnh nền" : "Remove background"}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 sm:pt-16">
          <div className="bg-[#FFF6F8]/95 backdrop-blur-md rounded-2xl p-5 shadow-md border border-white/50 text-[#21151A]">
            <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#D93863]">
              {t.stats.stat1.value}
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-2 font-medium leading-snug">
              {t.stats.stat1.label}
            </p>
          </div>

          <div className="bg-[#FFF6F8]/95 backdrop-blur-md rounded-2xl p-5 shadow-md border border-white/50 text-[#21151A]">
            <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A]">
              {t.stats.stat2.value}
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-2 font-medium leading-snug">
              {t.stats.stat2.label}
            </p>
          </div>

          <div className="bg-[#FFF6F8]/95 backdrop-blur-md rounded-2xl p-5 shadow-md border border-white/50 text-[#21151A]">
            <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A]">
              {t.stats.stat3.value}
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-2 font-medium leading-snug">
              {t.stats.stat3.label}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
