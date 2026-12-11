import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

export function ExternalLink({ href, children, className, ...rest }: ExternalLinkProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium underline decoration-from-font underline-offset-4 transition-colors hover:decoration-2",
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        size={16}
        strokeWidth={1.75}
        className="transition-transform duration-[180ms] ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
      {external ? <span className="sr-only">(opens in new tab)</span> : null}
    </a>
  );
}
