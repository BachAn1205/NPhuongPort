"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function Sidebar() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // ScrollSpy observer
  useEffect(() => {
    const sectionIds = [
      "hero",
      "project-section",
      "about-section",
      "service-section",
      "award-section",
      "testimonial-section",
      "blog-section",
      "contact-section",
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          if (sectionIds[i] === "hero") setActiveSection("hero");
          else if (sectionIds[i] === "project-section") setActiveSection("projects");
          else if (sectionIds[i] === "about-section") setActiveSection("about");
          else if (sectionIds[i] === "service-section") setActiveSection("services");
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
        <Link href="#hero" onClick={() => scrollTo("hero")}>
          <BrandLogo width={100} height={26} />
        </Link>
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
      </header>

      {/* Mobile Menu Drawer Modal */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm pt-20 p-4 overflow-y-auto">
          <div className="bg-[#EF6F8E] rounded-3xl p-5 flex flex-col gap-4 text-[#21151A] shadow-2xl">
            <nav className="flex flex-col gap-2.5">
              <button
                onClick={() => scrollTo("project-section")}
                className="w-full text-left bg-[#FEE79A] p-4 rounded-2xl font-bold flex items-center justify-between shadow-sm"
              >
                <span className="font-heading text-lg text-[#21151A]">projects</span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs text-[#21151A]">01</span>
              </button>
              <button
                onClick={() => scrollTo("about-section")}
                className="w-full text-left bg-[#FEE79A] p-4 rounded-2xl font-bold flex items-center justify-between shadow-sm"
              >
                <span className="font-heading text-lg text-[#21151A]">about</span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs text-[#21151A]">02</span>
              </button>
              <button
                onClick={() => scrollTo("service-section")}
                className="w-full text-left bg-[#FEE79A] p-4 rounded-2xl font-bold flex items-center justify-between shadow-sm"
              >
                <span className="font-heading text-lg text-[#21151A]">services</span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs text-[#21151A]">03</span>
              </button>
              <button
                onClick={() => scrollTo("contact-section")}
                className="w-full text-left bg-[#FEE79A] p-4 rounded-2xl font-bold flex items-center justify-between shadow-sm"
              >
                <span className="font-heading text-lg text-[#21151A]">contact</span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs text-[#21151A]">04</span>
              </button>
            </nav>

            <div className="pt-4 border-t border-white/20">
              <p className="text-white text-base font-medium leading-snug">
                reserve a time to speak with our experts
              </p>
              <button
                onClick={() => scrollTo("contact-section")}
                className="mt-3 w-full py-3 bg-[#21151A] text-white font-medium rounded-xl text-center hover:bg-[#150D10]"
              >
                book a 30-min call
              </button>
            </div>

            <div className="bg-white rounded-xl p-3 flex items-center justify-between text-xs">
              <span className="font-medium text-[#21151A]">©2025 three circles.</span>
              <div className="flex items-center gap-3">
                <Image src="/sites/three-circles/10-X80bZzkkLRKGykPwJYCoGBmkAc.svg" alt="Instagram" width={16} height={16} />
                <Image src="/sites/three-circles/11-M6jES7Nekmucvc7x06OLkOa2FQ.svg" alt="X" width={16} height={16} />
                <Image src="/sites/three-circles/12-s7rMb4y8AKkybRtdqpSO5Xx58.svg" alt="YouTube" width={16} height={16} />
                <Image src="/sites/three-circles/13-7n5N7HXPeeF40jSUMmjnacb8AS8.svg" alt="LinkedIn" width={16} height={16} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:flex fixed top-5 left-5 w-[380px] h-[calc(100vh-40px)] bg-[#EF6F8E] rounded-3xl p-6 flex-col justify-between z-40 shadow-xl overflow-y-auto scrollbar-none">
        {/* Top: Logo + Accordion Nav */}
        <div className="flex flex-col gap-6">
          <Link href="#hero" onClick={() => scrollTo("hero")} className="pt-2">
            <BrandLogo width={115} height={30} />
          </Link>

          <nav className="flex flex-col gap-3">
            {/* 01 Projects */}
            <div
              onMouseEnter={() => setHoveredSection("projects")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() => scrollTo("project-section")}
              className="bg-[#FEE79A] rounded-2xl p-4 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-lg text-[#21151A]">projects</span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-xs text-[#21151A]">
                  01
                </span>
              </div>
              {currentActive === "projects" && (
                <div className="pt-4 mt-3 border-t border-[#21151A]/10 flex items-center justify-between text-xs animate-in fade-in duration-200">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-[#21151A]">Showcase of innovation</span>
                    <span className="text-[#756369]">Est.15 - 2025</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-10 rounded border border-white/40 overflow-hidden shadow-sm">
                        <Image src="/sites/three-circles/1-yOGH0VMe0dxDvOWCTEYdA3mM.png" alt="preview" width={32} height={40} className="w-full h-full object-cover" />
                      </div>
                      <div className="w-8 h-10 rounded border border-white/40 overflow-hidden shadow-sm rotate-6">
                        <Image src="/sites/three-circles/2-wV00y50FP7VauWUCrxOvtC71n9w.png" alt="preview" width={32} height={40} className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <span className="text-[#21151A] font-medium pl-1">8+ design assets</span>
                  </div>
                </div>
              )}
            </div>

            {/* 02 About */}
            <div
              onMouseEnter={() => setHoveredSection("about")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() => scrollTo("about-section")}
              className="bg-[#FEE79A] rounded-2xl p-4 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-lg text-[#21151A]">about</span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-xs text-[#21151A]">
                  02
                </span>
              </div>
              {currentActive === "about" && (
                <div className="pt-4 mt-3 border-t border-[#21151A]/10 flex items-center justify-between text-xs animate-in fade-in duration-200">
                  <div className="px-2.5 py-1.5 bg-white border border-dashed border-[#D4BAC2] rounded-lg text-center font-bold text-[#D93863]">
                    <span className="block text-[10px] tracking-wider text-[#756369]">SINCE</span>
                    <span className="text-sm font-extrabold text-[#21151A]">2015</span>
                  </div>
                  <div className="flex flex-col gap-1 text-[#21151A] text-[11px] font-medium">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#21151A]"></span>
                      Creative approach
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#21151A]"></span>
                      Clear strategy
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#21151A]"></span>
                      Lasting impact
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* 03 Services */}
            <div
              onMouseEnter={() => setHoveredSection("services")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() => scrollTo("service-section")}
              className="bg-[#FEE79A] rounded-2xl p-4 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-lg text-[#21151A]">services</span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-xs text-[#21151A]">
                  03
                </span>
              </div>
              {currentActive === "services" && (
                <div className="pt-3 mt-3 border-t border-[#21151A]/10 flex flex-col gap-2.5 text-xs animate-in fade-in duration-200">
                  <div className="p-2 bg-white/80 border border-dashed border-[#D4BAC2] rounded-lg text-[#21151A] text-[11px] font-medium leading-tight">
                    We craft solutions that work—clean, clear, and result-oriented.
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#21151A]">
                    <span>Discover</span>
                    <span className="text-[#756369]">→</span>
                    <span>Design</span>
                    <span className="text-[#756369]">→</span>
                    <span>Deliver</span>
                  </div>
                </div>
              )}
            </div>

            {/* 04 Contact */}
            <div
              onMouseEnter={() => setHoveredSection("contact")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() => scrollTo("contact-section")}
              className="bg-[#FEE79A] rounded-2xl p-4 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-lg text-[#21151A]">contact</span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-xs text-[#21151A]">
                  04
                </span>
              </div>
              {currentActive === "contact" && (
                <div className="pt-3 mt-3 border-t border-[#21151A]/10 flex flex-col gap-2 text-xs animate-in fade-in duration-200">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-[#D93863] text-white rounded-full text-[10px] font-bold">
                      Brand
                    </span>
                    <span className="text-[#756369] font-bold">+</span>
                    <span className="px-2.5 py-1 bg-[#21151A] text-white rounded-full text-[10px] font-bold">
                      You
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[#21151A] block text-[13px]">Let’s talk</span>
                    <span className="text-[#756369] text-[11px]">Let’s team up to build something remarkable</span>
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Bottom: Booking banner + Socials */}
        <div className="flex flex-col gap-4 pt-4 border-t border-white/20">
          <div>
            <p className="text-white text-base font-semibold leading-snug">
              reserve a time to speak with our experts
            </p>
            <button
              onClick={() => scrollTo("contact-section")}
              className="mt-3 w-full py-3 px-5 bg-[#21151A] text-white font-medium rounded-xl text-center text-sm hover:bg-[#150D10] transition-colors shadow-sm"
            >
              book a 30-min call
            </button>
          </div>

          <div className="bg-white rounded-xl p-3 flex items-center justify-between text-xs shadow-sm">
            <span className="font-semibold text-[#21151A]">©2025 three circles.</span>
            <div className="flex items-center gap-2.5">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-75 transition-opacity">
                <Image src="/sites/three-circles/10-X80bZzkkLRKGykPwJYCoGBmkAc.svg" alt="Instagram" width={17} height={17} />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-75 transition-opacity">
                <Image src="/sites/three-circles/11-M6jES7Nekmucvc7x06OLkOa2FQ.svg" alt="X" width={17} height={17} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-75 transition-opacity">
                <Image src="/sites/three-circles/12-s7rMb4y8AKkybRtdqpSO5Xx58.svg" alt="YouTube" width={17} height={17} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-75 transition-opacity">
                <Image src="/sites/three-circles/13-7n5N7HXPeeF40jSUMmjnacb8AS8.svg" alt="LinkedIn" width={17} height={17} />
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
