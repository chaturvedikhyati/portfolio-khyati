import type { ReactNode } from "react";
import { Sparkle } from "@/components/icons/Sparkle";
import { cn } from "@/lib/cn";

type Tone = "light" | "dark" | "amber";

type TimelineItemProps = {
  marker: string;
  title: string;
  subtitle: ReactNode;
  body?: ReactNode;
  tone?: Tone;
  className?: string;
  markerExtra?: ReactNode;
  last?: boolean;
  markerSize?: "default" | "large";
};

const toneStyles: Record<
  Tone,
  { text: string; muted: string; sparkle: string; line: string }
> = {
  light: {
    text: "text-cream",
    muted: "text-cream/75",
    sparkle: "text-vermilion",
    line: "bg-hairline-light",
  },
  dark: {
    text: "text-ink",
    muted: "text-ink-soft",
    sparkle: "text-vermilion",
    line: "bg-hairline",
  },
  amber: {
    text: "text-ink",
    muted: "text-ink/75",
    sparkle: "text-ink",
    line: "bg-ink/20",
  },
};

/** Sparkle-marked timeline entry with a connecting hairline, as in the reference. */
export function TimelineItem({
  marker,
  title,
  subtitle,
  body,
  tone = "light",
  className,
  markerExtra,
  last = false,
  markerSize = "default",
}: TimelineItemProps) {
  const styles = toneStyles[tone];

  return (
    <div
      className={cn(
        "grid grid-cols-[2.75rem_1fr] gap-x-4 sm:grid-cols-[3.5rem_1fr] sm:gap-x-5",
        className,
      )}
    >
      <div className="flex flex-col items-center">
        <Sparkle
          size={markerSize === "large" ? 22 : 18}
          className={cn("mt-1", styles.sparkle)}
        />
        {!last ? (
          <span aria-hidden="true" className={cn("mt-3 w-px flex-1", styles.line)} />
        ) : null}
      </div>
      <div className={cn("pb-9", last && "pb-0")}>
        <div className="flex flex-wrap items-center gap-3">
          <p
            className={cn(
              "font-display-bold leading-none",
              markerSize === "large"
                ? "text-[1.6rem]"
                : "text-[length:var(--text-h3)]",
              styles.text,
            )}
          >
            {marker}
          </p>
          {markerExtra}
        </div>
        <p className={cn("mt-3 text-[1.0625rem] font-medium leading-snug", styles.text)}>
          {title}
        </p>
        <div className={cn("mt-2 text-[0.9375rem] leading-relaxed", styles.muted)}>
          {subtitle}
        </div>
        {body ? <div className="mt-3">{body}</div> : null}
      </div>
    </div>
  );
}
