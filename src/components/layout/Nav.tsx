"use client";

import { useLenis } from "lenis/react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Sparkle } from "@/components/icons/Sparkle";
import { Button } from "@/components/primitives/Button";
import { contact, nav, profile } from "@/content/site";
import { cn } from "@/lib/cn";
import { easeOutExpo } from "@/lib/motion";

const sectionIds = ["about", "resume", "work"] as const;

export function Nav() {
  const lenis = useLenis();
  const [solid, setSolid] = useState(false);
  const [floatAway, setFloatAway] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  /* theme flip once the hero leaves the viewport */
  useEffect(() => {
    const sentinel = document.getElementById("nav-sentinel");
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSolid(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  /* hide while scrolling down, reveal on scroll up */
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 600) setFloatAway(false);
        else if (Math.abs(y - last) > 6) setFloatAway(y > last);
        last = y;
        frame = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  /* active section marker */
  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (elements.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.5] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  /* mobile menu: lock scroll, trap focus, close on Escape */
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const getFocusable = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.offsetParent !== null);

    const first = getFocusable()[0];
    first?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      lenis?.start();
      previouslyFocused?.focus();
    };
  }, [open, lenis]);

  const goTo = (href: string) => {
    setOpen(false);
    window.setTimeout(() => {
      const target = document.querySelector(href) as HTMLElement | null;
      if (!target) return;
      lenis?.start();
      if (lenis) lenis.scrollTo(target, { offset: -80, duration: 1.1 });
      else target.scrollIntoView();
    }, 80);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[60] transition-transform duration-[420ms] ease-out-expo",
        floatAway && !open ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 border-b border-hairline bg-cream transition-opacity duration-[420ms] ease-out-expo"
        style={{ opacity: solid ? 1 : 0 }}
      />
      <div className="relative mx-auto flex h-16 w-full max-w-page items-center justify-between gutter md:h-[88px]">
        <a
          href="#top"
          className={cn(
            "group flex items-center gap-2.5 transition-colors",
            solid ? "text-ink" : "text-cream",
          )}
        >
          <Sparkle size={22} className="text-vermilion transition-transform duration-[420ms] ease-out-expo group-hover:rotate-45" />
          <span className="font-display-bold text-[1.25rem] leading-none tracking-[-0.02em] md:text-[1.5rem]">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex min-h-11 items-center text-[0.9375rem] font-medium transition-colors",
                solid ? "text-ink/80 hover:text-ink" : "text-cream/80 hover:text-cream",
              )}
            >
              {active === item.href.slice(1) ? (
                <Sparkle
                  size={8}
                  className="absolute -left-4 text-vermilion"
                />
              ) : null}
              {item.label}
            </a>
          ))}
          <Button href="#contact" className="ml-2">
            Get in touch
          </Button>
        </nav>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={cn(
            "mono-meta -mr-2 flex min-h-11 items-center px-2 md:hidden",
            solid ? "text-ink" : "text-cream",
          )}
        >
          Menu
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[70] flex h-[100svh] flex-col bg-forest text-cream md:hidden"
        >
          <div className="flex h-16 items-center justify-between gutter">
            <span className="flex items-center gap-2.5">
              <Sparkle size={20} className="text-vermilion" />
              <span className="font-display-bold text-[1.25rem] leading-none">
                {profile.name}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mono-meta flex min-h-11 items-center px-2"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gutter">
            <ul className="space-y-2">
              {[...nav, { label: "Get in touch", href: "#contact" }].map((item, index) => (
                <li key={item.href} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(item.href);
                    }}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.7,
                      ease: easeOutExpo,
                      delay: 0.06 * index,
                    }}
                    className="font-display-black block py-1 text-h2 leading-[1.05] text-cream"
                  >
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="gutter pb-10">
            <div className="border-t border-hairline-light pt-5">
              <p className="mono-meta text-cream/70">Contact</p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-2 block break-all text-[0.9375rem] text-cream"
              >
                {contact.email}
              </a>
              <a
                href={contact.phoneHref}
                className="mt-1 block text-[0.9375rem] text-cream/80"
              >
                {contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
