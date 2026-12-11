import { BrainCircuit, ChartLine, LayoutTemplate, Server } from "lucide-react";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionTitle } from "@/components/primitives/SectionTitle";
import { focusAreas } from "@/content/site";

const icons = {
  brain: BrainCircuit,
  server: Server,
  chart: ChartLine,
  layout: LayoutTemplate,
} as const;

export function FocusAreas() {
  return (
    <div>
      <Reveal>
        <SectionTitle id="focus-title" tone="ink" size="small">
          Focus Areas
        </SectionTitle>
      </Reveal>

      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
        {focusAreas.map((area) => {
          const Icon = icons[area.icon];
          return (
            <li key={area.label}>
              <div className="group flex flex-col items-center gap-3 text-center">
                <Icon
                  aria-hidden="true"
                  size={44}
                  strokeWidth={1.5}
                  className="text-amber transition-[transform,color] duration-[420ms] ease-out-expo group-hover:-rotate-6 group-hover:text-vermilion"
                />
                <p className="text-[0.9375rem] leading-tight text-ink">
                  <span className="block whitespace-nowrap">{area.lines[0]}</span>
                  <span className="block whitespace-nowrap">{area.lines[1]}</span>
                  <span className="sr-only"> — {area.label}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
