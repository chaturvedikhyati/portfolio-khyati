import { MonoTag } from "@/components/primitives/MonoTag";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionTitle } from "@/components/primitives/SectionTitle";
import { TimelineItem } from "@/components/primitives/TimelineItem";
import { education } from "@/content/site";

export function Education() {
  return (
    <div>
      <Reveal>
        <SectionTitle tone="amber" id="education-title">
          Education
        </SectionTitle>
      </Reveal>
      <div className="mt-9">
        <TimelineItem
          marker={education.marker}
          markerExtra={<MonoTag tone="cream">{education.tag}</MonoTag>}
          title={education.title}
          subtitle={education.subtitle}
          markerSize="large"
          last
        />
      </div>
    </div>
  );
}
