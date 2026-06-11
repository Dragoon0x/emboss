"use client";

import { RotateCcw } from "lucide-react";
import * as React from "react";
import { Button } from "@/registry/emboss/ui/button";
import { StreamingText } from "@/registry/emboss/ui/streaming-text";

const PASSAGE =
  "State is depth. Pressed things depress, active things rise, and every shadow on this surface is cast by one movable light — so motion is never decoration, it is the state machine made visible.";

export default function StreamingTextHero() {
  const [revealed, setRevealed] = React.useState(0);
  const [run, setRun] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setRevealed((current) => {
        if (current >= PASSAGE.length) {
          window.clearInterval(id);
          return current;
        }
        return current + 2;
      });
    }, 24);
    return () => {
      window.clearInterval(id);
    };
  }, [run]);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="min-h-24 rounded-lg bg-well px-4 py-3 shadow-deboss-1">
        <StreamingText
          text={PASSAGE.slice(0, revealed)}
          isStreaming={revealed < PASSAGE.length}
        />
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="self-end"
        onClick={() => {
          setRevealed(0);
          setRun((current) => current + 1);
        }}
      >
        <RotateCcw /> Replay
      </Button>
    </div>
  );
}
