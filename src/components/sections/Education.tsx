import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certificates, degree } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="shell py-16 sm:py-20">
      <SectionHeader number="02" label="Education" title="Education and certifications" />
      <Reveal className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="text-2xl font-medium tracking-tight">{degree.name}</h3>
          <p className="mt-2 text-ink-2">{degree.school}</p>
          <p className="mt-4 font-mono text-sm">{degree.result}</p>
        </div>
        <div className="lg:col-span-5">
          <h3 className="font-mono text-sm text-ink-2">Certifications</h3>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {certificates.map(({ name, issuer, year, url }) => (
              <li key={name} className="py-4">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="selectable inline-flex min-h-11 items-center text-select underline underline-offset-4"
                  >
                    {name}
                  </a>
                ) : (
                  <p>{name}</p>
                )}
                <p className="mt-1 font-mono text-sm text-ink-2">
                  {issuer}
                  {year && (
                    <>
                      {" · "}
                      <time dateTime={year}>{year}</time>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
