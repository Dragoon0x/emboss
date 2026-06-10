import { LightPad } from "@/components/site/light/light-pad";
import { SchemeToggle } from "@/components/site/scheme-toggle";

const swatches = [
  { label: "embossed", className: "bg-surface-2 shadow-emboss-1" },
  { label: "flush", className: "bg-surface-1 shadow-flush" },
  { label: "debossed", className: "bg-well shadow-deboss-1" },
  { label: "floating", className: "bg-surface-3 shadow-float-1" },
] as const;

export default function Home() {
  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center gap-14 px-8 py-16">
      <header className="flex flex-col items-center gap-3 text-center">
        <p className="tracking-label font-mono text-label text-ink-muted uppercase text-engraved">
          A tactile React component library
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-ink">
          State is depth.
        </h1>
        <p className="max-w-md text-ink-muted">
          Pressed things depress. Active things rise. Every shadow on this page
          is cast by one movable light.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
        {swatches.map((swatch) => (
          <figure
            key={swatch.label}
            className="flex flex-col items-center gap-3"
          >
            <div
              className={`size-24 rounded-md transition-shadow ${swatch.className}`}
            />
            <figcaption className="tracking-label font-mono text-label text-ink-faint uppercase">
              {swatch.label}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="flex items-center gap-8">
        <figure className="flex flex-col items-center gap-3">
          <LightPad />
          <figcaption className="tracking-label font-mono text-label text-ink-faint uppercase">
            drag the light
          </figcaption>
        </figure>
        <SchemeToggle />
      </div>
    </main>
  );
}
