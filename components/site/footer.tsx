import Link from "next/link";

const COLUMNS = [
  {
    title: "Library",
    links: [
      { label: "Components", href: "/#gallery" },
      { label: "Docs", href: "/docs" },
      { label: "Theming", href: "/docs/theming" },
      { label: "Depth & Light", href: "/docs/depth" },
    ],
  },
  {
    title: "Registry",
    links: [
      { label: "Install guide", href: "/docs/installation" },
      { label: "Registry index", href: "/r/registry.json" },
      { label: "llms.txt", href: "/llms.txt" },
      { label: "llms-full.txt", href: "/llms-full.txt" },
    ],
  },
] as const;

/** The machined baseplate at the bottom of every page. */
export function SiteFooter() {
  return (
    <footer className="border-t border-edge-line bg-surface-1">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-[1.2fr_1fr_1fr] sm:px-6">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-sm font-semibold tracking-[0.18em] text-ink text-engraved">
            EMBOSS
          </p>
          <p className="max-w-xs text-sm text-ink-muted">
            State is depth. A tactile component library, machined for the web.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="tracking-label pb-3 font-mono text-label text-ink-faint uppercase text-engraved">
              {column.title}
            </p>
            <ul className="flex flex-col gap-2">
              {column.links.map((link) =>
                link.href.startsWith("/docs") || link.href.startsWith("/#") ? (
                  <li key={link.label}>
                    <Link
                      href={link.href as never}
                      className="rounded-xs text-sm text-ink-muted focus-ring transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ) : (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="rounded-xs text-sm text-ink-muted focus-ring transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-edge-line">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 sm:px-6">
          <p className="tracking-label font-mono text-label text-ink-faint uppercase text-engraved">
            Emboss · Rev 1.0 · MIT
          </p>
          <p className="tracking-label font-mono text-label text-ink-faint uppercase">
            Builder, designer &amp; maker —{" "}
            <a
              href="https://x.com/0xDragoonLab"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xs text-ink-muted focus-ring transition-colors hover:text-ink"
            >
              0xDragoon
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
