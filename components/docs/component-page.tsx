import type { Route } from "next";
import Link from "next/link";
import { categories, componentBySlug } from "@/content/manifest";
import type { ComponentEntry } from "@/content/types";
import { readSource } from "@/lib/read-source";
import { ApiSectionTable, KeyboardTable } from "./api-tables";
import { CodeBlock } from "./code-block";
import { CopyButton } from "./copy-button";
import { DemoLoader } from "./demo-loader";
import { DemoStage } from "./demo-stage";
import { DepsCommand } from "./deps-command";
import { InstallBlock } from "./install-block";
import { LazyMount } from "./lazy-mount";
import { Pager } from "./pager";

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 text-xl font-semibold tracking-tight text-ink"
    >
      {children}
    </h2>
  );
}

function basename(filePath: string) {
  return filePath.split("/").at(-1) ?? filePath;
}

/** The single template behind every /docs/components/[slug] page. */
export async function ComponentPage({ entry }: { entry: ComponentEntry }) {
  const category = categories.find((c) => c.id === entry.category);
  const [hero, ...examples] = entry.demos;
  const usagePath = `demos/${entry.slug}/usage.tsx`;
  const usageCode = await readSource(usagePath);
  const sources = await Promise.all(
    entry.registryFiles.map(async (file) => ({
      file,
      code: await readSource(file),
    })),
  );
  const exampleSources = await Promise.all(
    examples.map(async (demo) => ({
      demo,
      code: await readSource(demo.file),
    })),
  );
  const installName = `@emboss/${entry.slug}`;

  return (
    <article className="flex max-w-3xl flex-col gap-10">
      <header className="flex flex-col gap-3">
        <nav aria-label="Breadcrumb">
          <ol className="tracking-label flex items-center gap-1.5 font-mono text-label text-ink-faint uppercase">
            <li>
              <Link
                href="/docs"
                className="rounded-xs focus-ring hover:text-ink"
              >
                Docs
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>{category?.label}</li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink-muted">
              {entry.title}
            </li>
          </ol>
        </nav>
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          {entry.title}
        </h1>
        <p className="text-ink-muted">{entry.description}</p>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-sm bg-surface-1 py-1 ps-2.5 pe-0.5 font-mono text-xs text-ink-muted shadow-flush">
            {installName}
            <CopyButton
              text={`npx shadcn@latest add ${installName}`}
              label={`Copy install command for ${entry.title}`}
            />
          </span>
        </div>
      </header>

      {hero ? (
        <DemoStage minHeight={hero.stageMinHeight}>
          <DemoLoader id={`${entry.slug}/${hero.id}`} />
        </DemoStage>
      ) : null}

      <section className="flex flex-col gap-4">
        <SectionHeading id="installation">Installation</SectionHeading>
        <InstallBlock
          slug={entry.slug}
          manual={
            <ol className="flex list-decimal flex-col gap-4 ps-5 text-sm text-ink-muted">
              {entry.dependencies?.length ? (
                <li className="flex flex-col gap-2">
                  <span>Install the dependencies.</span>
                  <DepsCommand deps={entry.dependencies} />
                </li>
              ) : null}
              <li className="flex flex-col gap-2">
                <span>
                  Copy the source below into{" "}
                  <code className="font-mono text-ink">
                    components/ui/{basename(entry.registryFiles[0] ?? "")}
                  </code>
                  .
                </span>
              </li>
              <li>
                Make sure the design tokens are in your stylesheet — see{" "}
                <Link
                  href="/docs/theming"
                  className="rounded-xs text-ink underline underline-offset-4 focus-ring"
                >
                  Theming
                </Link>
                .
              </li>
            </ol>
          }
        />
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading id="usage">Usage</SectionHeading>
        <CodeBlock code={usageCode} filename="example.tsx" />
      </section>

      {exampleSources.length > 0 ? (
        <section className="flex flex-col gap-8">
          <SectionHeading id="examples">Examples</SectionHeading>
          {exampleSources.map(({ demo, code }) => (
            <div key={demo.id} className="flex flex-col gap-3">
              <h3 className="font-medium text-ink">{demo.title}</h3>
              {demo.description ? (
                <p className="text-sm text-ink-muted">{demo.description}</p>
              ) : null}
              <LazyMount minHeight={demo.stageMinHeight}>
                <DemoStage minHeight={demo.stageMinHeight}>
                  <DemoLoader id={`${entry.slug}/${demo.id}`} />
                </DemoStage>
              </LazyMount>
              <details className="group">
                <summary className="tracking-label inline-flex cursor-pointer items-center gap-1 rounded-sm font-mono text-label text-ink-faint uppercase focus-ring select-none hover:text-ink">
                  <span className="group-open:hidden">Show code</span>
                  <span className="hidden group-open:inline">Hide code</span>
                </summary>
                <div className="mt-3">
                  <CodeBlock code={code} filename={basename(demo.file)} />
                </div>
              </details>
            </div>
          ))}
        </section>
      ) : null}

      <section className="flex flex-col gap-6">
        <SectionHeading id="api">API reference</SectionHeading>
        {entry.api.map((section) => (
          <ApiSectionTable key={section.component} section={section} />
        ))}
      </section>

      {entry.keyboard?.length ? (
        <section className="flex flex-col gap-4">
          <SectionHeading id="keyboard">Keyboard</SectionHeading>
          <KeyboardTable bindings={entry.keyboard} />
        </section>
      ) : null}

      <section className="flex flex-col gap-4">
        <SectionHeading id="source">Source</SectionHeading>
        {sources.map(({ file, code }) => (
          <details key={file} className="group">
            <summary className="tracking-label inline-flex cursor-pointer items-center gap-1 rounded-sm font-mono text-label text-ink-faint uppercase focus-ring select-none hover:text-ink">
              <span className="group-open:hidden">
                View source — {basename(file)}
              </span>
              <span className="hidden group-open:inline">
                Hide source — {basename(file)}
              </span>
            </summary>
            <div className="mt-3">
              <CodeBlock code={code} filename={basename(file)} />
            </div>
          </details>
        ))}
      </section>

      {entry.related?.length ? (
        <section className="flex flex-col gap-4">
          <SectionHeading id="related">Related</SectionHeading>
          <div className="grid gap-3 sm:grid-cols-2">
            {entry.related.map((slug) => {
              const related = componentBySlug.get(slug);
              if (!related) return null;
              return (
                <Link
                  key={slug}
                  href={`/docs/components/${slug}` as Route}
                  className="rounded-md bg-surface-1 px-4 py-3 shadow-flush focus-ring transition-shadow hover:shadow-emboss-1"
                >
                  <span className="block text-sm font-medium text-ink">
                    {related.title}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-sm text-ink-muted">
                    {related.description}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      <Pager currentHref={`/docs/components/${entry.slug}`} />
    </article>
  );
}
