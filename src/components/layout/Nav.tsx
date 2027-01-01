"use client";

import { MobileMenu } from "@/components/layout/MobileMenu";
import { sections, site } from "@/data/site";
import { useActiveSection } from "@/lib/useActiveSection";

export function Nav() {
  const active = useActiveSection();

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-canvas">
      <div className="shell flex h-16 items-center justify-between xl:max-w-none xl:pl-7">
        <a href="#top" className="selectable flex min-h-11 items-center font-medium">
          {site.name}
        </a>
        <div className="flex items-center gap-8">
          <nav aria-label="Sections" className="hidden lg:block xl:hidden">
            <ul className="flex gap-6">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className="selectable flex min-h-11 items-center text-ink-2 aria-[current]:text-select aria-[current]:underline aria-[current]:underline-offset-4"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {site.resume && (
            <a href={site.resume} className="button selectable hidden lg:inline-flex">
              Résumé
            </a>
          )}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
