import { Pager } from "./pager";

/** Shared frame for getting-started pages: header, prose body, pager. */
export function DocsArticle({
  title,
  description,
  currentHref,
  children,
}: {
  title: string;
  description: string;
  currentHref: string;
  children: React.ReactNode;
}) {
  return (
    <article className="flex max-w-3xl flex-col gap-10">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          {title}
        </h1>
        <p className="text-ink-muted">{description}</p>
      </header>
      {children}
      <Pager currentHref={currentHref} />
    </article>
  );
}

export function DocsSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2
        id={id}
        className="scroll-mt-20 text-xl font-semibold tracking-tight text-ink"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="leading-relaxed text-ink-muted">{children}</p>;
}

export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-xs bg-well px-1.5 py-0.5 font-mono text-[0.8125rem] text-ink">
      {children}
    </code>
  );
}
