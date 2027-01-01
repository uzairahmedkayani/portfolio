import { CopyEmail } from "@/components/ui/CopyEmail";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" className="shell py-16 sm:py-20">
      <SectionHeader number="03" label="Contact" title="Get in touch" />

      {site.email && (
        <div className="mt-10">
          <p className="text-xl break-words select-all sm:text-2xl">{site.email}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${site.email}`} className="button button-primary selectable">
              Email me
            </a>
            <CopyEmail email={site.email} />
          </div>
        </div>
      )}

      <ul className="mt-10 flex flex-wrap gap-3">
        <li>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="button selectable"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="button selectable"
          >
            GitHub
          </a>
        </li>
        {site.resume && (
          <li>
            <a href={site.resume} className="button selectable">
              Résumé
            </a>
          </li>
        )}
      </ul>
      <p className="mt-10 font-mono text-sm text-ink-2">
        {site.location} ({site.timeZone})
      </p>
    </section>
  );
}
