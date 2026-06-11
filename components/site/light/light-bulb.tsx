"use client";

import * as React from "react";
import { useLightSource } from "@/registry/emboss/hooks/use-light-source";
import { cn } from "@/lib/utils";

/**
 * The draggable light itself: a glowing puck positioned along the current
 * light vector over its parent section. Dragging it anywhere over the
 * bench re-aims the global light; arrow keys nudge it.
 */
export function LightBulb({ className }: { className?: string }) {
  const { vector, setVector, beginDrag, endDrag } = useLightSource();
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const puckRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    sectionRef.current = puckRef.current?.closest("section") ?? null;
  }, []);

  const aimFromPointer = React.useCallback(
    (event: React.PointerEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      setVector(x, y);
    },
    [setVector],
  );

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
      ref={puckRef}
      role="slider"
      tabIndex={0}
      aria-label="Light position"
      aria-roledescription="two-dimensional slider"
      aria-valuetext={`Light ${horizontal}% from left, ${vertical}% from top`}
      aria-valuenow={horizontal}
      aria-valuemin={0}
      aria-valuemax={100}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        beginDrag();
        aimFromPointer(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          aimFromPointer(event);
        }
      }}
      onPointerUp={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
          endDrag();
        }
      }}
      onPointerCancel={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
          endDrag();
        }
      }}
      onKeyDown={onKeyDown}
      style={{
        left: `calc(50% + ${(vector.x * 42).toFixed(1)}%)`,
        top: `calc(50% + ${(vector.y * 42).toFixed(1)}%)`,
      }}
      className={cn(
        "absolute z-10 size-10 -translate-1/2 cursor-grab touch-none rounded-full focus-ring active:cursor-grabbing",
        "bg-warning shadow-emboss-2",
        "before:absolute before:-inset-3 before:-z-10 before:rounded-full before:bg-warning/25 before:blur-md",
        "motion-safe:before:animate-depth-pulse",
        className,
      )}
    />
  );
}
