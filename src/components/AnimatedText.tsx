import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { AnimatedTextProps } from "../types";

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
  key?: React.Key;
}

function Char({ char, progress, range }: CharProps) {
  // Animate from opacity 0.2 to 1 based on scroll progress bounds
  const opacity = useTransform(progress, range, [0.2, 1.0]);

  return (
    <span className="relative inline-block select-none">
      {/* Invisible placeholder to reserve layout space */}
      <span className="opacity-0">{char}</span>
      {/* Absolute positioned animated text */}
      <motion.span
        style={{ opacity }}
        className="absolute left-0 top-0 select-text text-[#D7E2EA]"
      >
        {char}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text }: AnimatedTextProps) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  // Initialize scroll tracking targeting the paragraph element
  const { scrollYProgress } = useScroll({
    target: paragraphRef as any,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = text.split(" ");
  const totalChars = text.length;
  let charCounter = 0;

  return (
    <p
      ref={paragraphRef}
      className="text-[#D7E2EA] font-medium text-center leading-relaxed text-balance"
      style={{
        fontSize: "clamp(1rem, 2vw, 1.35rem)",
        maxWidth: "560px",
      }}
    >
      {words.map((word, wIdx) => {
        const chars = word.split("");
        return (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {chars.map((char, cIdx) => {
              const currentGlobalIndex = charCounter++;
              const start = currentGlobalIndex / totalChars;
              const end = (currentGlobalIndex + 1) / totalChars;

              return (
                <Char
                  key={cIdx}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
            {wIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        );
      })}
    </p>
  );
}
