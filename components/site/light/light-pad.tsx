"use client";

import * as React from "react";
import { useLightSource } from "@/registry/emboss/hooks/use-light-source";
import { cn } from "@/lib/utils";

/**
 * A circular 2D pad that positions the global light source. The thumb sits
 * where the light is; dragging it (or pressing arrow keys) re-lights the
 * entire page.
 */
export function LightPad({ className }: { className?: string }) {
  const { vector, setVector, beginDrag, endDrag } = useLightSource();
  const padRef = React.useRef<HTMLDivElement>(null);

  const applyPointer = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const pad = padRef.current;
      if (!pad) return;
      const rect = pad.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      setVector(x, y);
    },
    [setVector],
  );

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    beginDrag();
    applyPointer(event);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      applyPointer(event);
    }
  };

  const onPointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
      endDrag();
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.2 : 0.05;
    let { x, y } = vector;
    switch (event.key) {
      case "ArrowLeft":
        x -= step;
        break;
      case "ArrowRight":
        x += step;
        break;
      case "ArrowUp":
        y -= step;
        break;
      case "ArrowDown":
        y += step;
        break;
      case "Home":
        x = -0.45;
        y = -0.89;
        break;
      default:
        return;
    }
    event.preventDefault();
    setVector(x, y);
    endDrag();
  };

  const horizontal = Math.round(((vector.x + 1) / 2) * 100);
  const vertical = Math.round(((vector.y + 1) / 2) * 100);

  return (
    <div
      ref={padRef}
      role="slider"
      tabIndex={0}
      aria-label="Light position"
      aria-roledescription="two-dimensional slider"
      aria-valuetext={`Light ${horizontal}% from left, ${vertical}% from top`}
      aria-valuenow={horizontal}
      aria-valuemin={0}
      aria-valuemax={100}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onKeyDown={onKeyDown}
      className={cn(
        "relative size-24 touch-none rounded-full bg-well shadow-deboss-1 focus-ring select-none",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute top-1/2 left-1/2 size-2 -translate-1/2 rounded-full bg-edge-strong"
      />
      <span
        aria-hidden
        className="absolute top-1/2 left-1/2 size-5 rounded-full bg-warning shadow-emboss-2"
        style={{
          transform: `translate(calc(-50% + ${(vector.x * 38).toFixed(1)}px), calc(-50% + ${(vector.y * 38).toFixed(1)}px))`,
        }}
      />
    </div>
  );
}
