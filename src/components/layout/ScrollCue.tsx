"use client";

import { useLenis } from "lenis/react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowDown, ArrowUp } from "lucide-react";

type ScrollCueProps = {
  label?: string;
  target?: string;
  direction?: "down" | "up";
  className?: string;
};

export function ScrollCue({
  label = "Scroll down",
  target = "#about",
  direction = "down",
  className,
}: ScrollCueProps) {
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 200, damping: 18, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 200, damping: 18, mass: 0.6 });

  const handleMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - (rect.left + rect.width / 2)) * 0.25);
    rawY.set((event.clientY - (rect.top + rect.height / 2)) * 0.25);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const jump = () => {
    const element = document.querySelector(target) as HTMLElement | null;
    if (!element) return;
    if (lenis) lenis.scrollTo(element, { offset: -80, duration: 1.2 });
    else element.scrollIntoView();
  };

  return (
    <motion.button
      type="button"
      onClick={jump}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={className}
      aria-label={direction === "down" ? "Scroll to the about section" : "Back to top"}
    >
      <span
        className="cue-bob flex h-[88px] w-[88px] flex-col items-center justify-center gap-1 rounded-full bg-amber text-center text-ink transition-transform duration-[420ms] ease-out-expo hover:scale-105 md:h-[116px] md:w-[116px]"
      >
        {direction === "up" ? <ArrowUp size={20} strokeWidth={1.75} aria-hidden="true" /> : null}
        <span className="px-2 text-[0.9375rem] font-medium leading-tight md:text-[1.125rem]">
          {label.split(" ").map((word, index) => (
            <span key={index} className="block">
              {word}
            </span>
          ))}
        </span>
        {direction === "down" ? (
          <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
        ) : null}
      </span>
    </motion.button>
  );
}
