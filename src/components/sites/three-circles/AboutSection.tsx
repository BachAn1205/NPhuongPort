import React from "react";
import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about-section" className="w-full py-16 md:py-24">
      {/* Big Impact Statement */}
      <div className="max-w-2xl">
        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#21151A] leading-[1.2] tracking-tight">
          we don’t do fluff. just focused,{" "}
          <span className="text-[#D93863]">award-winning</span> work that speaks to
          your audience and delivers real results.
        </h2>
      </div>

      {/* Founder Letter Card */}
      <div className="relative mt-12 bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-[#21151A]/10 shadow-xl">
        {/* Metal paperclip accessory at top right */}
        <div className="absolute -top-4 right-8 sm:right-14 w-7 h-16 z-20 pointer-events-none drop-shadow">
          <Image
            src="/sites/three-circles/27-17DMTvim49YUVPrBQP9hPqmcaY.png"
            alt="Paperclip graphic"
            fill
            className="object-contain"
          />
        </div>

        {/* Card Header: Title & Portrait */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#21151A]/10">
          <div>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#21151A]">
              our journey & vision
            </h3>
            <p className="font-sans font-semibold text-xs sm:text-sm text-[#D93863] mt-0.5">
              a note from the founder
            </p>
          </div>

          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-white shadow-md flex-shrink-0">
            <Image
              src="/sites/three-circles/26-WyGQLDhmrkwlCOGuvG9ZqYKxgk.jpg"
              alt="Michael Rey founder portrait"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Letter Prose */}
        <div className="mt-8 space-y-4 font-sans text-sm sm:text-base text-[#756369] leading-relaxed">
          <p className="font-medium text-[#21151A]">dear friends,</p>
          <p>
            at 3 circles, we’ve always believed in building more than just websites — we build connections, experiences, and trust. as we reflect on our path so far, it’s clear that growth is never linear. it comes with highs, lows, and lessons that shape who we are today.
          </p>
          <p>
            2023 was a challenging year for us. we had to make some tough decisions, scale back operations, and rethink our priorities.
          </p>
          <p>
            looking ahead, our vision for 2025 is simple yet ambitious: refine our craft, strengthen our brand, and continue growing sustainably.
          </p>
        </div>

        {/* Highlight Quote Box */}
        <div className="mt-8 p-4 sm:p-5 bg-[#FFF6F8] rounded-2xl border border-dashed border-[#D4BAC2]">
          <p className="font-sans font-semibold text-xs sm:text-sm text-[#21151A] leading-relaxed italic">
            &ldquo;growth isn&rsquo;t a straight line — it&rsquo;s the courage to rebuild, refine, and rise stronger than before, turning every challenge into a stepping stone toward a future we&rsquo;re proud to create.&rdquo;
          </p>
        </div>

        {/* Sign-off */}
        <div className="mt-8 pt-4">
          <p className="text-xs text-[#756369]">with gratitude,</p>
          <h4 className="font-heading font-bold text-lg sm:text-xl text-[#21151A] mt-0.5">
            michael rey
          </h4>
          <p className="text-xs text-[#756369]">founder, three circles</p>
        </div>
      </div>
    </section>
  );
}
