import { Artboard } from "@/components/ui/Artboard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { intro, workTypes } from "@/data/development";

export function Development() {
  return (
    <section id="development" className="shell py-16 sm:py-20">
      <SectionHeader number="01" label="Development" title={intro} />
      <div className="dot-grid mt-12 border border-line p-4 sm:p-8">
        <Reveal className="grid gap-8 lg:grid-cols-3 lg:gap-6">
          {workTypes.map((work) => (
            <Artboard key={work.title} {...work} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
