import { Reveal } from "@/components/primitives/Reveal";
import { SectionTitle } from "@/components/primitives/SectionTitle";
import { tools } from "@/content/site";

export function Toolbox() {
  return (
    <div>
      <Reveal>
        <SectionTitle id="tools-title" tone="ink" size="small">
          Tools &amp; Deployment
        </SectionTitle>
      </Reveal>

      <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3">
        {tools.map((tool) => (
          <li key={tool.name}>
            <p className="font-display-bold text-[1.375rem] leading-tight text-ink">
              {tool.name}
            </p>
            <p className="mt-1 text-[0.9375rem] leading-snug text-ink-soft">
              {tool.category}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
