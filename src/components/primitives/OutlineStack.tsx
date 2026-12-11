import { cn } from "@/lib/cn";

type OutlineStackProps = {
  /** The intact word. Every line renders all of it; only the visible width is cropped. */
  word: string;
  /**
   * Visible fraction of the word on each line, 0-1. Lines share one left edge so
   * the stack reads as a poster: the word runs on, cut at different points.
   */
  cuts?: readonly number[];
  /** Number of identical lines when `cuts` is not given. */
  lines?: number;
  className?: string;
  strokeWidth?: number;
  size?: string;
  condensed?: number;
};

/**
 * Decorative outline echo of a display word. The full word is rendered on every
 * line and clipped by width, so nothing is ever half-spelled. aria-hidden.
 */
export function OutlineStack({
  word,
  cuts,
  lines = 1,
  className,
  strokeWidth = 1.5,
  size = "var(--text-mega)",
  condensed = 0.82,
}: OutlineStackProps) {
  const rows = cuts ?? Array.from({ length: Math.max(lines, 1) }, () => 1);

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      style={{ fontSize: size }}
    >
      {rows.map((cut, index) => {
        const visible = Math.min(Math.max(cut, 0.04), 1);

        return (
          <div
            key={index}
            className="w-max origin-left"
            style={{
              transform: `scaleX(${condensed})`,
              clipPath:
                visible < 1
                  ? `inset(0 ${(1 - visible) * 100}% 0 0)`
                  : undefined,
            }}
          >
            <span
              className="block w-max whitespace-nowrap uppercase text-outline-amber"
              style={{
                fontFamily: "var(--font-outline)",
                lineHeight: 0.84,
                WebkitTextStrokeWidth: `${strokeWidth}px`,
              }}
            >
              {word}
            </span>
          </div>
        );
      })}
    </div>
  );
}
