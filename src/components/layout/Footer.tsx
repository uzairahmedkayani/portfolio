import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <p className="shell py-8 font-mono text-xs text-ink-2">
        {site.name} · {site.location}
      </p>
    </footer>
  );
}
