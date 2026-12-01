"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function HeroWordmark({ name }: { name: string }) {
  const bounds = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: bounds, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <p className="hero-wordmark" ref={bounds} aria-hidden="true">
      <motion.span style={{ y }}>{name}</motion.span>
    </p>
  );
}
