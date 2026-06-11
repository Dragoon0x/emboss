"use client";

import * as React from "react";
import { Knob } from "@/registry/emboss/ui/knob";

export default function KnobHero() {
  const [cutoff, setCutoff] = React.useState(64);
  return (
    <div className="flex flex-col items-center gap-3">
      <Knob
        size="lg"
        value={cutoff}
        onValueChange={setCutoff}
        min={0}
        max={127}
        aria-label="Filter cutoff"
        getValueText={(value) => `${value} of 127`}
      />
      <p className="font-mono text-sm text-ink-muted tabular-nums">
        cutoff {cutoff}
      </p>
    </div>
  );
}
