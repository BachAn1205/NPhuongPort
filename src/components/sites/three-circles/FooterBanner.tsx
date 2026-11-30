"use client";

import React, { useState } from "react";
import Image from "next/image";

export function FooterBanner() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="w-full mt-12 bg-[#1C1B18] text-white rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl border border-black/30">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Headline & CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white leading-[1.08] tracking-tight">
            it’s time to level up your brand
          </h2>
          <div className="pt-6">
            <button
              onClick={scrollToContact}
              className="px-7 py-3.5 bg-[#FFE68E] text-[#1C1B18] rounded-xl font-medium text-sm hover:bg-[#FFDE73] transition-colors shadow-sm active:scale-95"
            >
              book a call
            </button>
          </div>
        </div>

        {/* Middle Column: Contact Info */}
        <div className="lg:col-span-3 flex flex-col gap-6 text-sm text-white/80">
          <div>
            <a
              href="mailto:hello@example.com"
              className="text-white hover:underline block font-medium"
            >
              hello@example.com
            </a>
            <a
              href="tel:+1234567890"
              className="text-white/80 hover:underline block mt-1"
            >
              +123-456-7890
            </a>
          </div>

          <div>
            <p className="text-xs text-white/50 leading-relaxed max-w-[220px]">
              123 remote work avenue, san francisco, ca 94105
            </p>
          </div>
        </div>

        {/* Right Column: Newsletter & Socials */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div>
            <h4 className="text-sm font-semibold text-white">
              join our creative circle
            </h4>
            {subscribed ? (
              <p className="text-xs text-[#BCF09C] mt-2 font-medium">
                ✓ Thank you for subscribing!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3 flex items-center bg-[#2B2925] border border-white/10 rounded-xl px-3 py-1.5 focus-within:border-white/30 transition-colors">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="enter email address"
                  className="bg-transparent border-none outline-none text-xs text-white placeholder-white/40 flex-1 py-1.5 px-1"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="p-1.5 text-white/70 hover:text-white transition-colors"
                >
                  →
                </button>
              </form>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              <Image src="/sites/three-circles/10-X80bZzkkLRKGykPwJYCoGBmkAc.svg" alt="Instagram" width={16} height={16} className="invert" />
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              <Image src="/sites/three-circles/11-M6jES7Nekmucvc7x06OLkOa2FQ.svg" alt="X" width={16} height={16} className="invert" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              <Image src="/sites/three-circles/12-s7rMb4y8AKkybRtdqpSO5Xx58.svg" alt="YouTube" width={16} height={16} className="invert" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              <Image src="/sites/three-circles/13-7n5N7HXPeeF40jSUMmjnacb8AS8.svg" alt="LinkedIn" width={16} height={16} className="invert" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Sub-bar */}
      <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-2">
        <p>designed by webestica, powered by framer</p>
        <p>© 2025 three circles. all rights reserved.</p>
      </div>
    </footer>
  );
}
