import { Sparkle } from "@/components/icons/Sparkle";
import { ExternalLink } from "@/components/primitives/ExternalLink";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionTitle } from "@/components/primitives/SectionTitle";
import { certifications } from "@/content/site";

export function Certifications() {
  return (
    <div>
      <Reveal>
        <SectionTitle id="certifications-title" tone="ink" size="small">
          Certifications
        </SectionTitle>
      </Reveal>

      <ul className="mt-6 border-t border-hairline">
        {certifications.map((cert) => (
          <li key={cert.title} className="border-b border-hairline">
            <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
              <div className="flex items-start gap-3">
                <Sparkle
                  size={14}
                  className="mt-[0.4rem] shrink-0 text-vermilion"
                />
                <div>
                  <p className="font-display-bold text-[1.1875rem] leading-snug text-ink">
                    {cert.title}
                  </p>
                  <p className="mono-meta mt-1.5 text-ink-soft">
                    {cert.issuer}
                    {cert.date ? <span> · {cert.date}</span> : null}
                  </p>
                </div>
              </div>
              <ExternalLink href={cert.href} className="ml-6 shrink-0 text-ink sm:ml-0">
                Certificate
                <span className="sr-only"> for {cert.title}</span>
              </ExternalLink>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
