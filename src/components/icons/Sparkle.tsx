import { cn } from "@/lib/cn";

type SparkleProps = {
  size?: number;
  className?: string;
  rotate?: number;
};

/** Four-point sparkle with concave sides. Decorative by default. */
export function Sparkle({ size = 24, className, rotate = 0 }: SparkleProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={cn("shrink-0", className)}
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      <path
        d="M12 0 C12.9 7.2 16.8 11.1 24 12 C16.8 12.9 12.9 16.8 12 24 C11.1 16.8 7.2 12.9 0 12 C7.2 11.1 11.1 7.2 12 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}
