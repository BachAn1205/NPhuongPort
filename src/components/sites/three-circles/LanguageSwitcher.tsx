"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  className?: string;
  variant?: "pill" | "sidebar";
}

export function LanguageSwitcher({ className = "", variant = "pill" }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  if (variant === "sidebar") {
    return (
      <div className={`flex items-center gap-1.5 p-1 bg-black/10 rounded-2xl w-full ${className}`}>
        <button
          type="button"
          onClick={() => setLanguage("vi")}
          className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            language === "vi"
              ? "bg-[#21151A] text-white shadow-sm"
              : "text-white/80 hover:text-white hover:bg-white/10"
          }`}
          aria-label="Chuyển sang Tiếng Việt"
        >
          <span>🇻🇳</span>
          <span>Tiếng Việt</span>
        </button>
        <button
          type="button"
          onClick={() => setLanguage("en")}
          className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            language === "en"
              ? "bg-[#21151A] text-white shadow-sm"
              : "text-white/80 hover:text-white hover:bg-white/10"
          }`}
          aria-label="Switch to English"
        >
          <span>🇬🇧</span>
          <span>English</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center p-1 bg-white/90 backdrop-blur-sm rounded-full border border-[#21151A]/15 shadow-sm text-xs font-semibold ${className}`}
      role="group"
      aria-label="Language selection"
    >
      <button
        type="button"
        onClick={() => setLanguage("vi")}
        className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 transition-all ${
          language === "vi"
            ? "bg-[#EF6F8E] text-white shadow-sm"
            : "text-[#756369] hover:text-[#21151A] hover:bg-black/5"
        }`}
        aria-pressed={language === "vi"}
        aria-label="Tiếng Việt"
      >
        <span className="text-xs">🇻🇳</span>
        <span>VI</span>
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 transition-all ${
          language === "en"
            ? "bg-[#EF6F8E] text-white shadow-sm"
            : "text-[#756369] hover:text-[#21151A] hover:bg-black/5"
        }`}
        aria-pressed={language === "en"}
        aria-label="English"
      >
        <span className="text-xs">🇬🇧</span>
        <span>EN</span>
      </button>
    </div>
  );
}
