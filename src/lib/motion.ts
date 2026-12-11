import type { Transition, Variants } from "motion/react";

export const easeOutExpo = [0.22, 1, 0.36, 1] as const;
export const easeInOutSoft = [0.65, 0, 0.35, 1] as const;

export const durFast = 0.18;
export const durBase = 0.42;
export const durSlow = 0.8;
export const stagger = 0.06;

export const spring: Transition = { type: "spring", stiffness: 260, damping: 30 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durBase, ease: easeOutExpo },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: durBase, ease: easeOutExpo } },
};

export const lineReveal: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: 0,
    transition: { duration: durSlow, ease: easeOutExpo },
  },
};

export const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: stagger } },
};

export const viewportOnce = { once: true, amount: 0.2 } as const;
