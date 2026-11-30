import React from "react";
import Image from "next/image";

export function StatsSection() {
  return (
    <section className="w-full py-12 md:py-20">
      <div className="relative w-full rounded-3xl overflow-hidden min-h-[440px] sm:min-h-[540px] p-6 sm:p-10 md:p-12 flex flex-col justify-between shadow-xl border border-black/10">
        {/* Background Visual */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/sites/three-circles/54-QX9eyUg5EConzS4KaBAYAcYWkz8.jpg"
            alt="Atmospheric sunset room visual"
            fill
            className="object-cover object-center"
          />
          {/* Subtle gradient overlay to enhance text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/35"></div>
        </div>

        {/* Headline */}
        <div className="relative z-10 max-w-md">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white leading-[1.1] drop-shadow-md">
            the results speak for themselves
          </h2>
        </div>

        {/* 3 Metric Cards */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-12 sm:pt-20">
          <div className="bg-[#FFF6F8]/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-md border border-white/50">
            <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#21151A]">
              100+
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-1.5 font-medium leading-snug">
              a brand built from the ground up
            </p>
          </div>

          <div className="bg-[#FFF6F8]/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-md border border-white/50">
            <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#21151A]">
              15+
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-1.5 font-medium leading-snug">
              industries served worldwide
            </p>
          </div>

          <div className="bg-[#FFF6F8]/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-md border border-white/50">
            <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#21151A]">
              95%
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#756369] mt-1.5 font-medium leading-snug">
              customer satisfaction score
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
