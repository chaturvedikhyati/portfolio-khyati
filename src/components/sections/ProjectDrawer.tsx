"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Code2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Sparkle } from "@/components/icons/Sparkle";
import { MonoTag } from "@/components/primitives/MonoTag";
import { Pill } from "@/components/primitives/Pill";
import type { Project } from "@/content/site";
import { easeOutExpo } from "@/lib/motion";

type ProjectDrawerProps = {
  project: Project | null;
  list: readonly Project[];
  onClose: () => void;
  onNavigate: (project: Project) => void;
};

function useIsDesktop() {
  const [desktop, setDesktop] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const apply = () => setDesktop(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);
  return desktop;
}

export function ProjectDrawer({ project, list, onClose, onNavigate }: ProjectDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const desktop = useIsDesktop();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog) return;
    if (!dialog.open) dialog.showModal();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [project, lenis]);

  const currentIndex = project
    ? list.findIndex((item) => item.slug === project.slug)
    : -1;
  const previous =
    currentIndex >= 0 ? list[(currentIndex - 1 + list.length) % list.length] : null;
  const next = currentIndex >= 0 ? list[(currentIndex + 1) % list.length] : null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent p-0 backdrop:bg-forest-deep/70"
      aria-label={project ? `${project.title} — project details` : "Project details"}
    >
      <AnimatePresence>
        {project ? (
          <motion.div
            key="panel"
            initial={reduced ? { opacity: 0 } : desktop ? { x: "100%" } : { y: "100%" }}
            animate={reduced ? { opacity: 1 } : desktop ? { x: 0 } : { y: 0 }}
            exit={reduced ? { opacity: 0 } : desktop ? { x: "100%" } : { y: "100%" }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="absolute inset-y-0 right-0 flex h-full w-full flex-col bg-cream text-ink md:w-[min(640px,92vw)]"
          >
            <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5 md:px-8">
              <span className="mono-meta text-ink-soft">
                Project {project.index} / {String(list.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-ink/5"
              >
                <X size={20} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 md:px-8 md:py-8"
            >
              <h2 className="font-display-black text-h2 leading-[1.02]">{project.title}</h2>
              <p className="mt-3 text-[1.0625rem] font-medium leading-snug text-ink-soft">
                {project.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <MonoTag>{project.date}</MonoTag>
                {project.categories.map((category) => (
                  <MonoTag key={category}>{category}</MonoTag>
                ))}
              </div>

              <p className="copy-justify mt-6 text-[1rem] leading-[1.65] text-ink-soft">
                {project.description}
              </p>

              <h3 className="mono-meta mt-9 text-ink-soft">How it works</h3>
              <ol className="mt-5">
                {project.flow.map((step, index) => (
                  <motion.li
                    key={step.label}
                    initial={reduced ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: easeOutExpo,
                      delay: 0.12 + index * 0.06,
                    }}
                    className="grid grid-cols-[1rem_1fr] gap-x-4"
                  >
                    <div className="flex flex-col items-center">
                      <Sparkle size={12} className="mt-1.5 text-vermilion" />
                      {index < project.flow.length - 1 ? (
                        <span aria-hidden="true" className="mt-2 w-px flex-1 bg-ink/20" />
                      ) : null}
                    </div>
                    <div className="pb-6">
                      <p className="mono-meta text-ink">{step.label}</p>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                        {step.detail}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ol>

              <h3 className="mono-meta mt-3 text-ink-soft">Stack</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Pill variant="ink" className="px-3.5 py-2 text-[0.75rem]">
                      {tech}
                    </Pill>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-hairline px-5 py-4 md:px-8">
              <Pill
                variant="vermilion"
                href={project.github}
                icon={<Code2 size={16} strokeWidth={1.75} aria-hidden="true" />}
                className="gap-2.5 hover:-translate-y-0.5"
              >
                View on GitHub
              </Pill>
              <div className="mt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => previous && onNavigate(previous)}
                  className="flex min-h-11 items-center gap-1.5 text-[0.8125rem] font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => next && onNavigate(next)}
                  className="flex min-h-11 items-center gap-1.5 text-[0.8125rem] font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  Next
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </dialog>
  );
}
