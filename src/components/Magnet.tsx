import React, { useState, useEffect, useRef } from "react";
import { MagnetProps } from "../types";

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
}: MagnetProps) {
  const [transform, setTransform] = useState("translate3d(0px, 0px, 0px)");
  const [isActive, setIsActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = mouseX - centerX;
      const dy = mouseY - centerY;

      // Calculate distance to closest bounding box edge
      const distanceX =
        mouseX >= rect.left && mouseX <= rect.right
          ? 0
          : Math.min(Math.abs(rect.left - mouseX), Math.abs(mouseX - rect.right));
      const distanceY =
        mouseY >= rect.top && mouseY <= rect.bottom
          ? 0
          : Math.min(Math.abs(rect.top - mouseY), Math.abs(mouseY - rect.bottom));

      const distanceToEdge = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

      if (distanceToEdge <= padding) {
        setIsActive(true);
        // Translate relative to center, divided by strength factor
        const translateX = dx / strength;
        const translateY = dy / strength;
        setTransform(`translate3d(${translateX}px, ${translateY}px, 0px)`);
      } else {
        setIsActive(false);
        setTransform("translate3d(0px, 0px, 0px)");
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [padding, strength]);

  return (
    <div
      ref={containerRef}
      style={{
        transform,
        transition: isActive ? activeTransition : inactiveTransition,
        willChange: "transform",
      }}
      className="inline-block"
    >
      {children}
    </div>
  );
}
