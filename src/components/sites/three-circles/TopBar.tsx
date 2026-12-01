"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function TopBar() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="w-full flex items-center justify-between py-5 px-1 text-sm text-[#21151A] gap-3 border-b border-[#21151A]/10">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#44A047] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#44A047]"></span>
        </span>
        <div className="font-mono text-xs md:text-sm font-semibold tracking-wider flex flex-wrap items-center gap-1.5 text-[#756369]">
          <span>{t.topBar.pills.history}</span>
          <span>•</span>
          <span>{t.topBar.pills.arts}</span>
          <span>•</span>
          <span className="text-[#D93863]">{t.topBar.pills.impact}</span>
        </div>
      </div>

      <div className="flex items-center justify-end flex-shrink-0">
        <LanguageSwitcher variant="pill" />
      </div>
    </div>
  );
}
