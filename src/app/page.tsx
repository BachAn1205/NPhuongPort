import React from "react";
import { Sidebar } from "@/components/sites/three-circles/Sidebar";
import { TopBar } from "@/components/sites/three-circles/TopBar";
import { HeroSection } from "@/components/sites/three-circles/HeroSection";
import { ProjectsSection } from "@/components/sites/three-circles/ProjectsSection";
import { AboutSection } from "@/components/sites/three-circles/AboutSection";
import { ServicesSection } from "@/components/sites/three-circles/ServicesSection";
import { AwardsSection } from "@/components/sites/three-circles/AwardsSection";
import { StatsSection } from "@/components/sites/three-circles/StatsSection";
import { TestimonialsSection } from "@/components/sites/three-circles/TestimonialsSection";
import { BlogSection } from "@/components/sites/three-circles/BlogSection";
import { ContactSection } from "@/components/sites/three-circles/ContactSection";
import { FooterBanner } from "@/components/sites/three-circles/FooterBanner";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFF6F8] text-[#21151A] relative selection:bg-[#EF6F8E]/20 selection:text-[#EF6F8E]">
      {/* Sidebar Navigation (Desktop Fixed / Mobile Header & Drawer) */}
      <Sidebar />

      {/* Main Content Stream */}
      <main className="w-full lg:pl-[420px] max-w-[1440px] mx-auto px-4 sm:px-8 lg:pr-12 lg:pl-[430px] pt-2 pb-16 flex flex-col justify-start">
        <div className="w-full max-w-[980px]">
          <TopBar />
          <HeroSection />
          <ProjectsSection />
          <AboutSection />
          <ServicesSection />
          <AwardsSection />
          <StatsSection />
          <TestimonialsSection />
          <BlogSection />
          <ContactSection />
          <FooterBanner />
        </div>
      </main>
    </div>
  );
}
