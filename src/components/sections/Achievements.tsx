import { Reveal } from "@/components/primitives/Reveal";
import { SectionTitle } from "@/components/primitives/SectionTitle";
import { TimelineItem } from "@/components/primitives/TimelineItem";
import { achievements } from "@/content/site";

export function Achievements() {
  return (
    <div>
      <Reveal>
        <SectionTitle id="achievements-title" tone="ink">
          Achievements
        </SectionTitle>
        <p className="mono-meta mt-3 text-ink-soft">& Leadership</p>
      </Reveal>

      <div className="mt-8">
        {achievements.map((entry, index) => (
          <TimelineItem
            key={entry.title}
            tone="dark"
            marker={entry.marker}
            title={entry.title}
            subtitle={entry.subtitle}
            last={index === achievements.length - 1}
          />
        ))}
      </div>
    </div>
  );
}
