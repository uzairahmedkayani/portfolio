type Props = { number: string; label: string; title: string };

export function SectionHeader({ number, label, title }: Props) {
  return (
    <header>
      <p className="border-b border-line pb-3 font-mono text-sm text-ink-2">
        {number} — {label}
      </p>
      <h2 className="mt-8 max-w-2xl text-3xl font-medium tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
    </header>
  );
}
