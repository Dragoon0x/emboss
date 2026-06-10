import type { Metadata } from "next";
import { LightPad } from "@/components/site/light/light-pad";
import {
  DocsArticle,
  DocsSection,
  InlineCode,
  P,
} from "@/components/docs/prose";

export const metadata: Metadata = {
  title: "Depth & Light",
  description:
    "The elevation scale, the state-to-depth grammar, and how one light casts every shadow.",
};

const SCALE = [
  {
    token: "shadow-deboss-2",
    role: "Deep well — OTP cells, knob recesses, meter housings.",
  },
  {
    token: "shadow-deboss-1",
    role: "Standard well — inputs, latched selections.",
  },
  {
    token: "shadow-flush",
    role: "Level with the surface — a pressed button mid-press.",
  },
  { token: "shadow-emboss-1", role: "Resting raised — buttons, cards." },
  { token: "shadow-emboss-2", role: "Hover lift — a control inviting touch." },
  { token: "shadow-emboss-3", role: "Grabbed — a thumb mid-drag." },
  { token: "shadow-float-1", role: "Floating — tooltips, popovers, menus." },
  { token: "shadow-float-2", role: "Floating high — dialogs, sheets, toasts." },
] as const;

export default function DepthPage() {
  return (
    <DocsArticle
      title="Depth & Light"
      description="One rule, everywhere: the z-axis is the state machine."
      currentHref="/docs/depth"
    >
      <DocsSection id="grammar" title="The grammar">
        <P>
          A momentary press travels from <InlineCode>emboss-1</InlineCode> to{" "}
          <InlineCode>flush</InlineCode> and springs back. A latched selection
          settles into <InlineCode>deboss-1</InlineCode> — pressed into the
          chassis until released. Hover lifts one level. Dragging lifts to{" "}
          <InlineCode>emboss-3</InlineCode>. Overlays never share the page
          plane; they only float. Once you have seen the grammar, every Emboss
          component reads the same way.
        </P>
      </DocsSection>
      <DocsSection id="scale" title="The elevation scale">
        <div className="overflow-x-auto rounded-md bg-surface-1 shadow-flush">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-edge-line">
                <th
                  scope="col"
                  className="tracking-label px-4 py-2.5 text-left font-mono text-label text-ink-faint uppercase text-engraved"
                >
                  Token
                </th>
                <th
                  scope="col"
                  className="tracking-label px-4 py-2.5 text-left font-mono text-label text-ink-faint uppercase text-engraved"
                >
                  Role
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge-line">
              {SCALE.map((row) => (
                <tr key={row.token}>
                  <td className="px-4 py-2.5 font-mono text-[0.8125rem] whitespace-nowrap text-ink">
                    {row.token}
                  </td>
                  <td className="px-4 py-2.5 text-ink-muted">{row.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocsSection>
      <DocsSection id="light" title="One light, every shadow">
        <P>
          Shadows aren&apos;t hardcoded. Each recipe is a{" "}
          <InlineCode>calc()</InlineCode> of the light vector — offset along the
          light for shaded edges, against it for lit bevels and cast shadows.
          Drag the pad below and watch this page re-light; the same two
          variables drive every component you install.
        </P>
        <div className="flex items-center justify-center rounded-lg bg-well px-6 py-10 shadow-deboss-1">
          <LightPad />
        </div>
      </DocsSection>
      <DocsSection id="never-alone" title="Depth is never the only channel">
        <P>
          Every state that depth communicates is also carried by color, a glyph,
          or text — and always by ARIA state. Flatten the entire system with{" "}
          <InlineCode>--depth: 0</InlineCode> and nothing becomes ambiguous; it
          just stops being tactile.
        </P>
      </DocsSection>
    </DocsArticle>
  );
}
