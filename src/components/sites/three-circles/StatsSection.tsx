"use client";

import React from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

export function StatsSection() {
  const { language } = useLanguage();
  const t = translations[language];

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

        <div className="relative z-20 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="max-w-lg">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white leading-[1.2] drop-shadow-md">
              {t.stats.headline}
            </h2>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-10 sm:pt-16">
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

          <div className="bg-[#FFF6F8]/95 backdrop-blur-md rounded-2xl p-5 shadow-md border border-white/50 text-[#21151A]">
            <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#21151A]">
              {t.stats.stat4.value}
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-2 font-medium leading-snug">
              {t.stats.stat4.label}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
