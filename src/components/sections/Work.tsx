"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Sparkle } from "@/components/icons/Sparkle";
import { ExternalLink } from "@/components/primitives/ExternalLink";
import { MonoTag } from "@/components/primitives/MonoTag";
import { OutlineStack } from "@/components/primitives/OutlineStack";
import { SectionTitle } from "@/components/primitives/SectionTitle";
import { ProjectDrawer } from "@/components/sections/ProjectDrawer";
import { contact, copy, projects, projectFilters, type ProjectFilter } from "@/content/site";
import { cn } from "@/lib/cn";
import { easeOutExpo } from "@/lib/motion";

export function Work() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) =>
            project.categories.includes(filter as never),
          ),
    [filter],
  );

  const active = projects.find((project) => project.slug === activeSlug) ?? null;
  const drawerList = active && filtered.some((p) => p.slug === active.slug) ? filtered : projects;

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith("#work/")) return;
    const slug = hash.replace("#work/", "");
    if (!projects.some((project) => project.slug === slug)) return;
    const frame = window.requestAnimationFrame(() => setActiveSlug(slug));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const openProject = (slug: string, element: HTMLElement | null) => {
    triggerRef.current = element;
    setActiveSlug(slug);
    window.history.replaceState(null, "", `#work/${slug}`);
  };

  const closeProject = () => {
    setActiveSlug(null);
    window.history.replaceState(null, "", "#work");
    const trigger = triggerRef.current;
    window.setTimeout(() => trigger?.focus(), 40);
  };

  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-forest pb-20 pt-0 text-cream md:pb-28">
      {/* marquee band */}
      <div className="relative h-20 overflow-hidden bg-ink md:h-24">
        <div className="marquee-track marquee-paused h-full items-center">
          {[0, 1].map((copyIndex) => (
            <div key={copyIndex} className="flex items-center" aria-hidden="true">
              {copy.marquee.map((phrase) => (
                <span key={`${copyIndex}-${phrase}`} className="flex items-center">
                  <span className="mono-meta whitespace-nowrap px-6 text-cream/70">
                    {phrase}
                  </span>
                  <Sparkle size={10} className="text-amber" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-page gutter">
        <div className="flex items-end justify-between gap-8 pt-14 md:pt-20">
          <SectionTitle tone="amber" id="work-title">
            Selected Work
          </SectionTitle>
          <div className="hidden w-[32%] max-w-[340px] shrink-0 sm:block">
            <OutlineStack
              word="WORK"
              size="clamp(2rem, 6.2vw, 5rem)"
              strokeWidth={1.2}
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2 md:mt-10">
          {projectFilters.map((option) => {
            const isActive = filter === option;
            const count =
              option === "All"
                ? projects.length
                : projects.filter((project) =>
                    project.categories.includes(option as never),
                  ).length;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(option)}
                className={cn(
                  "flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-[0.8125rem] font-medium transition-colors duration-[180ms]",
                  isActive
                    ? "border-amber bg-amber text-ink"
                    : "border-cream/35 text-cream/80 hover:border-cream/70 hover:text-cream",
                )}
              >
                {option}
                <span
                  className={cn(
                    "mono-meta",
                    isActive ? "text-ink/70" : "text-cream/70",
                  )}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <ul className="mt-10 border-b border-hairline-light">
          <AnimatePresence initial={false}>
            {filtered.map((project) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: easeOutExpo }}
              >
                <button
                  type="button"
                  onClick={(event) => openProject(project.slug, event.currentTarget)}
                  className="wipe group relative grid w-full grid-cols-12 items-center gap-x-4 gap-y-3 border-t border-hairline-light py-5 pr-14 text-left md:py-6 md:pr-0"
                >
                  <span className="mono-meta col-span-8 flex items-center gap-3 text-amber transition-colors group-hover:text-ink md:col-span-1">
                    <Sparkle
                      size={14}
                      className="hidden text-vermilion opacity-0 transition-opacity duration-[180ms] group-hover:opacity-100 group-focus-visible:opacity-100 md:-ml-5 md:block"
                    />
                    {project.index}
                    <span className="text-cream/70 transition-colors group-hover:text-ink/70 md:hidden">
                      {project.date}
                    </span>
                  </span>

                  <span className="col-span-12 md:col-span-5">
                    <span className="font-display-black block text-[clamp(1.5rem,3.6vw,2.25rem)] leading-[1.05] text-cream transition-colors group-hover:text-ink">
                      {project.title}
                    </span>
                    <span className="mt-1.5 block text-[0.9375rem] leading-snug text-cream/70 transition-colors group-hover:text-ink/70">
                      {project.subtitle}
                    </span>
                  </span>

                  <span className="col-span-12 flex flex-wrap items-center gap-1.5 md:col-span-3">
                    {project.stack.slice(0, 2).map((tech) => (
                      <MonoTag
                        key={tech}
                        tone="cream"
                        className="max-w-[9.5rem] truncate text-[0.6875rem] transition-colors group-hover:border-ink/40 group-hover:text-ink/80"
                      >
                        {tech}
                      </MonoTag>
                    ))}
                    {project.stack.length > 2 ? (
                      <span className="mono-meta self-center text-cream/70 transition-colors group-hover:text-ink/70">
                        +{project.stack.length - 2}
                      </span>
                    ) : null}
                  </span>

                  <span className="mono-meta hidden text-cream/70 transition-colors group-hover:text-ink/70 md:col-span-2 md:block">
                    {project.date}
                  </span>

                  <span className="absolute right-0 top-4 md:static md:col-span-1 md:justify-self-end">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream transition-[transform,color,border-color] duration-[420ms] ease-out-expo group-hover:rotate-45 group-hover:border-ink/40 group-hover:text-ink group-focus-visible:rotate-45">
                      <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <div className="mt-10 flex justify-center">
          <ExternalLink
            href={contact.github}
            className="text-cream underline decoration-cream/40 hover:decoration-cream"
          >
            {copy.projectsNote}
          </ExternalLink>
        </div>
      </div>

      <ProjectDrawer
        project={active}
        list={drawerList}
        onClose={closeProject}
        onNavigate={(project) => {
          setActiveSlug(project.slug);
          window.history.replaceState(null, "", `#work/${project.slug}`);
        }}
      />
    </section>
  );
}
