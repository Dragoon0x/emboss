import { highlight, type CodeLang } from "@/lib/highlight";
import { cn } from "@/lib/utils";
import { CopyButton } from "./copy-button";

/**
 * A recessed code well with an engraved filename tab. Highlighting happens
 * at build time; the copy button receives the raw text.
 */
export async function CodeBlock({
  code,
  lang = "tsx",
  filename,
  className,
}: {
  code: string;
  lang?: CodeLang;
  filename?: string;
  className?: string;
}) {
  const html = await highlight(code, lang);
  return (
    <figure
      data-slot="code-block"
      className={cn(
        "overflow-hidden rounded-md bg-well shadow-deboss-1",
        className,
      )}
    >
      <figcaption className="flex h-10 items-center justify-between border-b border-edge-line pr-1.5 pl-4">
        <span className="tracking-label font-mono text-label text-ink-faint uppercase text-engraved">
          {filename ?? lang}
        </span>
        <CopyButton text={code} />
      </figcaption>
      <div
        className="max-h-[480px] overflow-auto p-4 font-mono text-[0.8125rem] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  );
}
