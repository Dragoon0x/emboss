import type { Metadata } from "next";
import { CodeBlock } from "@/components/docs/code-block";
import {
  DocsArticle,
  DocsSection,
  InlineCode,
  P,
} from "@/components/docs/prose";
import { readSource } from "@/lib/read-source";

export const metadata: Metadata = {
  title: "Motion",
  description:
    "Five springs drive everything; CSS and JS share one physical model.",
};

export default async function MotionPage() {
  const springsSource = await readSource("registry/emboss/lib/springs.ts");
  return (
    <DocsArticle
      title="Motion"
      description="Emboss components don't pick easing curves — they pick a spring."
      currentHref="/docs/motion"
    >
      <DocsSection id="springs" title="The five springs">
        <CodeBlock code={springsSource} lang="ts" filename="lib/springs.ts" />
        <P>
          The same constants generate the CSS <InlineCode>linear()</InlineCode>{" "}
          easings in the token stylesheet (<InlineCode>ease-release</InlineCode>
          , <InlineCode>ease-settle</InlineCode>,{" "}
          <InlineCode>ease-float</InlineCode>), so a CSS transition and a JS
          spring are physically identical. The release curve carries a ~6%
          overshoot — that machined snap-back you feel when a button lets go.
        </P>
      </DocsSection>
      <DocsSection id="division" title="CSS owns depth, JS owns displacement">
        <P>
          Hover lifts, focus blooms, press travel, and overlay entrances run in
          pure CSS — cheap and SSR-safe. The <InlineCode>motion</InlineCode>{" "}
          library is reserved for things CSS can&apos;t express: sliding
          carriages that track layout, knob rotation, meter needles, and
          drag-to-dismiss.
        </P>
      </DocsSection>
      <DocsSection id="reduced-motion" title="Reduced motion">
        <P>
          Under <InlineCode>prefers-reduced-motion</InlineCode>, durations
          collapse to nothing — but depth state changes still happen instantly.
          Depth is a state signal, so it never disappears; it just stops moving.
        </P>
      </DocsSection>
    </DocsArticle>
  );
}
