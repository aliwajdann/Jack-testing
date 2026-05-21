import React from "react";
import FadeIn from "./FadeIn";
import AnimatedText from "./AnimatedText";
import ContactButton from "./ContactButton";

interface AboutSectionProps {
  onContactClick: () => void;
}

export default function AboutSection({ onContactClick }: AboutSectionProps) {
  const paragraphText =
    "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-[#0C0C0C] flex flex-col justify-center items-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* Absolute Decorative 3D Images with Custom Animations */}
      
      {/* 1. Top-Left: Moon icon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 select-none pointer-events-none w-[120px] sm:w-[160px] md:w-[210px]">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="Moon decorative element"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* 2. Top-Right: Lego icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 select-none pointer-events-none w-[120px] sm:w-[160px] md:w-[210px]">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="Lego decorative element"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* 3. Bottom-Left: 3D object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 select-none pointer-events-none w-[100px] sm:w-[140px] md:w-[180px]">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt="3D object decorative element"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* 4. Bottom-Right: 3D group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 select-none pointer-events-none w-[130px] sm:w-[170px] md:w-[220px]">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt="3D Group decorative element"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-20 flex flex-col items-center">
        {/* Heading */}
        <div className="mb-10 sm:mb-14 md:mb-16">
          <FadeIn delay={0} y={40} duration={0.8}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{
                fontSize: "clamp(3rem, 12vw, 160px)",
              }}
            >
              About me
            </h2>
          </FadeIn>
        </div>

        {/* Character-by-character reveals text block */}
        <div className="mb-16 sm:mb-20 md:mb-24 flex justify-center w-full px-4">
          <AnimatedText text={paragraphText} />
        </div>

        {/* Contact button */}
        <FadeIn delay={0.4} y={20} duration={0.8}>
          <ContactButton
            onClick={onContactClick}
            className="px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
          />
        </FadeIn>
      </div>
    </section>
  );
}
