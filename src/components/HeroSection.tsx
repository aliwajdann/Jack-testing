import React from "react";
import FadeIn from "./FadeIn";
import Magnet from "./Magnet";
import ContactButton from "./ContactButton";

interface HeroSectionProps {
  onNavClick: (sectionId: string) => void;
}

export default function HeroSection({ onNavClick }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0C0C0C]"
      style={{ overflowX: "clip" }}
    >
      {/* Immersive UI Subtle Vignette & Glow Backdrop Accents */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(12,12,12,0.6)_100%)] z-10" />
      <div className="absolute top-0 right-0 w-full h-[300px] bg-gradient-to-b from-[#BBCCD7]/5 to-transparent pointer-events-none z-10" />

      {/* Decorative Assets from Immersive UI Theme */}
      <img
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
        alt="Floating Moon"
        className="absolute top-[10%] left-[3%] w-[100px] md:w-[160px] lg:w-[180px] rotate-[-15deg] opacity-40 sm:opacity-60 select-none pointer-events-none z-0"
        referrerPolicy="no-referrer"
      />
      <img
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
        alt="Floating Lego"
        className="absolute top-[15%] right-[5%] w-[90px] md:w-[140px] lg:w-[160px] rotate-[20deg] opacity-40 sm:opacity-60 select-none pointer-events-none z-0"
        referrerPolicy="no-referrer"
      />
      <img
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
        alt="Floating Design Shape"
        className="absolute bottom-[20%] left-[5%] w-[80px] md:w-[120px] lg:w-[140px] rotate-12 opacity-50 sm:opacity-80 select-none pointer-events-none z-20"
        referrerPolicy="no-referrer"
      />

      {/* 1. Navbar */}
      <FadeIn delay={0} y={-20} duration={0.7} className="relative z-50">
        <nav
          id="navbar"
          className="flex flex-col sm:flex-row justify-between items-center gap-4 w-full px-6 md:px-10 pt-6 md:pt-8"
        >
          {/* Logo Brand Brand Accent */}
          <div className="font-extrabold text-2xl tracking-tighter text-[#D7E2EA] sm:self-auto self-start select-none">
            JACK <span className="opacity-40 text-sm font-light">-- 3D CREATOR</span>
          </div>

          {/* Navigation Items */}
          <div className="flex flex-wrap gap-4 sm:gap-8 md:gap-12 text-sm md:text-lg lg:text-[1.3rem] font-medium uppercase tracking-wider">
            {["About", "Price", "Projects", "Contact"].map((item) => {
              // Check scroll target
              let targetId = "about";
              if (item === "Price") targetId = "services";
              if (item === "Projects") targetId = "projects";
              if (item === "Contact") targetId = "contact"; // Contact focuses on about section button
              
              return (
                <button
                  key={item}
                  onClick={() => onNavClick(targetId)}
                  className="text-[#D7E2EA] font-medium uppercase hover:opacity-70 transition-opacity duration-200 cursor-pointer"
                >
                  {item}
                </button>
              );
            })}
          </div>
        </nav>
      </FadeIn>

      {/* Hero Portrait: Centered Absolutely with Immersive UI dropshadows */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
        <div className="pointer-events-auto relative w-full h-full flex items-center justify-center">
          <div className="absolute left-1/2 -translate-x-1/2 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 portrait-shadow">
            <FadeIn delay={0.6} y={30} duration={0.9}>
              <Magnet
                padding={150}
                strength={3}
                activeTransition="transform 0.3s ease-out"
                inactiveTransition="transform 0.6s ease-in-out"
              >
                <img
                  src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
                  alt="Jack Portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain select-none pointer-events-none"
                />
              </Magnet>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* 2. Hero Heading (Behind or above portrait? Portrait is z-10 so let's keep heading accessible) */}
      <div className="flex-1 flex flex-col justify-center px-6 md:px-10 relative z-5">
        <div className="overflow-hidden w-full select-none">
          <FadeIn delay={0.15} y={40} duration={0.8}>
            <h1
              className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center sm:text-left mt-6 sm:mt-4 md:-mt-5"
              style={{
                fontSize: "calc(11.5vw + 2.5vw)",
              }}
            >
              Hi, i&apos;m jack
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* 3. Bottom Bar */}
      <div className="w-full px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex justify-between items-end relative z-20">
        {/* Left column */}
        <FadeIn delay={0.35} y={20} duration={0.8}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{
              fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)",
            }}
          >
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>

        {/* Right column */}
        <FadeIn delay={0.5} y={20} duration={0.8}>
          <ContactButton
            onClick={() => onNavClick("contact")}
            className="px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
          />
        </FadeIn>
      </div>
    </section>
  );
}
