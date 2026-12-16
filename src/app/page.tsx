import { Container } from "@/components/primitives/Container";
import { PortraitFrame } from "@/components/portrait/PortraitFrame";
import { portraitExists } from "@/components/portrait/portrait-exists";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { FocusAreas } from "@/components/sections/FocusAreas";
import { Hero } from "@/components/sections/Hero";
import { Resume } from "@/components/sections/Resume";
import { Toolbox } from "@/components/sections/Toolbox";
import { Work } from "@/components/sections/Work";
import { jsonLd } from "@/content/site";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero
        portrait={
          <PortraitFrame variant="hero" exists={portraitExists} priority />
        }
      />

      <About
        portrait={<PortraitFrame variant="about" exists={portraitExists} />}
      />

      <Resume />

      <section
        aria-label="Achievements, certifications, tools and focus areas"
        className="relative bg-cream pb-24 pt-20 text-ink md:pb-28 lg:pt-[300px]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Achievements />
              <div className="mt-14">
                <Certifications />
              </div>
            </div>
            <div className="space-y-14 lg:col-span-5 lg:col-start-8">
              <Toolbox />
              <FocusAreas />
            </div>
          </div>
        </Container>
      </section>

      <Work />

      <Contact />
    </>
  );
}
