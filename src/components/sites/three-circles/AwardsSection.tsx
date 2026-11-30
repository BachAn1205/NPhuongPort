import React from "react";
import Image from "next/image";

interface AwardItem {
  title: string;
  category: string;
  year: string;
}

const awards: AwardItem[] = [
  {
    title: "brand impact awards",
    category: "best brand identity for tech",
    year: "2025",
  },
  {
    title: "css design awards",
    category: "best ui/ux for emerging brands",
    year: "2023",
  },
  {
    title: "designweek global",
    category: "best rebrand strategy",
    year: "2024",
  },
  {
    title: "behance featured project",
    category: "the top pick in branding",
    year: "2021",
  },
  {
    title: "international design awards",
    category: "brand identity for consumer goods",
    year: "2021",
  },
  {
    title: "red dot design awards",
    category: "best use of typography in branding",
    year: "2020",
  },
];

const partnerLogos = [
  "/sites/three-circles/40-6ABFqSDb9BQ3nY07QVWH35sIJc.svg",
  "/sites/three-circles/41-MT71hJ6FLM3Za3P0CzRFhVTBZFQ.svg",
  "/sites/three-circles/42-O85GKgykZr6M3krekfrjM09M4.svg",
  "/sites/three-circles/43-BiWm4M55DvYPkwOoAkrEKkHeM.svg",
  "/sites/three-circles/44-sZbcIteYxanZYB3kdThyN2VDs.svg",
  "/sites/three-circles/45-xPeB97lqo8XU3YHcRN0Z4B1rCpc.svg",
  "/sites/three-circles/46-aGfg7V38YmIXHMzZZ9708TfmR0.svg",
];

export function AwardsSection() {
  return (
    <section id="award-section" className="w-full py-16 md:py-24">
      {/* Metric & Awards Table */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Left Column: 5+ Awards */}
        <div className="md:col-span-4 flex flex-col justify-between">
          <span className="font-mono text-xs text-[#675E50] uppercase tracking-wider">
            no. of awards
          </span>
          <div className="font-heading font-extrabold text-6xl sm:text-7xl text-[#1C1B18] my-2">
            5+
          </div>
          <span className="font-mono text-xs text-[#675E50]">
            2015 — 2025
          </span>
        </div>

        {/* Right Column: Awards Table */}
        <div className="md:col-span-8 flex flex-col divide-y divide-[#1C1B18]/10 border-t border-[#1C1B18]/10">
          {awards.map((award, idx) => (
            <div
              key={idx}
              className="py-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-black/[0.02] px-2 rounded-lg transition-colors"
            >
              <h4 className="font-heading font-bold text-base sm:text-lg text-[#1C1B18]">
                {award.title}
              </h4>
              <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-12">
                <span className="font-sans text-xs sm:text-sm text-[#675E50]">
                  {award.category}
                </span>
                <span className="font-mono text-xs sm:text-sm text-[#675E50]">
                  {award.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Brand Logos Marquee */}
      <div className="mt-16 pt-10 border-t border-[#1C1B18]/10 overflow-hidden relative">
        <div className="flex items-center gap-12 sm:gap-16 w-max animate-marquee">
          {partnerLogos.concat(partnerLogos).map((logo, lIdx) => (
            <div key={lIdx} className="relative h-7 w-28 sm:w-32 flex-shrink-0 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all">
              <Image
                src={logo}
                alt="Partner logo"
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
