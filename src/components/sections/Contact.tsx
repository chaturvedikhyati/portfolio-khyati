import { Sparkle } from "@/components/icons/Sparkle";
import { GithubMark } from "@/components/icons/GithubMark";
import { LinkedinMark } from "@/components/icons/LinkedinMark";
import { ScrollCue } from "@/components/layout/ScrollCue";
import { Container } from "@/components/primitives/Container";
import { CopyEmail } from "@/components/sections/CopyEmail";
import { contact, copy, profile } from "@/content/site";

const rows = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, copy: true },
  { label: "Phone", value: contact.phoneDisplay, href: contact.phoneHref, copy: false },
  { label: "Resume", value: "View resume PDF", href: contact.resume, copy: false },
];

export function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative bg-ink pb-8 pt-24 text-cream md:pt-32">
      <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
        <ScrollCue label="Back to top" target="#top" direction="up" />
      </div>

      <Container>
        <div className="relative">
          <h2
            id="contact-title"
            className="font-display-black max-w-[12ch] text-[clamp(2.75rem,9vw,8rem)] leading-[0.9] tracking-[-0.03em] text-cream"
          >
            {copy.footerHeading}
          </h2>
        </div>

        <p className="mt-6 flex items-start gap-3 text-[0.9375rem] font-medium leading-relaxed text-cream/85">
          <span aria-hidden="true" className="dot-pulse mt-[0.45rem] block h-2 w-2 shrink-0 rounded-full bg-vermilion" />
          {profile.availability}
        </p>

        <div className="mt-12 border-b border-hairline-light">
          {rows.map((row) => (
            <div
              key={row.label}
              className="wipe group grid grid-cols-12 items-center gap-x-4 gap-y-2 border-t border-hairline-light px-1 py-5 md:py-6"
            >
              <span className="mono-meta col-span-12 text-cream/65 md:col-span-2">
                {row.label}
              </span>
              <a
                href={row.href}
                {...(/^https?:\/\//.test(row.href)
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="col-span-11 min-w-0 break-all font-display-bold text-[clamp(1.25rem,2.4vw,1.75rem)] leading-tight text-cream transition-colors group-hover:text-ink md:col-span-9"
              >
                {row.value}
                {/^https?:\/\//.test(row.href) ? (
                  <span className="sr-only">(opens in new tab)</span>
                ) : null}
              </a>
              {row.copy ? (
                <div className="col-span-1 justify-self-end">
                  <CopyEmail />
                </div>
              ) : (
                <span aria-hidden="true" className="col-span-1" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-hairline-light pt-7 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-2.5">
            <Sparkle size={12} className="text-vermilion" />
            <span className="font-display-bold text-[1.0625rem] leading-none text-cream">
              {profile.name}
            </span>
          </p>

          <div className="flex items-center gap-6">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-meta flex min-h-11 items-center gap-2 text-cream/70 underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              <GithubMark className="size-4" />
              GitHub
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-meta flex min-h-11 items-center gap-2 text-cream/70 underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              <LinkedinMark className="size-4" />
              LinkedIn
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>

          <p className="mono-meta text-cream/65">
            &copy; {new Date().getFullYear()} · Chennai, India
          </p>
        </div>
      </Container>
    </footer>
  );
}
