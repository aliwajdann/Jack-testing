import React from "react";
import { motion } from "motion/react";
import { FadeInProps } from "../types";

interface CustomFadeInProps extends FadeInProps {
  as?: string;
  className?: string;
  key?: React.Key;
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = "div",
  className = "",
}: CustomFadeInProps) {
  // Dynamically create a motion component for the tag element
  const MotionComponent = motion.create(as as any);

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{
        delay,
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </MotionComponent>
  );
}
