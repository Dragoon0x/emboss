"use client";

import { Dices, RotateCcw } from "lucide-react";
import * as React from "react";
import { CopyButton } from "@/components/docs/copy-button";
import {
  buildSnippet,
  effectiveValue,
  resetOverrides,
  setOverride,
  shuffleOverrides,
  useOverrides,
} from "@/lib/theme-store";
import { Button } from "@/registry/emboss/ui/button";
import { Knob } from "@/registry/emboss/ui/knob";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/emboss/ui/segmented-control";
import { Slider } from "@/registry/emboss/ui/slider";

const RADIUS_OPTIONS = [
  { value: "0", label: "Square" },
  { value: "1", label: "Machined" },
  { value: "1.5", label: "Soft" },
] as const;

/** The control rack: five physics variables, tuned with the library's own hardware. */
export function Customizer() {
  const overrides = useOverrides();
  const accentH = Math.round(effectiveValue(overrides, "--accent-h"));
  const depth = effectiveValue(overrides, "--depth");
  const radiusScale = effectiveValue(overrides, "--radius-scale");
  const snippet = buildSnippet(overrides);
  const shuffleSeed = React.useRef(1);

  return (
    <section
      id="customize"
      aria-labelledby="customize-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="tracking-label font-mono text-label text-ink-muted uppercase text-engraved">
          Tune the machine
        </p>
        <h2
          id="customize-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-ink"
        >
          Make it yours.
        </h2>
        <p className="mt-3 text-ink-muted">
          Five variables theme the entire system. Tune them here — the whole
          page obeys — then copy the block into your stylesheet.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-8 rounded-xl bg-surface-2 p-6 shadow-emboss-1 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex flex-col items-center gap-2">
              <Knob
                size="lg"
                value={accentH}
                onValueChange={(value) => {
                  setOverride("--accent-h", value);
                }}
                min={0}
                max={360}
                aria-label="Accent hue"
                getValueText={(value) => `${value} degrees`}
              />
              <span className="tracking-label font-mono text-label text-ink-faint uppercase">
                Accent · {accentH}°
              </span>
            </div>

            <div className="flex min-w-56 flex-1 flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span
                  id="relief-label"
                  className="tracking-label font-mono text-label text-ink-faint uppercase"
                >
                  Relief · ×{depth.toFixed(2)}
                </span>
                <Slider
                  aria-labelledby="relief-label"
                  value={[depth]}
                  min={0}
                  max={1.5}
                  step={0.05}
                  onValueChange={(value: number | readonly number[]) => {
                    const next = typeof value === "number" ? value : value[0];
                    if (typeof next === "number") setOverride("--depth", next);
                  }}
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="tracking-label font-mono text-label text-ink-faint uppercase">
                  Radius
                </span>
                <SegmentedControl
                  aria-label="Radius scale"
                  value={String(radiusScale)}
                  onValueChange={(value) => {
                    setOverride("--radius-scale", Number(value));
                  }}
                >
                  {RADIUS_OPTIONS.map((option) => (
                    <SegmentedControlItem
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </SegmentedControlItem>
                  ))}
                </SegmentedControl>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-edge-line pt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                shuffleSeed.current += 1;
                shuffleOverrides(shuffleSeed.current);
              }}
            >
              <Dices /> Shuffle
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                resetOverrides();
              }}
            >
              <RotateCcw /> Reset
            </Button>
          </div>
        </div>

        <figure className="flex flex-col overflow-hidden rounded-xl bg-well shadow-deboss-1">
          <figcaption className="flex h-10 items-center justify-between border-b border-edge-line pr-1.5 pl-4">
            <span className="tracking-label font-mono text-label text-ink-faint uppercase text-engraved">
              your-globals.css
            </span>
            <CopyButton text={snippet} label="Copy theme overrides" />
          </figcaption>
          <pre className="flex-1 overflow-auto p-4 font-mono text-[0.8125rem] leading-relaxed text-ink">
            {snippet}
          </pre>
          <p className="border-t border-edge-line px-4 py-3 text-sm text-ink-muted">
            Paste into your stylesheet&apos;s <code>:root</code> — or keep
            tuning; this page remembers.
          </p>
        </figure>
      </div>
    </section>
  );
}
