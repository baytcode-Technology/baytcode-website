"use client";

import { motion } from "framer-motion";

type GradientBlobProps = {
  className?: string;
  delay?: number;
};

export function GradientBlob({ className = "", delay = 0 }: GradientBlobProps) {
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
      animate={{
        scale: [1, 1.08, 1],
        opacity: [0.4, 0.55, 0.4],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}
