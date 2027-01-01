import { Chip } from "@/components/ui/Chip";
import type { WorkType } from "@/types/content";

export function Artboard({ label, title, copy, tools }: WorkType) {
  return (
    <article className="flex flex-col">
      <p aria-hidden="true" className="mb-2 font-mono text-xs text-ink-2">
        {label}
      </p>
      <div className="flex grow flex-col border border-line bg-surface p-6">
        <h3 className="text-xl font-medium tracking-tight">{title}</h3>
        <p className="mt-3 mb-8 text-ink-2">{copy}</p>
        <ul aria-label="Tools" className="mt-auto flex flex-wrap gap-2">
          {tools.map((tool) => (
            <Chip key={tool}>{tool}</Chip>
          ))}
        </ul>
      </div>
    </article>
  );
}
