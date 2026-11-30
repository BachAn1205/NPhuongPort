"use client";

import React, { useState } from "react";
import Image from "next/image";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [regarding, setRegarding] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact-section" className="w-full pt-16 pb-8 md:pt-24 md:pb-12">
      <div className="relative max-w-3xl mx-auto">
        {/* White Letter Sheet */}
        <div className="relative z-10 bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-[#1C1B18]/10 shadow-2xl transition-all">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-center text-[#1C1B18] mb-8">
            drop us a note
          </h2>

          {submitted ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#44A047]/20 text-[#44A047] flex items-center justify-center mx-auto text-xl font-bold">
                ✓
              </div>
              <h3 className="font-heading font-bold text-xl text-[#1C1B18]">
                Message sent successfully!
              </h3>
              <p className="text-sm text-[#675E50]">
                Thank you, {name || "friend"}. We will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 font-sans text-sm sm:text-base leading-loose text-[#1C1B18]">
              <div className="flex flex-wrap items-baseline gap-2">
                <span>my name is</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="your name"
                  className="border-b border-[#1C1B18]/30 px-2 py-0.5 outline-none focus:border-[#F06231] bg-transparent min-w-[140px] text-[#1C1B18] font-medium"
                />
                <span>, my email address is</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your email"
                  className="border-b border-[#1C1B18]/30 px-2 py-0.5 outline-none focus:border-[#F06231] bg-transparent min-w-[180px] text-[#1C1B18] font-medium"
                />
              </div>

              <div className="flex flex-wrap items-baseline gap-2">
                <span>, i am contacting you regarding</span>
                <input
                  type="text"
                  value={regarding}
                  onChange={(e) => setRegarding(e.target.value)}
                  placeholder="branding, web design..."
                  className="border-b border-[#1C1B18]/30 px-2 py-0.5 outline-none focus:border-[#F06231] bg-transparent flex-1 min-w-[200px] text-[#1C1B18] font-medium"
                />
              </div>

              <div className="pt-2">
                <label className="block text-sm text-[#675E50] mb-2 font-medium">
                  i want to tell you that:
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="tell us about your idea, timeline, and goals..."
                  className="w-full p-4 rounded-2xl border border-dashed border-[#B7B0A5] bg-[#FFFDEA]/60 text-sm outline-none focus:border-[#F06231] text-[#1C1B18] resize-none"
                />
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  type="submit"
                  className="px-8 py-3.5 sm:px-10 sm:py-4 bg-[#1C1B18] text-white rounded-xl font-medium text-sm sm:text-base hover:bg-black transition-all active:scale-95 shadow-md"
                >
                  send a message
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Envelope graphics below the card */}
        <div className="relative -mt-16 sm:-mt-24 pointer-events-none select-none z-0 overflow-hidden rounded-b-3xl">
          {/* Back flap */}
          <div className="relative w-full h-32 sm:h-44">
            <Image
              src="/sites/three-circles/66-QLhF04hBOb9L34XIibvs57mpNHM.svg"
              alt="Envelope backdrop"
              fill
              className="object-cover object-top"
            />
          </div>
          {/* Bottom triangle accent */}
          <div className="relative w-full h-24 sm:h-32 -mt-16 sm:-mt-20">
            <Image
              src="/sites/three-circles/67-Os4iHidNg3ghQBQ87Yt2s7KOXo.svg"
              alt="Envelope flap"
              fill
              className="object-cover object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
