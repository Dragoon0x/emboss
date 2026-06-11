"use client";

import * as React from "react";
import { Meter, MeterLabel, MeterValue } from "@/registry/emboss/ui/meter";

export default function MeterHero() {
  const [level, setLevel] = React.useState(62);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setLevel((current) => {
        const drift = Math.sin(Date.now() / 700) * 18;
        const target = 62 + drift;
        return Math.round(current + (target - current) * 0.4);
      });
    }, 240);
    return () => {
      window.clearInterval(id);
    };
  }, []);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Meter value={level} aria-label="Master level">
        <div className="flex items-center justify-between pt-2">
          <MeterLabel>Master</MeterLabel>
          <MeterValue />
        </div>
      </Meter>
    </div>
  );
}
