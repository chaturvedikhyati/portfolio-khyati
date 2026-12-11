"use client";

import { motion } from "motion/react";
import { Pill } from "@/components/primitives/Pill";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionTitle } from "@/components/primitives/SectionTitle";
import { skills } from "@/content/site";
import { easeOutExpo, stagger } from "@/lib/motion";

export function Skills() {
  const [languages, frameworks, aiml] = skills;

  return (
    <div>
      <Reveal>
        <SectionTitle tone="amber" id="skills-title">
          Technical skills
        </SectionTitle>
      </Reveal>

      <div className="mt-9 space-y-10">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div className="max-sm:border-b max-sm:border-hairline-light max-sm:pb-8">
            <h3 className="font-display-bold text-[1.25rem] text-cream">
              {languages.label}
            </h3>
            <motion.ul
              className="mt-5 flex flex-wrap gap-2.5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ staggerChildren: stagger }}
            >
              {languages.items.map((item) => (
                <motion.li
                  key={item.full}
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    visible: {
                      opacity: 1,
                      scale: 1,
                      transition: { duration: 0.42, ease: easeOutExpo },
                    },
                  }}
                >
                  <span
                    title={item.full}
                    className="flex h-12 w-12 items-center justify-center rounded-lg border-[1.5px] border-ink bg-cream text-[0.9375rem] font-semibold text-forest transition-transform duration-[180ms] ease-out-expo hover:-translate-y-0.5"
                  >
                    <span aria-hidden="true">{item.short}</span>
                    <span className="sr-only">{item.full}</span>
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div className="max-sm:border-b max-sm:border-hairline-light max-sm:pb-8">
            <h3 className="font-display-bold text-[1.25rem] text-cream">
              {frameworks.label}
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 lg:grid-cols-2 xl:grid-cols-1">
              {frameworks.items.map((item) => (
                <li
                  key={item.full}
                  className="flex min-w-0 items-start gap-2 text-[0.9375rem] leading-snug text-cream/85"
                >
                  <span aria-hidden="true" className="mt-2 block h-1 w-1 shrink-0 rounded-full bg-vermilion" />
                  <span className="min-w-0">{item.full}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-display-bold text-[1.25rem] text-cream">{aiml.label}</h3>
          </div>
          <motion.ul
            className="mt-5 flex flex-wrap gap-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.04 }}
          >
            {aiml.items.map((item) => (
              <motion.li
                key={item.full}
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.32, ease: easeOutExpo },
                  },
                }}
              >
                <Pill variant="ink" className="px-4 py-2 text-[0.8125rem]">
                  {item.full}
                </Pill>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </div>
  );
}
