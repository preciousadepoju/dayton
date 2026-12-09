"use client";

import { ElementType, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Subtle reveal-on-scroll. Element rests fully visible for reduced-motion
 * users and animates from a small offset otherwise. Never left at opacity 0.
 */
const EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as ElementType;

  if (reduce) {
    const Tag = as as ElementType;
    return <Tag className={className}>{children}</Tag>;
  }

  // Content stays fully visible at rest — only a subtle slide-up on enter.
  // Opacity never drops to 0, so nothing is ever hidden waiting on an
  // observer (robust first paint, deterministic render, no blank flash).
  return (
    <MotionTag
      className={className}
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}
