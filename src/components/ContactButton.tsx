import React from "react";

interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
}

export default function ContactButton({ onClick, className = "" }: ContactButtonProps) {
  return (
    <button
      id="contact-me-button"
      onClick={onClick}
      className={`rounded-full uppercase tracking-widest font-medium text-white transition-all duration-300 hover:scale-[1.05] active:scale-[0.98] cursor-pointer ${className}`}
      style={{
        background: "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
        boxShadow: "0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1",
        outline: "2px solid #FFFFFF",
        outlineOffset: "-3px",
      }}
    >
      Contact Me
    </button>
  );
}
