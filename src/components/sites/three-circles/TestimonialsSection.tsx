import React from "react";
import Image from "next/image";

interface TestimonialItem {
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

const testimonials: TestimonialItem[] = [
  {
    name: "maya lin",
    role: "founder, luna botanicals",
    avatar: "/sites/three-circles/55-CSXZXEKDft8y58gead58gSKEpS4.jpg",
    quote:
      "they understood our complex startup vision and brought it to life with clarity, confidence, and incredible attention to detail.",
  },
  {
    name: "lena torres",
    role: "manager",
    avatar: "/sites/three-circles/56-RaHJbXO2J2TL51JPIktUkQrNc.jpg",
    quote:
      "we saw a 2x increase in engagement within weeks. we now attract our dream clients and look like the premium brand we are.",
  },
  {
    name: "drew kim",
    role: "co-founder, loopwave",
    avatar: "/sites/three-circles/57-wnIy8W9r8Ui1p9DnvJ4gfkBQQ.jpg",
    quote:
      "they transformed scattered ideas into a stunning, unified brand presence. strategic minds with design mastery — a rare mix.",
  },
  {
    name: "michael rey",
    role: "creative director",
    avatar: "/sites/three-circles/58-ydhTn3OnZRpEEPjjrDLMUf4xlE.jpg",
    quote:
      "they helped us redefine our brand identity, and the response from our customers has been overwhelming.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonial-section" className="w-full py-16 md:py-24">
      <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1C1B18] tracking-tight">
        hear from our satisfied clients
      </h2>

      {/* Masonry / Grid of Testimonial Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#FFEFC4]/60 rounded-3xl p-6 sm:p-7 border border-[#1C1B18]/10 shadow-sm flex flex-col justify-between gap-5 hover:shadow-md transition-shadow"
          >
            {/* Header: Name, Role & Avatar */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-bold text-lg text-[#1C1B18]">
                  {item.name}
                </h3>
                <p className="font-sans text-xs text-[#675E50] font-medium">
                  {item.role}
                </p>
              </div>

              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-black/10 shadow-inner flex-shrink-0">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Quote */}
            <p className="font-sans text-xs sm:text-sm text-[#1C1B18] leading-relaxed font-normal">
              {item.quote}
            </p>
          </div>
        ))}
      </div>

      {/* Social Proof Footer Bar */}
      <div className="mt-10 bg-white rounded-2xl p-4 sm:p-5 border border-[#1C1B18]/10 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Rating */}
        <div className="flex items-center gap-3">
          <span className="font-heading font-extrabold text-xl text-[#1C1B18]">
            4.5<span className="text-sm font-normal text-[#675E50]">/5</span>
          </span>
          <div className="flex items-center gap-1 text-[#F06231]">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="font-sans text-xs text-[#675E50] font-medium">
            trusted by clients
          </span>
        </div>

        {/* Counter & Stack */}
        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1C1B18] font-medium">
          <div className="flex -space-x-2">
            <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-white shadow-sm relative">
              <Image src="/sites/three-circles/55-CSXZXEKDft8y58gead58gSKEpS4.jpg" alt="client" fill className="object-cover" />
            </div>
            <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-white shadow-sm relative">
              <Image src="/sites/three-circles/56-RaHJbXO2J2TL51JPIktUkQrNc.jpg" alt="client" fill className="object-cover" />
            </div>
            <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-white shadow-sm relative">
              <Image src="/sites/three-circles/57-wnIy8W9r8Ui1p9DnvJ4gfkBQQ.jpg" alt="client" fill className="object-cover" />
            </div>
          </div>
          <span>56+ times we&rsquo;ve helped clients take the leap.</span>
        </div>
      </div>
    </section>
  );
}
