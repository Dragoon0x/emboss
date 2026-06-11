import type { Metadata } from "next";
import { CodeBlock } from "@/components/docs/code-block";
import { CommandWell } from "@/components/docs/install-block";
import {
  DocsArticle,
  DocsSection,
  InlineCode,
  P,
} from "@/components/docs/prose";

export const metadata: Metadata = {
  title: "Installation",
  description:
    "Point your project at the registry, add components, or copy the source by hand.",
};

const registriesSnippet = `{
  "registries": {
    "@emboss": "https://emboss-one.vercel.app/r/{name}.json"
  }
}`;

const usageSnippet = `import { Button } from "@/components/ui/button";

export default function Page() {
  return <Button variant="accent">Engage</Button>;
}`;

export default function InstallationPage() {
  return (
    <DocsArticle
      title="Installation"
      description="Components install as source files through the shadcn CLI — no package, no lock-in."
      currentHref="/docs/installation"
    >
      <DocsSection id="namespace" title="1. Point your project at the registry">
        <P>
          Add the <InlineCode>@emboss</InlineCode> namespace to the{" "}
          <InlineCode>registries</InlineCode> field of your{" "}
          <InlineCode>components.json</InlineCode>. If you don&apos;t have a{" "}
          <InlineCode>components.json</InlineCode> yet, run{" "}
          <InlineCode>npx shadcn@latest init</InlineCode> first.
        </P>
        <CodeBlock
          code={registriesSnippet}
          lang="json"
          filename="components.json"
        />
      </DocsSection>
      <DocsSection id="add" title="2. Add components">
        <CommandWell command="shadcn@latest add @emboss/button @emboss/switch" />
        <P>
          The CLI copies the component source into{" "}
          <InlineCode>components/ui/</InlineCode>, installs its npm
          dependencies, and merges the Emboss design tokens into your stylesheet
          the first time. Components can also be added directly by URL without
          the namespace:{" "}
          <InlineCode>
            npx shadcn@latest add https://emboss-one.vercel.app/r/button.json
          </InlineCode>
          .
        </P>
      </DocsSection>
      <DocsSection id="use" title="3. Use them">
        <CodeBlock code={usageSnippet} filename="page.tsx" />
        <P>
          The source is yours: restyle it, extend it, delete the parts you
          don&apos;t need. To pull upstream changes later, re-run the add
          command with <InlineCode>--diff</InlineCode> to preview or{" "}
          <InlineCode>--overwrite</InlineCode> to apply.
        </P>
      </DocsSection>
      <DocsSection id="manual" title="Prefer copy-paste?">
        <P>
          Every component page shows its complete source with consumer-ready
          import paths, plus the exact dependency install line. Copy both, add
          the tokens from the Theming page, and you are done — the registry is a
          convenience, not a requirement.
        </P>
      </DocsSection>
      <DocsSection id="dark-mode" title="Dark mode">
        <P>
          Tokens flip on a <InlineCode>.dark</InlineCode> class. In projects
          that don&apos;t already define it, enable class-based dark mode with
          one line in your CSS:{" "}
          <InlineCode>
            @custom-variant dark (&amp;:where(.dark, .dark *));
          </InlineCode>
        </P>
      </DocsSection>
    </DocsArticle>
  );
}
