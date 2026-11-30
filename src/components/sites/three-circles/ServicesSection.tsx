"use client";

import React from "react";
import Image from "next/image";

interface ServiceCard {
  title: string;
  image?: string;
  tags?: string[];
  isCta?: boolean;
}

const serviceCards: ServiceCard[] = [
  {
    title: "brand strategy",
    image: "/sites/three-circles/28-be9wnDhpDGtE61haq0iU2pu1e8.jpg",
    tags: ["market positioning", "audience research"],
  },
  {
    title: "brand guidelines",
    image: "/sites/three-circles/29-b1RunSCsUotdw2dokD7ZdS4Q.jpg",
    tags: ["brand audit", "visual evolution", "migration strategy"],
  },
  {
    title: "rebranding & brand refresh",
    image: "/sites/three-circles/30-95LhT9V9bBPKDCpNekA1wkgBQ.jpg",
    tags: ["social & content assets", "responsiveness"],
  },
  {
    title: "packaging design",
    image: "/sites/three-circles/31-o3sdFSdVMVVKuA9BvnFQ0ycCg0.jpg",
    tags: ["color systems", "visual usage rules", "copy style", "asset library setup"],
  },
  {
    title: "virtual identity design",
    image: "/sites/three-circles/32-EIxhMiN8pH0NMLCzzXCBskyic.jpg",
    tags: ["structural concepting", "shelf impact analysis"],
  },
  {
    title: "ready to grow your brand",
    isCta: true,
  },
];

export function ServicesSection() {
  const scrollToContact = () => {
    const el = document.getElementById("contact-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="service-section" className="w-full py-16 md:py-24">
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1C1B18] tracking-tight">
          services
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {serviceCards.map((service, idx) => {
          if (service.isCta) {
            return (
              <div
                key={idx}
                className="bg-[#1C1B18] text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between min-h-[300px] shadow-lg border border-black/20"
              >
                <div className="flex flex-col gap-4">
                  <div className="w-auto h-7">
                    <Image
                      src="/sites/three-circles/0-FINFuWlDrvdTGrMGIQHG2CfiNQ.svg"
                      alt="Brand icon"
                      width={100}
                      height={26}
                      className="w-auto h-6 object-contain"
                    />
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white leading-tight">
                    ready to grow your brand
                  </h3>
                </div>

                <div className="pt-8">
                  <button
                    onClick={scrollToContact}
                    className="px-6 py-3 bg-[#FFE68E] text-[#1C1B18] rounded-xl font-medium text-sm hover:bg-[#FFDE73] transition-colors active:scale-95 shadow-sm"
                  >
                    let’s talk
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 flex flex-col justify-between border border-[#1C1B18]/10 shadow-sm hover:shadow-md transition-shadow min-h-[300px] group"
            >
              <div>
                {/* Visual Thumbnail */}
                {service.image && (
                  <div className="relative w-full h-32 rounded-2xl overflow-hidden bg-[#EAE5D9]/50 mb-5">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#1C1B18]">
                  {service.title}
                </h3>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4">
                {service.tags?.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 bg-[#F5F2EB] rounded-lg text-xs text-[#675E50] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
