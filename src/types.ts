import React from "react";

export interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
}

export interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
}

export interface AnimatedTextProps {
  text: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  images: {
    col1Img1: string;
    col1Img2: string;
    col2Img: string;
  };
}
