/** The machined baseplate at the bottom of every page. */
export function SiteFooter() {
  return (
    <footer className="border-t border-edge-line bg-surface-1">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-6 sm:px-6">
        <p className="tracking-label font-mono text-label text-ink-faint uppercase text-engraved">
          Emboss · Rev 1.0 · MIT
        </p>
        <p className="tracking-label font-mono text-label text-ink-faint uppercase">
          State is depth.
        </p>
      </div>
    </footer>
  );
}
