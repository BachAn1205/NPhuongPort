"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SHOW_PENDING_CONTENT } from "@/lib/site-config";

export function Sidebar() {
  const { language } = useLanguage();
  const t = translations[language];

  const [activeSection, setActiveSection] = useState<string>("hero");
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // ScrollSpy observer
  useEffect(() => {
    const sectionIds = [
      "hero",
      "about-section",
      "education-impact-section",
      "artistic-works-section",
      "honors-section",
      "contact-section",
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          if (sectionIds[i] === "hero") setActiveSection("hero");
          else if (sectionIds[i] === "about-section") setActiveSection("about");
          else if (sectionIds[i] === "education-impact-section") setActiveSection("impact");
          else if (sectionIds[i] === "artistic-works-section") setActiveSection("arts");
          else if (sectionIds[i] === "honors-section") setActiveSection("honors");
          else if (sectionIds[i] === "contact-section") setActiveSection("contact");
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentActive = hoveredSection || activeSection;

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Mobile Sticky Header Bar */}
      <header className="lg:hidden sticky top-3 z-50 mx-3 p-3.5 bg-[#EF6F8E] rounded-2xl flex items-center justify-between shadow-lg">
        <Link href="#hero" onClick={() => scrollTo("hero")} className="flex items-center gap-2">
          <BrandLogo width={90} height={24} />
          <span className="font-heading font-extrabold text-sm text-[#21151A] tracking-tight">
            {language === "vi" ? "Nam Phương" : "Nam Phuong"}
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher variant="pill" className="scale-90" />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="p-2 bg-white/20 rounded-xl text-white hover:bg-white/30 transition-colors"
          >
            {mobileMenuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="3" y1="7" x2="21" y2="7"></line>
                <line x1="3" y1="17" x2="21" y2="17"></line>
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer Modal */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm pt-20 p-4 overflow-y-auto">
          <div className="bg-[#EF6F8E] rounded-3xl p-5 flex flex-col gap-4 text-[#21151A] shadow-2xl">
            <div className="pb-2 border-b border-white/20 flex items-start justify-between">
              <div>
                <h3 className="font-heading font-extrabold text-xl text-white">{t.common.name}</h3>
              </div>
            </div>

            <div className="py-1">
              <LanguageSwitcher variant="sidebar" />
            </div>

            <nav className="flex flex-col gap-2">
              <button
                onClick={() => scrollTo("about-section")}
                className="w-full text-left bg-[#FEE79A] p-3.5 rounded-2xl font-bold flex items-center justify-between shadow-sm"
              >
                <span className="font-heading text-base text-[#21151A]">{t.nav.about}</span>
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-xs text-[#21151A]">01</span>
              </button>
              <button
                onClick={() => scrollTo("education-impact-section")}
                className="w-full text-left bg-[#FEE79A] p-3.5 rounded-2xl font-bold flex items-center justify-between shadow-sm"
              >
                <span className="font-heading text-base text-[#21151A]">{t.nav.impact}</span>
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-xs text-[#21151A]">02</span>
              </button>
              <button
                onClick={() => scrollTo("artistic-works-section")}
                className="w-full text-left bg-[#FEE79A] p-3.5 rounded-2xl font-bold flex items-center justify-between shadow-sm"
              >
                <span className="font-heading text-base text-[#21151A]">{t.nav.arts}</span>
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-xs text-[#21151A]">03</span>
              </button>
              <button
                onClick={() => scrollTo("honors-section")}
                className="w-full text-left bg-[#FEE79A] p-3.5 rounded-2xl font-bold flex items-center justify-between shadow-sm"
              >
                <span className="font-heading text-base text-[#21151A]">{t.nav.honors}</span>
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-xs text-[#21151A]">04</span>
              </button>
              <button
                onClick={() => scrollTo("contact-section")}
                className="w-full text-left bg-[#FEE79A] p-3.5 rounded-2xl font-bold flex items-center justify-between shadow-sm"
              >
                <span className="font-heading text-base text-[#21151A]">{t.nav.contact}</span>
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-xs text-[#21151A]">05</span>
              </button>
            </nav>

            <div className="pt-3 border-t border-white/20">
              <a
                href="/cv/nam-phuong-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-3 bg-[#21151A] text-white font-medium rounded-xl text-center text-sm hover:bg-[#150D10]"
              >
                {t.common.downloadCv}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:flex fixed top-5 left-5 w-[380px] h-[calc(100vh-40px)] bg-[#EF6F8E] rounded-3xl p-6 flex-col justify-between z-40 shadow-xl overflow-y-auto scrollbar-none">
        {/* Top: Header Info + Language Switcher + Accordion Nav */}
        <div className="flex flex-col gap-4">
          <div className="pt-2">
            <Link href="#hero" onClick={() => scrollTo("hero")} className="block">
              <BrandLogo width={110} height={28} />
              <h2 className="font-heading font-extrabold text-2xl text-white mt-3 leading-tight tracking-tight">
                {t.common.name}
              </h2>
              <p className="font-sans text-xs text-white/90 font-medium mt-1 leading-snug">
                {t.common.shortTitle}
              </p>
            </Link>
          </div>

          {/* Bilingual Switcher on Desktop Sidebar */}
          <div className="pt-1">
            <LanguageSwitcher variant="sidebar" />
          </div>

          <nav className="flex flex-col gap-2">
            {/* 01 About */}
            <div
              onMouseEnter={() => setHoveredSection("about")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() => scrollTo("about-section")}
              className="bg-[#FEE79A] rounded-xl px-3.5 py-2.5 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-sm text-[#21151A]">{t.nav.about}</span>
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center font-bold text-[11px] text-[#21151A]">
                  01
                </span>
              </div>
              {currentActive === "about" && (
                <div className="pt-2 mt-2 border-t border-[#21151A]/10 flex items-center justify-between text-[11px] animate-in fade-in duration-200">
                  <span className="font-semibold text-[#21151A]">{t.nav.aboutDesc}</span>
                  <span className="text-[#D93863] font-bold text-[10px]">2024-2027</span>
                </div>
              )}
            </div>

            {/* 02 Education & Impact */}
            <div
              onMouseEnter={() => setHoveredSection("impact")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() => scrollTo("education-impact-section")}
              className="bg-[#FEE79A] rounded-xl px-3.5 py-2.5 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-sm text-[#21151A]">{t.nav.impact}</span>
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center font-bold text-[11px] text-[#21151A]">
                  02
                </span>
              </div>
              {currentActive === "impact" && (
                <div className="pt-2 mt-2 border-t border-[#21151A]/10 flex flex-col gap-1 text-[11px] text-[#21151A] animate-in fade-in duration-200">
                  <span className="font-semibold">{t.nav.impactDesc}</span>
                </div>
              )}
            </div>

            {/* 03 Artistic & Cultural */}
            <div
              onMouseEnter={() => setHoveredSection("arts")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() => scrollTo("artistic-works-section")}
              className="bg-[#FEE79A] rounded-xl px-3.5 py-2.5 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-sm text-[#21151A]">{t.nav.arts}</span>
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center font-bold text-[11px] text-[#21151A]">
                  03
                </span>
              </div>
              {currentActive === "arts" && (
                <div className="pt-2 mt-2 border-t border-[#21151A]/10 flex flex-col gap-1 text-[11px] text-[#21151A] animate-in fade-in duration-200">
                  <span className="font-semibold">{t.nav.artsDesc}</span>
                </div>
              )}
            </div>

            {/* 04 Leadership & Honors */}
            <div
              onMouseEnter={() => setHoveredSection("honors")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() => scrollTo("honors-section")}
              className="bg-[#FEE79A] rounded-xl px-3.5 py-2.5 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-sm text-[#21151A]">{t.nav.honors}</span>
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center font-bold text-[11px] text-[#21151A]">
                  04
                </span>
              </div>
              {currentActive === "honors" && (
                <div className="pt-2 mt-2 border-t border-[#21151A]/10 flex flex-col gap-1 text-[11px] text-[#21151A] animate-in fade-in duration-200">
                  <span className="font-semibold">{t.nav.honorsDesc}</span>
                </div>
              )}
            </div>

            {/* 05 Contact */}
            <div
              onMouseEnter={() => setHoveredSection("contact")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() => scrollTo("contact-section")}
              className="bg-[#FEE79A] rounded-xl px-3.5 py-2.5 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-sm text-[#21151A]">{t.nav.contact}</span>
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center font-bold text-[11px] text-[#21151A]">
                  05
                </span>
              </div>
              {currentActive === "contact" && (
                <div className="pt-2 mt-2 border-t border-[#21151A]/10 flex items-center justify-between text-[11px] animate-in fade-in duration-200">
                  <span className="font-semibold text-[#21151A]">{t.common.hanoiVietnam}</span>
                  <span className="text-[#D93863] font-bold text-[10px]">{t.common.getInTouch}</span>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Bottom: CV download banner */}
        <div className="flex flex-col gap-3 pt-4 border-t border-white/20">
          <div>
            <p className="text-white text-sm font-semibold leading-snug">
              {t.nav.academicPortfolio}
            </p>
            <a
              href="/cv/nam-phuong-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 block w-full py-2.5 px-4 bg-[#21151A] text-white font-medium rounded-xl text-center text-xs hover:bg-[#150D10] transition-colors shadow-sm"
            >
              {t.common.downloadCv}
            </a>
            {SHOW_PENDING_CONTENT && (
              <p className="text-[10px] text-white/70 mt-1 text-center">
                {t.common.downloadCvNote}
              </p>
            )}
          </div>

          <div className="bg-white rounded-xl p-2.5 flex items-center justify-between text-xs shadow-sm">
            <span className="font-semibold text-[#21151A] text-[11px]">{t.common.copyrightYear}</span>
            <span className="text-[10px] text-[#756369] font-mono">Hanoi, VN</span>
          </div>
        </div>
      </aside>
    </>
  );
}
