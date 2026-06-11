import type { Route } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { DemoLoader } from "@/components/docs/demo-loader";
import { LazyMount } from "@/components/docs/lazy-mount";
import { CopyButton } from "@/components/docs/copy-button";
import { categories, orderedComponents } from "@/content/manifest";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/registry/emboss/ui/button";

const SPAN: Record<"sm" | "md" | "lg", string> = {
  sm: "sm:col-span-6 lg:col-span-3",
  md: "sm:col-span-6 lg:col-span-6",
  lg: "sm:col-span-12 lg:col-span-6",
};

/** Every component, live on the bench, grouped into recessed category plates. */
export function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="tracking-label font-mono text-label text-ink-muted uppercase text-engraved">
          The full bench
        </p>
        <h2
          id="gallery-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-ink"
        >
          Every component. Live, in place.
        </h2>
        <p className="mt-3 text-ink-muted">
          Nothing below is a screenshot. Press, drag, type, and open everything
          — then install the ones you keep.
        </p>
      </div>

      <nav
        aria-label="Gallery categories"
        className="sticky top-16 z-20 mx-auto mt-8 flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-md bg-surface-2/90 p-1 shadow-emboss-1 backdrop-blur"
      >
        {categories.map((category) => (
          <a
            key={category.id}
            href={`#cat-${category.id}`}
            className="rounded-sm px-3 py-1 text-sm font-medium whitespace-nowrap text-ink-muted focus-ring transition-colors hover:text-ink"
          >
            {category.label}
          </a>
        ))}
      </nav>

      <div className="mt-10 flex flex-col gap-10">
        {categories.map((category, categoryIndex) => {
          const entries = orderedComponents
            .filter((entry) => entry.category === category.id)
            .sort((a, b) => a.gallery.order - b.gallery.order);
          if (entries.length === 0) return null;
          return (
            <div
              key={category.id}
              id={`cat-${category.id}`}
              className="scroll-mt-32 rounded-xl bg-surface-1 p-4 shadow-deboss-1 sm:p-6"
            >
              <div className="flex items-baseline justify-between gap-4 px-1 pb-4">
                <h3 className="tracking-label font-mono text-label text-ink-muted uppercase text-engraved">
                  {category.label}
                </h3>
                <p className="hidden text-sm text-ink-faint sm:block">
                  {category.blurb}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                {entries.map((entry) => {
                  const hero = entry.demos[0];
                  if (!hero) return null;
                  const demo = (
                    <div className="flex min-h-44 flex-1 items-center justify-center rounded-md bg-well p-5 shadow-deboss-1">
                      <DemoLoader id={`${entry.slug}/${hero.id}`} />
                    </div>
                  );
                  return (
                    <figure
                      key={entry.slug}
                      className={cn(
                        "group flex flex-col gap-2 rounded-lg bg-surface-2 p-3 shadow-emboss-1",
                        SPAN[entry.gallery.size],
                      )}
                    >
                      {categoryIndex === 0 ? (
                        demo
                      ) : (
                        <LazyMount minHeight={hero.stageMinHeight ?? 176}>
                          {demo}
                        </LazyMount>
                      )}
                      <figcaption className="flex items-center justify-between gap-2 px-1">
                        <Link
                          href={`/docs/components/${entry.slug}` as Route}
                          className="rounded-xs text-sm font-medium text-ink focus-ring hover:underline"
                        >
                          {entry.title}
                        </Link>
                        <span className="flex items-center opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
                          <CopyButton
                            text={`npx shadcn@latest add @emboss/${entry.slug}`}
                            label={`Copy install command for ${entry.title}`}
                          />
                          <Link
                            href={`/docs/components/${entry.slug}` as Route}
                            aria-label={`Open ${entry.title} docs`}
                            className={buttonVariants({
                              size: "icon-sm",
                              variant: "ghost",
                            })}
                          >
                            <ArrowUpRight />
                          </Link>
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
