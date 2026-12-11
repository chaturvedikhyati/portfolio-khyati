import { FileText, Mail, MapPin, Phone, Search } from "lucide-react";
import type { ReactNode } from "react";
import { ExternalLink } from "@/components/primitives/ExternalLink";
import { Button } from "@/components/primitives/Button";
import { Container } from "@/components/primitives/Container";
import { LineReveal } from "@/components/primitives/LineReveal";
import { Parallax } from "@/components/primitives/Parallax";
import { Pill } from "@/components/primitives/Pill";
import { Reveal } from "@/components/primitives/Reveal";
import { contact, profile } from "@/content/site";

const contactRows = [
  { icon: MapPin, text: profile.location },
  { icon: Mail, text: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, text: contact.phoneDisplay, href: contact.phoneHref },
];

export function About({ portrait }: { portrait: ReactNode }) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative bg-cream pb-20 pt-[104px] text-ink md:pt-[140px] lg:pb-0 lg:pt-[164px]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-12 lg:gap-x-8">
          {/* copy */}
          <div className="lg:col-span-6 lg:pt-6">
            <h2
              id="about-title"
              aria-label="Hello, I'm Khyati."
              className="font-display-black text-hero leading-[0.95] text-ink"
            >
              <LineReveal
                lines={profile.aboutHeading}
                lineClassName="pb-[0.04em]"
                ariaHidden
              />
            </h2>

            <Reveal delay={0.1}>
              <p className="copy-justify mt-8 max-w-[40ch] text-body-lg leading-[1.6] text-ink-soft">
                {profile.aboutParagraph}
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-8 max-w-[34rem]">
              <Pill
                variant="vermilion"
                href={contact.linkedin}
                icon={<Search size={18} strokeWidth={1.75} aria-hidden="true" />}
                className="group h-[52px] w-full justify-center text-[0.9375rem] font-medium transition-transform duration-[180ms] ease-out-expo hover:translate-x-0.5"
              >
                {profile.linkedinDisplay}
              </Pill>
            </Reveal>

            <Reveal delay={0.24} className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button
                href={contact.resume}
                icon={<FileText size={16} strokeWidth={1.75} aria-hidden="true" />}
              >
                Download resume
              </Button>
              <ExternalLink
                href={contact.github}
                className="text-ink underline decoration-ink/30"
              >
                github.com/chaturvedikhyati
              </ExternalLink>
            </Reveal>
          </div>

          {/* portrait, pills, contact card */}
          <div className="relative lg:col-span-5 lg:col-start-8">
            <div className="relative">
              <Parallax range={10} className="relative">
                {portrait}
              </Parallax>

              <div className="pointer-events-none absolute left-[-4%] top-[54%] z-20 hidden sm:block lg:left-[-14%]">
                <Parallax range={12}>
                  <Pill variant="amber" className="shadow-[4px_4px_0_var(--color-ink)]">
                    {profile.shortLocation}
                  </Pill>
                </Parallax>
              </div>

              <div className="pointer-events-none absolute right-[-3%] top-[70%] z-20 hidden sm:block lg:right-[-8%]">
                <Parallax range={9}>
                  <Pill variant="amber" className="shadow-[4px_4px_0_var(--color-ink)]">
                    {profile.availabilityShort}
                  </Pill>
                </Parallax>
              </div>

              {/* mobile pills sit inside the frame */}
              <div className="mt-4 flex flex-wrap gap-2 sm:hidden">
                <Pill variant="amber" className="px-4 py-2 text-[0.8125rem]">
                  {profile.shortLocation}
                </Pill>
                <Pill variant="amber" className="px-4 py-2 text-[0.8125rem]">
                  {profile.availabilityShort}
                </Pill>
              </div>
            </div>

            <div className="relative z-30 mt-10 lg:-mb-[190px] lg:mt-8">
              <div className="relative z-10 bg-ink px-6 py-7 text-cream md:px-8 md:py-8">
                <h3 className="font-display-black text-[2.25rem] leading-none text-cream">
                  Contact
                </h3>
                <ul className="mt-6 space-y-3.5">
                  {contactRows.map(({ icon: Icon, text, href }) => (
                    <li key={text} className="flex items-start gap-3">
                      <Icon
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-amber"
                      />
                      {href ? (
                        <a
                          href={href}
                          className="break-all text-[0.9375rem] font-medium leading-snug text-cream underline-offset-4 hover:underline"
                        >
                          {text}
                        </a>
                      ) : (
                        <span className="text-[0.9375rem] font-medium leading-snug text-cream">
                          {text}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
