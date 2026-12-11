"use client";

import { ArrowUpRight, FileText } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ComponentType, type ReactNode, type SVGProps } from "react";
import { GithubMark } from "@/components/icons/GithubMark";
import { LinkedinMark } from "@/components/icons/LinkedinMark";
import { Sparkle } from "@/components/icons/Sparkle";
import { ScrollCue } from "@/components/layout/ScrollCue";
import { Container } from "@/components/primitives/Container";
import { LineReveal } from "@/components/primitives/LineReveal";
import { OutlineStack } from "@/components/primitives/OutlineStack";
import { heroSocials, profile, type HeroSocial } from "@/content/site";
import { easeOutExpo } from "@/lib/motion";

const socialIcons: Record<
  HeroSocial["icon"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  github: GithubMark,
  linkedin: LinkedinMark,
  resume: FileText,
};

export function Hero({ portrait }: { portrait: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const echoY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Introduction"
      className="relative overflow-x-clip bg-forest text-cream"
    >
      <div
        id="nav-sentinel"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[68svh]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[40%] bg-ink lg:h-[30%]"
      />

      <Container className="relative">
        <div className="relative pb-[140px] pt-24 md:pt-32 lg:min-h-[92svh] lg:pb-[128px] lg:pt-[132px]">
          <h1 className="sr-only">
            {profile.name} — AI Developer and Software Development Engineer
          </h1>

          {/* decorative wordmark */}
          <div className="relative z-30">
            <div
              aria-hidden="true"
              className="font-display-black whitespace-nowrap text-[15.2vw] leading-[0.9] tracking-[-0.03em] text-sand md:text-[13vw] lg:text-mega"
            >
              <LineReveal
                lines={["PORTFOLIO"]}
                onLoad
                delay={0.1}
                ariaHidden
                lineClassName="pb-[0.02em]"
              />
            </div>
          </div>

          {/* portrait, crossing the ink seam */}
          <div className="relative z-20 mt-[-6vw] w-full md:mt-[-7vw] md:w-[58%] lg:absolute lg:left-[22%] lg:top-[248px] lg:mt-0 lg:w-[34%] lg:max-w-[430px]">
            <motion.div
              data-parallax
              style={{ y: portraitY }}
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 0.9, ease: easeOutExpo, delay: 0.15 }}
            >
              {portrait}
            </motion.div>

            <span
              aria-hidden="true"
              className="absolute left-1 top-6 z-30 text-amber md:-left-7 md:top-8"
            >
              <Sparkle size={44} className="slow-spin" />
            </span>
            <span
              aria-hidden="true"
              className="absolute left-3 top-28 z-30 text-amber md:-left-3 md:top-32"
            >
              <Sparkle size={26} className="slow-spin" rotate={20} />
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-5 right-1 z-30 text-amber md:-bottom-6 md:-right-5"
            >
              <Sparkle size={34} className="slow-spin" rotate={45} />
            </span>
          </div>

          {/* outline echo, tucked under the wordmark in its own column */}
          <motion.div
            data-parallax
            style={{ y: echoY }}
            className="relative z-10 mt-7 md:absolute md:right-0 md:top-[258px] md:mt-0 md:w-[42%] lg:left-[57%] lg:right-auto lg:top-[320px] lg:w-[41%]"
          >
            <OutlineStack
              word="PORTFOLIO"
              lines={2}
              size="var(--echo-hero)"
            />
          </motion.div>

          {/* links note, pasted over the seam like a sticky note */}
          <div className="relative z-30 mt-12 w-full max-w-[336px] md:mt-10 lg:absolute lg:right-0 lg:top-[calc(11.6vw_+_344px)] lg:mt-0 lg:w-[304px]">
            <div className="relative lg:-rotate-[1.8deg]">
              <span
                aria-hidden="true"
                className="absolute -top-2 left-1/2 z-10 h-4 w-20 -translate-x-1/2 -rotate-2 border border-ink/10 bg-amber/85"
              />
              <ul className="divide-y divide-ink/10 border border-ink/15 bg-cream shadow-[6px_6px_0_var(--color-ink)]">
                {heroSocials.map((social) => {
                  const Icon = socialIcons[social.icon];
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-12 items-center gap-3 px-4 py-3 text-ink transition-colors hover:bg-amber/25"
                      >
                        <Icon
                          aria-hidden="true"
                          className="size-[18px] shrink-0 text-forest transition-colors group-hover:text-ink"
                        />
                        <span className="min-w-0 truncate text-[0.9375rem] font-medium leading-tight">
                          <span className="sr-only">{social.label}: </span>
                          {social.text}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="ml-auto size-4 shrink-0 text-ink/35 transition-all duration-200 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                        />
                        <span className="sr-only">(opens in new tab)</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* blurb inside the black band */}
          <p className="relative z-30 mt-10 max-w-[300px] text-[0.875rem] font-medium leading-relaxed text-cream/90 lg:absolute lg:bottom-[96px] lg:left-0 lg:mt-0 lg:max-w-[180px]">
            {profile.heroBlurb}
          </p>
        </div>
      </Container>

      <div className="absolute bottom-0 left-1/2 z-40 -translate-x-1/2 translate-y-1/2">
        <ScrollCue />
      </div>
    </section>
  );
}
