"use client";

import * as React from "react";
import { usePress } from "@/registry/emboss/hooks/use-press";
import { toast } from "@/registry/emboss/ui/toast";
import { cn } from "@/lib/utils";

/** The 404 page's pressable centerpiece, with a small reward for persistence. */
export function NotFoundKeycap() {
  const { pressed, pressProps } = usePress();
  const presses = React.useRef(0);
  const wasPressed = React.useRef(false);

  React.useEffect(() => {
    if (pressed && !wasPressed.current) {
      presses.current += 1;
      if (presses.current === 3) {
        toast.add({
          title: "Persistent. We respect that.",
          description: "The page still doesn't exist, though.",
        });
      }
    }
    wasPressed.current = pressed;
  }, [pressed]);

  return (
    <button
      type="button"
      aria-label="A keycap for a page that does not exist"
      {...pressProps}
      className={cn(
        "flex h-36 w-64 cursor-pointer items-center justify-center rounded-xl bg-surface-2 focus-ring select-none",
        "transition-[box-shadow,translate] duration-(--duration-release) ease-(--ease-release)",
        "shadow-emboss-2 hover:shadow-emboss-3",
        "data-pressed:translate-[calc(var(--away-x)*3px)_calc(var(--away-y)*3px)] data-pressed:shadow-flush data-pressed:duration-(--duration-press) data-pressed:ease-(--ease-press)",
      )}
    >
      <span
        aria-hidden
        className="font-mono text-6xl font-semibold text-ink tabular-nums text-engraved"
      >
        404
      </span>
    </button>
  );
}
