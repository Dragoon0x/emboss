import { CodeBlock } from "@/components/docs/code-block";
import { CommandWell } from "@/components/docs/install-block";

const registriesSnippet = `{
  "registries": {
    "@emboss": "https://emboss-one.vercel.app/r/{name}.json"
  }
}`;

const usageSnippet = `import { Button } from "@/components/ui/button";

export default function Page() {
  return <Button variant="accent">Engage</Button>;
}`;

/** Three machined steps from zero to a pressed button. */
export function InstallSection() {
  return (
    <section
      id="install"
      aria-labelledby="install-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="tracking-label font-mono text-label text-ink-muted uppercase text-engraved">
          Own the source
        </p>
        <h2
          id="install-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-ink"
        >
          Installed into your codebase, not around it.
        </h2>
        <p className="mt-3 text-ink-muted">
          No package to depend on, no version to chase. The TypeScript lands in
          your repo — restyle it, fork it, own it.
        </p>
      </div>

      <ol className="mx-auto mt-10 flex max-w-2xl flex-col gap-4">
        {[
          {
            title: "Point your project at the registry",
            body: (
              <CodeBlock
                code={registriesSnippet}
                lang="json"
                filename="components.json"
              />
            ),
          },
          {
            title: "Add components",
            body: (
              <CommandWell command="shadcn@latest add @emboss/button @emboss/knob" />
            ),
          },
          {
            title: "Ship",
            body: <CodeBlock code={usageSnippet} filename="page.tsx" />,
          },
        ].map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col gap-3 rounded-xl bg-surface-2 p-5 shadow-emboss-1"
          >
            <p className="flex items-center gap-3 text-sm font-semibold text-ink">
              <span
                aria-hidden
                className="flex size-6 items-center justify-center rounded-sm bg-well font-mono text-xs text-ink-muted tabular-nums shadow-deboss-1"
              >
                {index + 1}
              </span>
              {step.title}
            </p>
            {step.body}
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-ink-muted">
        Prefer copy-paste? Every docs page carries the full source with
        consumer-ready import paths.
      </p>
    </section>
  );
}
