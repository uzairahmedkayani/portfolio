import { site } from "@/data/site";

export function Hero() {
  return (
    <section id="top" className="shell flex min-h-[75svh] flex-col justify-center py-20">
      <h1 className="text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.02] font-medium tracking-tighter text-balance">
        {site.name}
        <span className="mt-4 block text-[0.45em] leading-tight tracking-tight text-ink-2">
          {site.title}
        </span>
      </h1>
      <p className="mt-10 max-w-xl text-xl text-balance sm:text-2xl">{site.headline}</p>
      <p className="mt-4 max-w-xl text-ink-2">{site.supporting}</p>

      <div className="mt-10 flex flex-wrap gap-3">
        {site.email && (
          <a href={`mailto:${site.email}`} className="button button-primary selectable">
            Email me
          </a>
        )}
        <a href="#development" className="button selectable">
          See what I do
        </a>
        {site.resume && (
          <a href={site.resume} className="button selectable">
            Résumé
          </a>
        )}
      </div>

      <dl className="mt-14 flex flex-wrap gap-x-12 gap-y-4 font-mono text-sm">
        <div>
          <dt className="text-ink-2">Location</dt>
          <dd className="mt-1">{site.location}</dd>
        </div>
        {site.availability && (
          <div>
            <dt className="text-ink-2">Availability</dt>
            <dd className="mt-1">{site.availability}</dd>
          </div>
        )}
      </dl>
    </section>
  );
}
