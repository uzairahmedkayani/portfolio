"use client";

import { sections } from "@/data/site";
import { useActiveSection } from "@/lib/useActiveSection";

export function LayersRail() {
  const active = useActiveSection();

  return (
    <nav
      aria-label="Sections"
      className="fixed top-16 bottom-0 left-0 hidden w-56 border-r border-line px-4 py-8 xl:block"
    >
      <p aria-hidden="true" className="px-3 font-mono text-xs text-ink-2">
        Layers
      </p>
      <ul className="mt-3 space-y-1">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="selectable group flex min-h-11 items-center gap-3 px-3 text-sm text-ink-2 aria-[current]:text-select"
            >
              <span
                aria-hidden="true"
                className="size-2.5 border border-current group-aria-[current]:bg-current"
              />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
