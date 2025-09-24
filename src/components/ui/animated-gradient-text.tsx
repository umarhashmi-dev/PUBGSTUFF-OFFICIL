
"use client";

import { cn } from "@/lib/utils";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import React, { useEffect } from "react";

export interface AnimatedGradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  duration?: number;
}

export function AnimatedGradientText({
  children,
  className,
  colors,
  duration = 5000,
}: AnimatedGradientTextProps) {
  const color = useMotionValue(colors?.[0] || "#000000");

  useEffect(() => {
    const animation = animate(color, colors || [], {
      ease: "easeInOut",
      duration: duration / 1000, // duration in seconds
      repeat: Infinity,
      repeatType: "mirror",
    });
    return () => animation.stop();
  }, [color, colors, duration]);

  const backgroundImage = useMotionTemplate`radial-gradient(120% 120% at 50% 0%, #fff 50%, ${color})`;

  return (
    <motion.span
      style={{
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        backgroundImage,
      }}
      className={cn("relative z-10", className)}
    >
      {children}
    </motion.span>
  );
}
