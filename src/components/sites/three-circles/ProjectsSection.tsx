"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
}

const projects: ProjectItem[] = [
  {
    id: "1",
    title: "art by fóra",
    category: "portfolio website, artist",
    year: "2024",
    image: "/sites/three-circles/18-yBkMfuBWYvLOn2duo0PdDtLoU.jpg",
  },
  {
    id: "2",
    title: "alex rey creative",
    category: "designer portfolio, freelancer",
    year: "2023",
    image: "/sites/three-circles/19-ktPHjCuIErnOoG1BPysqhtv8RC0.jpg",
  },
  {
    id: "3",
    title: "studio haven",
    category: "creative studio, fashion designer",
    year: "2022",
    image: "/sites/three-circles/20-h0mV9Qi9c17r629V7vKSwTw9HB4.jpg",
  },
  {
    id: "4",
    title: "mindset method",
    category: "life coach, wellness trainer",
    year: "2022",
    image: "/sites/three-circles/21-YMBp9FSoc4CCy0g5MVt5aVBcvH0.jpg",
  },
  {
    id: "5",
    title: "create with lani",
    category: "content creator, educator",
    year: "2021",
    image: "/sites/three-circles/22-FUx9ElDEQUIdDArSgTgUt7Mo8pY.jpg",
  },
];

export function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <section id="project-section" className="w-full py-12 md:py-20">
      {/* Featured Project Card */}
      <div className="relative w-full rounded-3xl overflow-hidden bg-[#EAE5D9] shadow-md border border-[#1C1B18]/10 group">
        {/* Top Badges */}
        <div className="absolute top-5 left-5 z-20">
          <span className="inline-block px-3.5 py-1.5 bg-[#FFE68E] text-[#1C1B18] text-xs font-semibold rounded-full shadow-sm">
            featured project
          </span>
        </div>

        {/* Featured Image */}
        <div className="relative w-full h-[360px] sm:h-[480px] md:h-[580px]">
          <Image
            src="/sites/three-circles/17-dUn1icWRzytnyPL83HNAC2QxzI.jpg"
            alt="the bold coach featured project"
            fill
            priority
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {/* Subtle bottom gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
        </div>

        {/* Overlay Info at bottom */}
        <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
          <div>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white drop-shadow">
              the bold coach
            </h3>
            <p className="font-sans text-xs sm:text-sm text-white/80 font-medium">
              coaching, female entrepreneur
            </p>
          </div>
          <div className="font-mono text-sm text-white/80 font-medium">
            2025
          </div>
        </div>
      </div>

      {/* Project Rows */}
      <div className="mt-12 flex flex-col divide-y divide-[#1C1B18]/10 border-t border-[#1C1B18]/10">
        {projects.map((item) => (
          <div
            key={item.id}
            onMouseEnter={() => setHoveredProject(item.id)}
            onMouseLeave={() => setHoveredProject(null)}
            className={`group relative py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer px-2 rounded-xl transition-all ${
              hoveredProject === item.id ? "bg-black/[0.03] pl-4" : "hover:bg-black/[0.02]"
            }`}
          >
            {/* Title & Preview */}
            <div className="flex items-center gap-4">
              <h4 className="font-heading font-bold text-lg sm:text-xl text-[#1C1B18] group-hover:text-[#F06231] transition-colors">
                {item.title}
              </h4>
              {/* Floating preview for desktop or inline preview */}
              <div
                className={`relative w-12 h-12 rounded-lg overflow-hidden border border-black/10 shadow-sm transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:scale-90 sm:group-hover:scale-100`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Category & Year */}
            <div className="flex items-center justify-between sm:justify-end gap-8 sm:gap-16">
              <span className="font-sans text-xs sm:text-sm text-[#675E50]">
                {item.category}
              </span>
              <span className="font-mono text-xs sm:text-sm text-[#675E50]">
                {item.year}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
