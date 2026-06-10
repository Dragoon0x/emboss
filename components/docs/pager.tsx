import Link from "next/link";
import type { Route } from "next";
import { flatNav } from "@/content/manifest";

/** Previous/next plates derived from the flattened docs navigation. */
export function Pager({ currentHref }: { currentHref: string }) {
  const index = flatNav.findIndex((item) => item.href === currentHref);
  const previous = index > 0 ? flatNav[index - 1] : undefined;
  const next =
    index >= 0 && index < flatNav.length - 1 ? flatNav[index + 1] : undefined;

  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Docs pagination"
      className="mt-12 grid gap-3 border-t border-edge-line pt-6 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          href={previous.href as Route}
          className="group rounded-md bg-surface-1 px-4 py-3 shadow-flush focus-ring transition-shadow hover:shadow-emboss-1"
        >
          <span className="tracking-label font-mono text-label text-ink-faint uppercase text-engraved">
            Previous
          </span>
          <span className="mt-1 block text-sm font-medium text-ink">
            ← {previous.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden />
      )}
      {next ? (
        <Link
          href={next.href as Route}
          className="group rounded-md bg-surface-1 px-4 py-3 text-right shadow-flush focus-ring transition-shadow hover:shadow-emboss-1"
        >
          <span className="tracking-label font-mono text-label text-ink-faint uppercase text-engraved">
            Next
          </span>
          <span className="mt-1 block text-sm font-medium text-ink">
            {next.title} →
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
