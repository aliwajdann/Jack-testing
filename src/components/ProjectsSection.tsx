import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ProjectItem } from "../types";
import LiveProjectButton from "./LiveProjectButton";
import FadeIn from "./FadeIn";

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "01",
    name: "Nextlevel Studio",
    category: "Client",
    images: {
      col1Img1:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      col1Img2:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      col2Img:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    },
  },
  {
    id: "02",
    name: "Aura Brand Identity",
    category: "Personal",
    images: {
      col1Img1:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      col1Img2:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      col2Img:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    },
  },
  {
    id: "03",
    name: "Solaris Digital",
    category: "Client",
    images: {
      col1Img1:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      col1Img2:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
      col2Img:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    },
  },
];

interface CardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  key?: React.Key;
}

function ProjectCard({ project, index, totalCards }: CardProps) {
  const cardContainerRef = useRef<HTMLDivElement>(null);

  // Monitor the scroll progress of this card container as it scrolls past the sticky offset
  const { scrollYProgress } = useScroll({
    target: cardContainerRef,
    offset: ["start start", "end start"],
  });

  // Scale calculation: targetScale = 1 - (totalCards - 1 - index) * 0.03
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;

  // UseFraming to transition scale elegantly
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardContainerRef}
      className="relative w-full h-[95vh] sm:h-[90vh] md:h-[85vh] flex justify-center items-start mt-10 md:mt-16"
    >
      <motion.div
        id={`project-card-${project.id}`}
        style={{
          scale,
          top: `calc(90px + ${index * 28}px)`, // sticky top offset with staggered index
          willChange: "transform",
        }}
        className="sticky w-full border-2 border-[#D7E2EA] bg-[#0C0C0C] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] p-4 sm:p-6 md:p-8 flex flex-col justify-between"
      >
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full gap-4 pb-4 border-b border-[#D7E2EA]/10">
          <div className="flex items-center gap-4 md:gap-6">
            <span
              className="font-black text-[#D7E2EA] leading-none"
              style={{
                fontSize: "clamp(2rem, 6vw, 5rem)",
              }}
            >
              {project.id}
            </span>
            <div className="flex flex-col">
              <span className="text-[#D7E2EA]/60 uppercase text-xs md:text-sm font-light tracking-wider">
                {project.category}
              </span>
              <h3 className="text-[#D7E2EA] font-medium uppercase text-lg md:text-2xl mt-0.5">
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton className="px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm self-stretch sm:self-auto text-center" />
        </div>

        {/* Bottom Row - Responsive Two-Column Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-4 mt-6 flex-1 overflow-hidden min-h-[300px]">
          {/* Left Column (40% width in md) */}
          <div className="md:col-span-4 flex flex-col justify-between gap-4">
            <div
              className="w-full overflow-hidden"
              style={{
                height: "clamp(130px, 16vw, 230px)",
              }}
            >
              <img
                src={project.images.col1Img1}
                alt={`${project.name} Image 1`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px] hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div
              className="w-full overflow-hidden"
              style={{
                height: "clamp(160px, 22vw, 340px)",
              }}
            >
              <img
                src={project.images.col1Img2}
                alt={`${project.name} Image 2`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px] hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Column (60% width in md) */}
          <div className="md:col-span-6 h-full min-h-[220px] md:min-h-0 overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[60px]">
            <img
              src={project.images.col2Img}
              alt={`${project.name} Tall Image`}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[60px] hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const totalCards = PROJECTS_DATA.length;

  return (
    <section
      id="projects"
      className="relative bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 pb-28 -mt-10 sm:-mt-12 md:-mt-14 z-20 overflow-visible w-full"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-10 text-center">
          <FadeIn delay={0} y={40} duration={0.8}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{
                fontSize: "clamp(3rem, 12vw, 160px)",
              }}
            >
              Project
            </h2>
          </FadeIn>
        </div>

        {/* Project Stacking Cards List */}
        <div className="w-full flex flex-col gap-10 md:gap-20">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={totalCards}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
