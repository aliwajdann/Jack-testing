import React from "react";
import FadeIn from "./FadeIn";

const SERVICES_DATA = [
  {
    id: "01",
    title: "3D Modeling",
    description:
      "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.",
  },
  {
    id: "02",
    title: "Rendering",
    description:
      "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.",
  },
  {
    id: "03",
    title: "Motion Design",
    description:
      "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.",
  },
  {
    id: "04",
    title: "Branding",
    description:
      "Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.",
  },
  {
    id: "05",
    title: "Web Design",
    description:
      "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="mb-16 sm:mb-20 md:mb-28 text-center">
          <FadeIn delay={0} y={45} duration={0.8}>
            <h2
              className="text-[#0C0C0C] font-black uppercase tracking-tight leading-none text-center"
              style={{
                fontSize: "clamp(3rem, 12vw, 160px)",
              }}
            >
              Services
            </h2>
          </FadeIn>
        </div>

        {/* Vertical List of Services */}
        <div className="max-w-5xl mx-auto flex flex-col">
          {SERVICES_DATA.map((service, index) => (
            <FadeIn
              key={service.id}
              delay={index * 0.1}
              y={30}
              duration={0.7}
              className="w-full"
            >
              <div
                className="flex flex-col sm:flex-row items-start sm:items-center py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 transition-all duration-300 hover:bg-zinc-50 hover:pl-2 group"
                style={{
                  borderTop: index === 0 ? "1px solid rgba(12, 12, 12, 0.15)" : "none",
                }}
              >
                {/* Number (Left) */}
                <div
                  className="font-black text-[#0C0C0C] leading-none pr-6 md:pr-12 min-w-[120px] sm:min-w-[180px] lg:min-w-[220px]"
                  style={{
                    fontSize: "clamp(3rem, 10vw, 140px)",
                  }}
                >
                  {service.id}
                </div>

                {/* Content (Right stacked) */}
                <div className="flex-1 flex flex-col gap-2 mt-4 sm:mt-0">
                  <h3
                    className="font-medium uppercase text-[#0C0C0C]"
                    style={{
                      fontSize: "clamp(1.1rem, 2.2vw, 2.1rem)",
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-[#0C0C0C]/60 font-light leading-relaxed max-w-2xl"
                    style={{
                      fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)",
                    }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
