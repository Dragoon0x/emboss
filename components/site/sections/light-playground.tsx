"use client";

import * as React from "react";
import { LightBulb } from "@/components/site/light/light-bulb";
import { useLightSource } from "@/registry/emboss/hooks/use-light-source";
import { Button } from "@/registry/emboss/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/emboss/ui/card";
import { Input } from "@/registry/emboss/ui/input";
import { Knob } from "@/registry/emboss/ui/knob";
import { Meter } from "@/registry/emboss/ui/meter";
import { Switch } from "@/registry/emboss/ui/switch";

function LightReadout() {
  const { vector } = useLightSource();
  return (
    <p className="tracking-label font-mono text-label text-ink-faint uppercase tabular-nums">
      --light-x: {vector.x.toFixed(2)} · --light-y: {vector.y.toFixed(2)}
    </p>
  );
}

/** The signature section: drag the bulb, the whole page re-lights. */
export function LightPlayground() {
  const [drive, setDrive] = React.useState(42);
  return (
    <section
      id="light"
      aria-labelledby="light-heading"
      className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="tracking-label font-mono text-label text-ink-muted uppercase text-engraved">
          The signature trick
        </p>
        <h2
          id="light-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-ink"
        >
          One light. Every shadow.
        </h2>
        <p className="mt-3 text-ink-muted">
          Components don&apos;t ship hardcoded shadows — they derive them from
          two CSS variables: the light&apos;s position. Drag the bulb and
          everything on this page re-lights, instantly, in pure CSS.
        </p>
      </div>

      <div className="relative mt-10 rounded-xl bg-surface-1 p-6 shadow-deboss-1 sm:p-10">
        <LightBulb />
        <p
          aria-hidden
          className="tracking-label absolute top-4 left-1/2 -translate-x-1/2 font-mono text-label text-ink-faint uppercase text-engraved"
        >
          drag the light
        </p>
        <div className="grid items-start gap-6 pt-8 sm:grid-cols-2">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Drive stage</CardTitle>
              <CardDescription>
                Watch the bevels follow the bulb.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-6">
              <Knob
                value={drive}
                onValueChange={setDrive}
                aria-label="Drive"
                getValueText={(v) => `${v}%`}
              />
              <div className="flex flex-1 flex-col gap-3">
                <Meter value={drive} aria-label="Drive level" />
                <Switch aria-label="Saturation" defaultChecked />
              </div>
            </CardContent>
          </Card>
          <div className="flex w-full flex-col gap-4">
            <div className="flex flex-wrap gap-3">
              <Button>Raised</Button>
              <Button variant="accent">Accent</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <Input aria-label="A recessed well" placeholder="A recessed well" />
            <div className="rounded-md bg-surface-3 p-4 shadow-float-1">
              <p className="text-sm text-ink-muted">
                A floating plate — its penumbra stretches away from the bulb.
              </p>
            </div>
            <LightReadout />
          </div>
        </div>
      </div>
    </section>
  );
}
