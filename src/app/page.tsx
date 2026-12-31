export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-24">
      <p className="font-mono text-sm text-ink-2">
        uzair-ahmed-kayani@2.0.0 <span className="text-added">latest</span>
      </p>
      <h1 className="mt-6 font-display text-6xl leading-none">
        Release notes are <em>on the way.</em>
      </h1>
      <p className="mt-6 max-w-prose text-ink-2">
        Sections live in <code className="font-mono text-sm">src/components/sections</code> and
        get composed here once they exist.
      </p>
    </main>
  );
}
