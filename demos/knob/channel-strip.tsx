"use client";

import * as React from "react";
import { Knob } from "@/registry/emboss/ui/knob";
import { Meter } from "@/registry/emboss/ui/meter";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/emboss/ui/segmented-control";
import { Slider } from "@/registry/emboss/ui/slider";
import { Stepper } from "@/registry/emboss/ui/stepper";
import { Switch } from "@/registry/emboss/ui/switch";

export default function ChannelStrip() {
  const [drive, setDrive] = React.useState(35);
  const [fader, setFader] = React.useState([72]);
  const level = Math.round((drive * 0.4 + (fader[0] ?? 0) * 0.6) * 0.95);

  return (
    <div className="flex w-full max-w-md flex-col gap-5 rounded-lg bg-surface-2 p-5 shadow-emboss-1">
      <div className="flex items-center justify-between">
        <p className="tracking-label font-mono text-label text-ink-faint uppercase text-engraved">
          CH 3 · Drum bus
        </p>
        <Switch aria-label="Channel on" defaultChecked />
      </div>
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col items-center gap-1.5">
          <Knob
            value={drive}
            onValueChange={setDrive}
            aria-label="Drive"
            getValueText={(v) => `${v}%`}
          />
          <span className="tracking-label font-mono text-label text-ink-faint uppercase">
            Drive
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <Slider
            value={fader}
            onValueChange={(value) => {
              setFader(Array.isArray(value) ? value : [value]);
            }}
            aria-label="Fader"
          />
          <Meter value={level} aria-label="Channel level" />
        </div>
        <Stepper
          defaultValue={0}
          min={-24}
          max={24}
          aria-label="Trim, decibels"
        />
      </div>
      <SegmentedControl defaultValue="stereo" aria-label="Channel width">
        <SegmentedControlItem value="mono">Mono</SegmentedControlItem>
        <SegmentedControlItem value="stereo">Stereo</SegmentedControlItem>
        <SegmentedControlItem value="wide">Wide</SegmentedControlItem>
      </SegmentedControl>
    </div>
  );
}
