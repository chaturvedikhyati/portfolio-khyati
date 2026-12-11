import { cn } from "@/lib/cn";

export function MonoTag({
  children,
  className,
  tone = "ink",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "ink" | "cream";
}) {
  return (
    <span
      className={cn(
        "mono-meta inline-flex items-center border px-2 py-1 leading-none",
        tone === "cream"
          ? "border-cream/40 text-cream/85"
          : "border-ink/25 text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}
