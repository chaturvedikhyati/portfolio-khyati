import { cn } from "@/lib/cn";

type MonogramProps = {
  size?: number;
  className?: string;
  label?: string;
};

/**
 * "KC" monogram used for the favicon, the portrait fallback and the footer mark.
 * Cream letters on forest, square corners.
 */
export function Monogram({ size = 96, className, label }: MonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      className={cn("shrink-0", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <rect width="96" height="96" fill="var(--color-forest)" />
      <text
        x="48"
        y="49"
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--color-cream)"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="42"
        letterSpacing="-1.5"
      >
        KC
      </text>
    </svg>
  );
}
