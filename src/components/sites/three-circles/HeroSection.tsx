"use client";

import React from "react";
import Image from "next/image";

export function HeroSection() {
  const scrollToContact = () => {
    const el = document.getElementById("contact-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="w-full pt-4 pb-16 md:pb-24">
      <div className="flex flex-col gap-4 md:gap-8">
        {/* Row 1: "bold moves" */}
        <div className="flex flex-wrap items-baseline gap-x-4 md:gap-x-8">
          {/* bold */}
          <div className="inline-flex items-center gap-1 font-heading font-extrabold text-[52px] sm:text-[76px] md:text-[96px] lg:text-[112px] leading-[0.88] tracking-[-0.04em] text-[#21151A]">
            <span>b</span>
            <span className="inline-block relative w-[46px] h-[46px] sm:w-[68px] sm:h-[68px] md:w-[86px] md:h-[86px] lg:w-[92px] lg:h-[92px] rounded-full overflow-hidden align-middle mx-1 shadow-sm">
              <Image
                src="/sites/three-circles/16-Y1rpbPtKnTjQTLhSQ5SACNd6MM.jpg"
                alt="Head illustration profile"
                fill
                priority
                className="object-cover"
              />
            </span>
            <span>ld</span>
          </div>

          {/* moves */}
          <div className="inline-flex items-center gap-1 font-heading font-extrabold text-[52px] sm:text-[76px] md:text-[96px] lg:text-[112px] leading-[0.88] tracking-[-0.04em] text-[#21151A]">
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

        {/* Row 2: Subtitle + "inspire" */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6">
          <div className="md:col-span-5 md:pr-4">
            <p className="font-sans text-sm sm:text-base text-[#21151A] font-normal leading-relaxed">
              we combine insight, strategy, and design to help you move forward confidently, achieving results that last and make an impact.
            </p>
          </div>
          <div className="md:col-span-7">
            <h1 className="font-heading font-extrabold text-[58px] sm:text-[84px] md:text-[104px] lg:text-[124px] leading-[0.85] tracking-[-0.04em] text-[#21151A]">
              inspire
            </h1>
          </div>
        </div>

        {/* Row 3: "growth" + Button */}
        <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
          <div className="inline-flex items-center gap-1 font-heading font-extrabold text-[52px] sm:text-[76px] md:text-[96px] lg:text-[112px] leading-[0.88] tracking-[-0.04em] text-[#21151A]">
            <span>gr</span>
            <div className="inline-flex flex-col items-center justify-center w-[54px] h-[54px] sm:w-[74px] sm:h-[74px] md:w-[88px] md:h-[88px] rounded-full border border-dashed border-[#D4BAC2] bg-[#FFF6F8] mx-1 align-middle select-none">
              <span className="text-xs sm:text-sm text-[#21151A] font-semibold leading-tight">since</span>
              <span className="text-xs sm:text-sm md:text-base text-[#D93863] font-bold leading-tight">2015</span>
            </div>
            <span>wth</span>
          </div>

          <button
            onClick={scrollToContact}
            className="px-8 py-4 sm:px-10 sm:py-5 bg-[#FEE79A] text-[#21151A] rounded-2xl font-sans font-medium text-sm sm:text-base shadow-sm hover:bg-[#FEDC70] hover:shadow-md transition-all duration-200 active:scale-95"
          >
            get started now
          </button>
        </div>
      </div>
    </section>
  );
}
