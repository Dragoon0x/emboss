"use client";

import { Button } from "@/registry/emboss/ui/button";
import { toast } from "@/registry/emboss/ui/toast";

export default function ToastHero() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        onClick={() => {
          toast.add({
            title: "Preset written",
            description: "Slot A now holds the current state.",
          });
        }}
      >
        Write preset
      </Button>
      <Button
        variant="ghost"
        onClick={() => {
          void toast.promise(
            new Promise((resolve) => setTimeout(resolve, 1500)),
            {
              loading: { title: "Aligning heads…" },
              success: { title: "Calibration complete" },
              error: { title: "Calibration failed" },
            },
          );
        }}
      >
        Run calibration
      </Button>
    </div>
  );
}
