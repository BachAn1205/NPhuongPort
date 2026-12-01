"use client";

import React from "react";
import Image from "next/image";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { SHOW_PENDING_CONTENT } from "@/lib/site-config";

export function AboutSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="about-section" className="w-full py-16 md:py-24">
      {/* Big Impact Statement */}
      <div className="w-full">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl md:text-[28px] lg:text-[30px] xl:text-[32px] text-[#21151A] leading-[1.2] tracking-tight lg:whitespace-nowrap">
          {t.about.headlinePart1}
          <span className="text-[#D93863]">{t.about.headlineHighlight}</span>
          {t.about.headlinePart2}
        </h2>
      </div>

      {/* Narrative Card */}
      <div className="relative mt-12 bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-[#21151A]/10 shadow-xl">
        {/* Metal paperclip graphic accessory at top right */}
        <div className="absolute -top-4 right-8 sm:right-14 w-7 h-16 z-20 pointer-events-none drop-shadow">
          <Image
            src="/sites/three-circles/27-17DMTvim49YUVPrBQP9hPqmcaY.png"
            alt="Paperclip graphic"
            fill
            className="object-contain"
          />
        </div>

        {/* Card Header: Title & Portrait Placeholder */}
        <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[#21151A]/10">
          <div>
            <span className="font-mono text-xs text-[#756369] uppercase tracking-wider">
              {t.about.cardBadge}
            </span>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#21151A] mt-1">
              {t.common.name}
            </h3>
            <p className="font-sans font-medium text-xs sm:text-sm text-[#D93863] mt-0.5">
              {t.about.schoolSubtitle}
            </p>
          </div>

          <div className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0">
            <ImagePlaceholder
              slotKey="about_portrait"
              label={t.about.portraitLabel}
              sublabel={`[${t.common.waitingPhoto}]`}
              aspect="aspect-square"
              className="w-full h-full text-[11px]"
            />
          </div>
        </div>

        {/* Narrative Body Copy (Pending User Input) */}
        {SHOW_PENDING_CONTENT && (
          <div className="mt-8 space-y-4 font-sans text-sm sm:text-base text-[#756369] leading-relaxed">
            <div className="p-5 sm:p-6 bg-[#FFF6F8] rounded-2xl border-2 border-dashed border-[#EF6F8E]/40 text-[#21151A]">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#EF6F8E] animate-pulse"></span>
                <span className="font-mono text-xs font-bold text-[#D93863] uppercase tracking-wider">
                  {t.about.bodyPendingTitle}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#756369] leading-relaxed mb-3">
                {t.about.bodyPendingLead}
              </p>
              <ul className="text-xs sm:text-sm text-[#756369] list-disc list-inside space-y-1.5 ml-1">
                <li>
                  <strong className="text-[#21151A]">{t.about.coreQuestions.q1Title}</strong> {t.about.coreQuestions.q1Desc}
                </li>
                <li>
                  <strong className="text-[#21151A]">{t.about.coreQuestions.q2Title}</strong> {t.about.coreQuestions.q2Desc}
                </li>
                <li>
                  <strong className="text-[#21151A]">{t.about.coreQuestions.q3Title}</strong> {t.about.coreQuestions.q3Desc}
                </li>
                <li>
                  <strong className="text-[#21151A]">{t.about.coreQuestions.q4Title}</strong> {t.about.coreQuestions.q4Desc}
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Highlight Pull Quote Box */}
        {SHOW_PENDING_CONTENT && (
          <div className="mt-8 p-5 sm:p-6 bg-[#FEE79A]/30 rounded-2xl border border-dashed border-[#FEE79A] text-center sm:text-left">
            <span className="font-mono text-xs uppercase tracking-wider text-[#D93863] font-semibold block mb-1">
              {t.about.pullQuoteBadge}
            </span>
            <p className="font-sans font-semibold text-sm sm:text-base text-[#21151A] leading-relaxed italic">
              &ldquo;{t.about.pullQuoteText}&rdquo;
            </p>
          </div>
        )}

        {/* Academic Interests Tags */}
        <div className="mt-8 pt-6 border-t border-[#21151A]/10">
          <span className="font-mono text-xs uppercase tracking-wider text-[#756369] font-medium block mb-3">
            {t.about.interestsBadge}
          </span>
          <div className="flex flex-wrap gap-2">
            {t.about.academicInterests.map((interest, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 bg-[#FFF0F3] text-[#21151A] text-xs font-semibold rounded-xl border border-[#EF6F8E]/20 hover:border-[#EF6F8E]/50 transition-colors"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Research & Independent Study */}
        <div className="mt-8 pt-6 border-t border-[#21151A]/10">
          <span className="font-mono text-xs uppercase tracking-wider text-[#756369] font-medium block mb-2">
            {t.about.researchBadge}
          </span>
          <div className="p-4 bg-[#FFF6F8] rounded-2xl border border-[#21151A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-heading font-bold text-sm sm:text-base text-[#21151A]">
                {t.about.researchTitle}
              </h4>
              <p className="text-xs text-[#756369] mt-0.5">
                {t.about.researchDesc}
              </p>
            </div>
            {SHOW_PENDING_CONTENT && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EF6F8E]/10 text-[#D93863] text-xs font-semibold rounded-full border border-[#EF6F8E]/30 whitespace-nowrap self-start sm:self-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF6F8E]"></span>
                {t.about.researchStatus}
              </span>
            )}
          </div>
        </div>

        {/* Sign-off */}
        <div className="mt-8 pt-4">
          <p className="text-xs text-[#756369]">{t.common.sincerely}</p>
          <h4 className="font-heading font-bold text-lg sm:text-xl text-[#21151A] mt-0.5">
            {t.common.name}
          </h4>
        </div>
      </div>
    </section>
  );
}
