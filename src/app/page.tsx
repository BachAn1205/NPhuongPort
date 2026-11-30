import React from "react";
import { Sidebar } from "@/components/sites/three-circles/Sidebar";
import { TopBar } from "@/components/sites/three-circles/TopBar";
import { HeroSection } from "@/components/sites/three-circles/HeroSection";
import { AboutSection } from "@/components/sites/three-circles/AboutSection";
import { ProjectsSection } from "@/components/sites/three-circles/ProjectsSection";
import { ServicesSection } from "@/components/sites/three-circles/ServicesSection";
import { StatsSection } from "@/components/sites/three-circles/StatsSection";
import { AwardsSection } from "@/components/sites/three-circles/AwardsSection";
import { BlogSection } from "@/components/sites/three-circles/BlogSection";
import { TestimonialsSection } from "@/components/sites/three-circles/TestimonialsSection";
import { ContactSection } from "@/components/sites/three-circles/ContactSection";
import { FooterBanner } from "@/components/sites/three-circles/FooterBanner";
import { ReviewSystem } from "@/components/sites/three-circles/ReviewSystem";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFF6F8] text-[#21151A] relative selection:bg-[#EF6F8E]/20 selection:text-[#EF6F8E]">
      {/* Sidebar Navigation (Desktop Fixed / Mobile Drawer) */}
      <Sidebar />

      {/* Main Content Stream */}
      <main className="w-full lg:pl-[420px] max-w-[1440px] mx-auto px-4 sm:px-8 lg:pr-12 lg:pl-[430px] pt-2 pb-16 flex flex-col justify-start">
        <div className="w-full max-w-[980px]">
          <TopBar />
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ServicesSection />
          <StatsSection />
          <AwardsSection />
          <BlogSection />
          <TestimonialsSection />
          <ContactSection />
          <FooterBanner />
        </div>
      </main>

      {/* Interactive Review System (Floating selection tooltip + Bottom-right Management Drawer) */}
      <ReviewSystem />
    </div>
  );
}
