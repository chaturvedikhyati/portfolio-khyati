import { Container } from "@/components/primitives/Container";
import { OutlineStack } from "@/components/primitives/OutlineStack";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";

export function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="education-title"
      className="relative bg-forest pb-20 pt-24 text-cream md:pt-28 lg:pb-0 lg:pt-[170px]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:-mb-[190px] lg:grid-cols-12 lg:gap-y-0">
          <div className="lg:col-span-6">
            <Education />
            <div className="relative z-30 mt-14 lg:mt-16">
              <Experience />
            </div>
          </div>
          <div className="relative lg:col-span-5 lg:col-start-8 lg:pt-[250px]">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-full left-0 mb-4 hidden lg:block"
              >
                <OutlineStack
                  word="RESUME"
                  lines={2}
                  size="clamp(2.75rem, 5.6vw, 5.25rem)"
                  strokeWidth={1.2}
                />
              </div>
              <Skills />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
