import { ArrowUpRight } from "lucide-react";
import { Sparkle } from "@/components/icons/Sparkle";
import { Pill } from "@/components/primitives/Pill";
import { SectionTitle } from "@/components/primitives/SectionTitle";
import { experience } from "@/content/site";

function Highlight({ text }: { text: string }) {
  const [before, after] = text.split(experience.metric);
  if (after === undefined) {
    return <span>{text}</span>;
  }
  return (
    <>
      {before}
      <strong className="font-display-black text-[1.5rem] font-normal leading-none">
        {experience.metric}
      </strong>
      {after}
    </>
  );
}

export function Experience() {
  return (
    <article className="relative z-30 bg-amber p-6 text-ink md:p-8 lg:p-9">
      <SectionTitle tone="ink">Experience</SectionTitle>

      <div className="mt-7 grid grid-cols-[2.75rem_1fr] gap-x-4">
        <div className="flex flex-col items-center">
          <Sparkle size={18} className="mt-1.5 text-ink" />
          <span aria-hidden="true" className="mt-3 w-px flex-1 bg-ink/20" />
        </div>

        <div>
          <p className="font-display-bold text-[1.75rem] leading-none">{experience.year}</p>
          <p className="mt-3 text-[1.0625rem] font-medium leading-snug">
            {experience.role}
          </p>
          <p className="mt-1.5 text-[0.9375rem] leading-snug text-ink/75">
            {experience.company}
          </p>
          <p className="mono-meta mt-2 text-ink/70">{experience.duration}</p>
          <p className="mt-4 text-[0.9375rem] font-semibold leading-snug">
            {experience.project}
          </p>

          <ul className="mt-4 space-y-2.5">
            {experience.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-ink/85"
              >
                <Sparkle size={9} className="mt-2 shrink-0 text-ink" />
                <span>
                  <Highlight text={highlight} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap gap-2.5 pl-[3.75rem] max-sm:pl-0">
        {experience.credentials.map((credential) => (
          <Pill
            key={credential.label}
            variant="ink"
            href={credential.href}
            className="gap-2.5 px-4 py-2.5 text-[0.8125rem] hover:text-amber"
            icon={<ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />}
          >
            {credential.label}
          </Pill>
        ))}
      </div>
    </article>
  );
}
