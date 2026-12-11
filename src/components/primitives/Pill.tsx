import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "amber" | "ink" | "vermilion" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full transition-[transform,background-color,color,box-shadow] duration-[180ms] ease-out-expo";

const variants: Record<Variant, string> = {
  amber:
    "bg-amber text-ink px-6 py-3 text-[0.9375rem] font-medium hover:-translate-y-0.5",
  ink: "bg-ink text-cream px-5 py-2.5 text-[0.875rem] font-medium hover:-translate-y-0.5",
  vermilion: "bg-vermilion text-ink px-5 py-3 text-[0.9375rem] font-medium",
  outline:
    "border border-current px-4 py-2 text-[0.8125rem] font-medium hover:bg-cream hover:text-ink",
};

type PillProps = {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  className?: string;
  icon?: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

export function Pill({
  children,
  variant = "amber",
  href,
  className,
  icon,
  ...rest
}: PillProps) {
  const content = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );

  if (href) {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={cn(base, variants[variant], className)}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...rest}
      >
        {content}
        {external ? <span className="sr-only">(opens in new tab)</span> : null}
      </a>
    );
  }

  return (
    <span className={cn(base, variants[variant], className)}>{content}</span>
  );
}
