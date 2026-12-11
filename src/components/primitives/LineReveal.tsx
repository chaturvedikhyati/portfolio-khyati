"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { easeOutExpo, lineReveal, stagger, viewportOnce } from "@/lib/motion";

type LineRevealProps = {
  lines: readonly string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  onLoad?: boolean;
  ariaHidden?: boolean;
};

/** Masked line-by-line reveal. Children stay real text inside the wrapping heading. */
export function LineReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  onLoad = false,
  ariaHidden = false,
}: LineRevealProps) {
  return (
    <span
      className={cn("block", className)}
      aria-hidden={ariaHidden || undefined}
    >
      <motion.span
        className="block"
        initial="hidden"
        {...(onLoad
          ? { animate: "visible" }
          : { whileInView: "visible", viewport: viewportOnce })}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {lines.map((line, index) => (
          <span
            key={index}
            className={cn("block overflow-hidden pb-[0.06em]", lineClassName)}
          >
            <motion.span
              className="block"
              variants={lineReveal}
              transition={{ duration: 0.8, ease: easeOutExpo }}
            >
              {line || "\u00A0"}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  );
}
