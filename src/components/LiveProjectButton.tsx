import React from "react";

interface LiveProjectButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
}

export default function LiveProjectButton({ onClick, className = "", label = "Live Project" }: LiveProjectButtonProps) {
  return (
    <button
      id="live-project-button"
      onClick={onClick}
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors duration-300 cursor-pointer ${className}`}
    >
      {label}
    </button>
  );
}
