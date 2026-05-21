import React from "react";
import HeroSection from "./components/HeroSection";
import MarqueeSection from "./components/MarqueeSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";

export default function App() {
  // Smooth scroll helper for navbar links
  const handleNavClick = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main
      className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA] overflow-x-hidden w-full relative"
      style={{ overflowX: "clip" }}
    >
      {/* 1. HeroSection */}
      <HeroSection onNavClick={handleNavClick} />

      {/* 2. MarqueeSection */}
      <MarqueeSection />

      {/* 3. AboutSection */}
      <AboutSection onContactClick={() => handleNavClick("about")} />

      {/* 4. ServicesSection */}
      <ServicesSection />

      {/* 5. ProjectsSection */}
      <ProjectsSection />
      
      {/* Footer Branding (Subtle & clean) */}
      <footer className="w-full bg-[#0C0C0C] py-8 border-t border-[#D7E2EA]/5 flex justify-center items-center">
        <p className="text-[#D7E2EA]/30 text-xs tracking-widest uppercase font-mono">
          &copy; 1026-{new Date().getFullYear()} JACK &bull; ALL RIGHTS RESERVED
        </p>
      </footer>
    </main>
  );
}
