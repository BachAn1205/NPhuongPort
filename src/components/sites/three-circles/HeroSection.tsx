"use client";

import React, { useRef, useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { useSiteImages, compressImageFile } from "@/context/SiteImagesContext";
import { SHOW_PENDING_CONTENT } from "@/lib/site-config";

export function HeroSection() {
  const { language } = useLanguage();
  const t = translations[language];
  const { images, saveImage } = useSiteImages();
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const heroAvatar = images["hero_avatar"];

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const dataUrl = await compressImageFile(file);
      await saveImage("hero_avatar", dataUrl, "Hero Avatar");
    } finally {
      setUploadingAvatar(false);
      if (avatarInputRef.current) avatarInputRef.current.value = "";
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    const el = document.getElementById("about-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="w-full pt-4 pb-14 md:pb-20">
      <div className="flex flex-col gap-5 md:gap-8">
        {/* Row 1: "bold moves" */}
        <div className="flex flex-wrap items-baseline gap-x-4 md:gap-x-8">
          {/* bold with image upload placeholder frame */}
          <div className="inline-flex items-center gap-1 font-heading font-extrabold text-[50px] sm:text-[72px] md:text-[92px] lg:text-[108px] leading-[0.88] tracking-[-0.04em] text-[#21151A]">
            <span>b</span>
            <span
              onClick={() => !uploadingAvatar && avatarInputRef.current?.click()}
              className={`inline-flex items-center justify-center relative w-[46px] h-[46px] sm:w-[68px] sm:h-[68px] md:w-[84px] md:h-[84px] lg:w-[90px] lg:h-[90px] rounded-full overflow-hidden align-middle mx-1 shadow-sm cursor-pointer group ${
                heroAvatar
                  ? "border-2 border-[#EF6F8E]"
                  : "border-2 border-dashed border-[#EF6F8E] bg-[#FFF0F3] hover:bg-[#FFE5EC] transition-colors"
              }`}
              title={t.hero.avatarTitle}
            >
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
              {heroAvatar ? (
                <>
                  <img
                    src={heroAvatar.url}
                    alt={t.common.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    {uploadingAvatar ? (
                      <Loader2 className="w-5 h-5 text-white animate-spin" />
                    ) : (
                      <Upload className="w-5 h-5 text-white" />
                    )}
                  </span>
                </>
              ) : uploadingAvatar ? (
                <Loader2 className="w-5 h-5 text-[#D93863] animate-spin" />
              ) : (
                <span className="text-[9px] sm:text-[11px] font-bold text-[#D93863] text-center px-1 leading-tight group-hover:scale-105 transition-transform">
                  {t.hero.avatarPlaceholder}
                </span>
              )}
            </span>
            <span>ld</span>
          </div>

          {/* moves */}
          <div className="inline-flex items-center gap-1 font-heading font-extrabold text-[50px] sm:text-[72px] md:text-[92px] lg:text-[108px] leading-[0.88] tracking-[-0.04em] text-[#21151A]">
            <span>m</span>
            {/* The exact triple lunar crescent mask */}
            <span className="relative inline-block w-[95px] sm:w-[125px] md:w-[145px] h-[55px] sm:h-[75px] md:h-[90px] align-middle mx-1 select-none">
              {/* Disc 1 */}
              <span className="absolute left-0 top-0 w-[55px] sm:w-[75px] md:w-[90px] h-[55px] sm:h-[75px] md:h-[90px] rounded-full flex items-center justify-center">
                <span className="w-[48px] sm:w-[65px] md:w-[78px] h-[48px] sm:h-[65px] md:h-[78px] rounded-full bg-[#21151A]"></span>
              </span>
              {/* Disc 2 (masks disc 1 with soft rosy cream) */}
              <span className="absolute left-[18px] sm:left-[24px] md:left-[28px] top-0 w-[55px] sm:w-[75px] md:w-[90px] h-[55px] sm:h-[75px] md:h-[90px] rounded-full bg-[#FFF6F8] flex items-center justify-center">
                <span className="w-[48px] sm:w-[65px] md:w-[78px] h-[48px] sm:h-[65px] md:h-[78px] rounded-full bg-[#21151A]"></span>
              </span>
              {/* Disc 3 (masks disc 2 with soft rosy cream) */}
              <span className="absolute left-[38px] sm:left-[50px] md:left-[60px] top-0 w-[55px] sm:w-[75px] md:w-[90px] h-[55px] sm:h-[75px] md:h-[90px] rounded-full bg-[#FFF6F8] flex items-center justify-center">
                <span className="w-[48px] sm:w-[65px] md:w-[78px] h-[48px] sm:h-[65px] md:h-[78px] rounded-full bg-[#21151A]"></span>
              </span>
            </span>
            <span>ves</span>
          </div>
        </div>

        {/* Row 2: Subtitle & Information */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6">
          <div className="md:col-span-6 md:pr-4 space-y-2">
            <p className="font-heading font-bold text-base sm:text-lg text-[#21151A]">
              {t.common.name}
            </p>
            {/* Pending comment card */}
            {SHOW_PENDING_CONTENT && (
              <div className="p-3 bg-[#FFF0F3] rounded-xl border border-dashed border-[#EF6F8E]/30 text-xs text-[#D93863] font-medium leading-relaxed">
                <span className="font-bold">{t.common.waitingInfo}:</span> {t.hero.leadPrompt}
              </div>
            )}
          </div>
          <div className="md:col-span-6">
            <h1 className="font-heading font-extrabold text-[58px] sm:text-[84px] md:text-[104px] lg:text-[120px] leading-[0.85] tracking-[-0.04em] text-[#21151A]">
              inspire
            </h1>
          </div>
        </div>

        {/* Row 3: "growth" + Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
          <div className="inline-flex items-center gap-1 font-heading font-extrabold text-[50px] sm:text-[72px] md:text-[92px] lg:text-[108px] leading-[0.88] tracking-[-0.04em] text-[#21151A]">
            <span>gr</span>
            <span
              className="inline-flex items-center justify-center w-[48px] h-[48px] sm:w-[68px] sm:h-[68px] md:w-[82px] md:h-[82px] lg:w-[90px] lg:h-[90px] mx-1 align-middle select-none transition-transform duration-500 hover:rotate-45"
              title={`${t.hero.classLabel} ${t.hero.classYear}`}
              aria-label="o"
            >
              <svg
                viewBox="79 0 30 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-sm"
              >
                <path
                  fill="#C5E7FF"
                  d="M108.338 10.267a5.865 5.865 0 0 0-7.39-3.766 6 6 0 0 0-.976.423c.063-.344.1-.697.1-1.059a5.865 5.865 0 1 0-11.73 0c0 .362.038.715.1 1.059a6 6 0 0 0-.976-.423 5.865 5.865 0 1 0-3.625 11.157c.345.111.692.185 1.038.231-.253.242-.49.505-.703.798a5.865 5.865 0 0 0 9.49 6.895c.213-.293.39-.6.541-.916.151.316.328.623.54.916a5.865 5.865 0 1 0 9.491-6.895 6 6 0 0 0-.704-.798c.347-.046.694-.12 1.038-.231a5.865 5.865 0 0 0 3.766-7.391m-14.13 9.104a4.807 4.807 0 1 1 0-9.613 4.807 4.807 0 0 1 0 9.613"
                />
              </svg>
            </span>
            <span>wth</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={scrollToAbout}
              className="px-6 py-3.5 sm:px-8 sm:py-4 bg-[#FEE79A] text-[#21151A] rounded-2xl font-sans font-medium text-xs sm:text-sm shadow-sm hover:bg-[#FEDC70] hover:shadow-md transition-all active:scale-95"
            >
              {t.common.explorePortfolio}
            </button>
            <button
              onClick={scrollToContact}
              className="px-6 py-3.5 sm:px-8 sm:py-4 bg-[#21151A] text-white rounded-2xl font-sans font-medium text-xs sm:text-sm shadow-sm hover:bg-[#150D10] hover:shadow-md transition-all active:scale-95"
            >
              {t.common.getInTouch}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
