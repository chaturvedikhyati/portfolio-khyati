import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionTitleProps = {
  children: ReactNode;
  tone?: "amber" | "ink" | "cream";
  className?: string;
  id?: string;
  as?: "h2" | "h3";
  size?: "default" | "small";
};

const tones = {
  amber: "text-amber",
  ink: "text-ink",
  cream: "text-cream",
};

export function SectionTitle({
  children,
  tone = "ink",
  className,
  id,
  as: As = "h2",
  size = "default",
}: SectionTitleProps) {
  return (
    <As
      id={id}
      className={cn(
        "font-display-black leading-[1]",
        size === "default"
          ? "text-[length:var(--text-h2)]"
          : "text-[length:clamp(1.75rem,3.6vw,2.75rem)]",
        tones[tone],
        className,
      )}
    >
      {children}
    </As>
  );
}
