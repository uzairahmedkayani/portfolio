"use client";

import { useRef } from "react";
import { sections, site } from "@/data/site";

export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="button selectable lg:hidden"
      >
        Menu
      </button>
      <dialog ref={dialog} aria-label="Menu" className="menu">
        <div className="flex h-16 items-center justify-between">
          <span className="font-medium">{site.name}</span>
          <button type="button" onClick={close} className="button selectable">
            Close
          </button>
        </div>
        <nav aria-label="Menu" className="mt-12">
          <ul className="space-y-4">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={close}
                  className="selectable inline-block py-1 text-4xl font-medium tracking-tight"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex flex-wrap gap-3 pt-12">
          {site.email && (
            <a href={`mailto:${site.email}`} className="button selectable">
              Email me
            </a>
          )}
          {site.resume && (
            <a href={site.resume} className="button selectable">
              Résumé
            </a>
          )}
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="button selectable"
          >
            LinkedIn
          </a>
        </div>
      </dialog>
    </>
  );
}
