import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
  icon?: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

/** Nav CTA: amber pill, ink text, hard offset shadow on hover. */
export function Button({ children, href, className, icon, ...rest }: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-amber px-5 py-2.5 text-[0.875rem] font-semibold text-ink transition-[transform,box-shadow] duration-[180ms] ease-out-expo hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--color-ink)] active:translate-x-0 active:translate-y-0 active:shadow-none",
    className,
  );

  if (!href) {
    return <span className={classes}>{children}</span>;
  }

  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {icon}
      {children}
      {external ? <span className="sr-only">(opens in new tab)</span> : null}
    </a>
  );
}
