import type { Metadata } from "next";
import { CodeBlock } from "@/components/docs/code-block";
import {
  DocsArticle,
  DocsSection,
  InlineCode,
  P,
} from "@/components/docs/prose";

export const metadata: Metadata = {
  title: "Theming",
  description:
    "Five variables theme the entire system: light direction, depth, accent hue, and radius.",
};

const overrideSnippet = `:root {
  /* Where light comes from (unit vector; screen y points down). */
  --light-x: -0.45;
  --light-y: -0.89;

  /* Relief intensity: 0 = flat, 1 = default, 1.5 = deep. */
  --depth: 1;

  /* Accent hue in oklch degrees: 45 = signal orange, 152 = green, 252 = blue. */
  --accent-h: 45;

  /* Multiplies the whole radius scale: 0 = square, 1 = machined, 1.5 = soft. */
  --radius-scale: 1;
}`;

const surfaceSnippet = `<div className="bg-surface-2 shadow-emboss-1 rounded-md">Raised</div>
<div className="bg-well shadow-deboss-1 rounded-md">Recessed</div>
<div className="bg-surface-3 shadow-float-1 rounded-md">Floating</div>`;

export default function ThemingPage() {
  return (
    <DocsArticle
      title="Theming"
      description="The token system is small on purpose: a handful of physical variables drive everything else."
      currentHref="/docs/theming"
    >
      <DocsSection id="the-five" title="The five knobs">
        <P>
          Every shadow, bevel, and glint in Emboss is computed from the light
          vector, scaled by depth, and clipped by the radius scale. Accent color
          rotates around a single oklch hue with lightness locked by contrast
          tests. Override any of them on <InlineCode>:root</InlineCode> — or on
          a subtree to re-light just one region.
        </P>
        <CodeBlock code={overrideSnippet} lang="css" filename="globals.css" />
      </DocsSection>
      <DocsSection id="utilities" title="What the tokens generate">
        <P>
          The theme exposes surfaces (<InlineCode>bg-surface-0…3</InlineCode>,{" "}
          <InlineCode>bg-well</InlineCode>), ink (
          <InlineCode>text-ink</InlineCode>,{" "}
          <InlineCode>text-ink-muted</InlineCode>), semantic colors, and the
          elevation recipes: <InlineCode>shadow-deboss-2</InlineCode> through{" "}
          <InlineCode>shadow-float-2</InlineCode>. Use them in your own
          components and they will obey the same light.
        </P>
        <CodeBlock code={surfaceSnippet} filename="example.tsx" />
      </DocsSection>
      <DocsSection id="dark" title="Dark mode">
        <P>
          The <InlineCode>.dark</InlineCode> class swaps the material — in the
          dark, depth reads through lit edges more than cast shadows — while the
          geometry stays identical. Components never branch on the scheme; they
          reference the same tokens in both.
        </P>
      </DocsSection>
      <DocsSection id="fonts" title="Fonts">
        <P>
          The tokens map <InlineCode>--font-sans</InlineCode> to Instrument Sans
          and <InlineCode>--font-mono</InlineCode> to JetBrains Mono, with
          system fallbacks if the fonts are absent. Numeric readouts always use
          the mono face with <InlineCode>tabular-nums</InlineCode> so values
          don&apos;t jitter as they change.
        </P>
      </DocsSection>
    </DocsArticle>
  );
}
