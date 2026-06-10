import type { Metadata } from "next";
import {
  DocsArticle,
  DocsSection,
  InlineCode,
  P,
} from "@/components/docs/prose";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "Contrast enforced by test, depth as a reinforcing channel, and full keyboard maps.",
};

export default function AccessibilityPage() {
  return (
    <DocsArticle
      title="Accessibility"
      description="Tactile styles have a bad accessibility reputation. Emboss is built to be the counterexample."
      currentHref="/docs/accessibility"
    >
      <DocsSection id="contrast" title="Contrast is enforced, not eyeballed">
        <P>
          The palette&apos;s lightness values are locked by an automated WCAG
          matrix: every ink on every surface at 4.5:1 or better (7:1 for primary
          ink), every foreground on its base color, and every control boundary
          and focus ring at 3:1 — in both schemes. If a token change would break
          a pair, the build fails.
        </P>
      </DocsSection>
      <DocsSection id="channels" title="Depth is a reinforcing channel">
        <P>
          A checked checkbox is a raised accent glyph — color, shape, and
          elevation agreeing with <InlineCode>aria-checked</InlineCode>. The
          switch carries engraved I/O glyphs so its state survives both
          grayscale and flattening. Set <InlineCode>--depth: 0</InlineCode> and
          audit your UI: nothing should change meaning.
        </P>
      </DocsSection>
      <DocsSection id="focus" title="Focus">
        <P>
          Focus is a real <InlineCode>outline</InlineCode> in the
          instrument-backlight cyan — visible against every surface, distinct
          from the accent, and intact under forced-colors mode where shadows
          vanish. The tactile flourish layers on top; the outline carries the
          compliance.
        </P>
      </DocsSection>
      <DocsSection id="keyboard" title="Keyboard">
        <P>
          Standard controls inherit complete keyboard behavior from their
          underlying primitives. The hardware showpieces — knob, stepper,
          segmented control — document full keyboard maps on their pages,
          including fine and coarse adjustment steps.
        </P>
      </DocsSection>
      <DocsSection id="touch" title="Touch">
        <P>
          The <InlineCode>lg</InlineCode> control height meets the 44px touch
          minimum, and smaller controls expand their effective hit area with an
          invisible pseudo-element so precision is never required.
        </P>
      </DocsSection>
    </DocsArticle>
  );
}
