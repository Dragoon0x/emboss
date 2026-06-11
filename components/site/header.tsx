import Link from "next/link";
import { CommandMenu } from "./command-menu";
import { SchemeToggle } from "./scheme-toggle";

/** The persistent machined bar across the top of every page. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-edge-line bg-surface-0/85 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="rounded-xs text-sm font-semibold tracking-[0.18em] text-ink focus-ring text-engraved"
        >
          EMBOSS
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          <Link
            href="/docs"
            className="rounded-sm px-3 py-1.5 text-sm font-medium text-ink-muted focus-ring transition-colors hover:text-ink"
          >
            Docs
          </Link>
          <Link
            href="/#gallery"
            className="rounded-sm px-3 py-1.5 text-sm font-medium text-ink-muted focus-ring transition-colors hover:text-ink"
          >
            Components
          </Link>
          <CommandMenu />
          <SchemeToggle className="ms-2" />
        </nav>
      </div>
    </header>
  );
}
