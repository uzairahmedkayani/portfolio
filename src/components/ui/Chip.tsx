export function Chip({ children }: { children: string }) {
  return (
    <li className="cursor-text rounded-[2px] border border-line bg-surface-2 px-2 py-1 font-mono text-xs text-ink-2">
      {children}
    </li>
  );
}
