"use client";

import * as React from "react";

/** The direction light arrives from, as a unit-ish vector. Screen y points down. */
export interface LightVector {
  x: number;
  y: number;
}

export interface UseLightSourceOptions {
  /**
   * localStorage key the vector is persisted under when a drag ends.
   * Pass null to disable persistence.
   */
  persistKey?: string | null;
}

const DEFAULT_VECTOR: LightVector = { x: -0.45, y: -0.89 };
const MAX_LENGTH = 1;
const MIN_LENGTH = 0.35;

function clampVector(x: number, y: number): LightVector {
  const length = Math.hypot(x, y);
  if (length === 0) return DEFAULT_VECTOR;
  const scale =
    length > MAX_LENGTH
      ? MAX_LENGTH / length
      : length < MIN_LENGTH
        ? MIN_LENGTH / length
        : 1;
  return { x: x * scale, y: y * scale };
}

function readCurrentVector(): LightVector {
  const styles = getComputedStyle(document.documentElement);
  const x = Number.parseFloat(styles.getPropertyValue("--light-x"));
  const y = Number.parseFloat(styles.getPropertyValue("--light-y"));
  if (Number.isFinite(x) && Number.isFinite(y)) return clampVector(x, y);
  return DEFAULT_VECTOR;
}

function persistVector(key: string, vector: LightVector) {
  try {
    const raw = localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    const base =
      parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : {};
    base["--light-x"] = Number(vector.x.toFixed(3));
    base["--light-y"] = Number(vector.y.toFixed(3));
    localStorage.setItem(key, JSON.stringify(base));
  } catch {
    // Persistence is best-effort; private mode and quota errors are fine.
  }
}

/**
 * Drives the global light source. Writes `--light-x`/`--light-y` straight to
 * the root element inside a single requestAnimationFrame loop, so the whole
 * page re-lights without a React re-render. While a drag is active the root
 * carries `data-light-dragging`, which the token stylesheet uses to suspend
 * transitions.
 *
 * @example
 * const light = useLightSource();
 * light.beginDrag();
 * light.setVector(0.6, -0.8);
 * light.endDrag();
 */
export function useLightSource(options: UseLightSourceOptions = {}) {
  const { persistKey = "emboss-overrides" } = options;
  const [vector, setVectorState] = React.useState<LightVector>(DEFAULT_VECTOR);
  const pendingRef = React.useRef<LightVector | null>(null);
  const frameRef = React.useRef<number | null>(null);
  const draggingRef = React.useRef(false);

  React.useEffect(() => {
    // One-time post-mount sync with the DOM-owned value: a lazy useState
    // initializer would read the DOM during render and cause a hydration
    // mismatch when persisted overrides differ from the server default.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVectorState(readCurrentVector());
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      if (draggingRef.current) {
        delete document.documentElement.dataset.lightDragging;
      }
    };
  }, []);

  const flush = React.useCallback(() => {
    frameRef.current = null;
    const next = pendingRef.current;
    if (!next) return;
    pendingRef.current = null;
    const root = document.documentElement;
    root.style.setProperty("--light-x", next.x.toFixed(3));
    root.style.setProperty("--light-y", next.y.toFixed(3));
    setVectorState(next);
  }, []);

  const setVector = React.useCallback(
    (x: number, y: number) => {
      pendingRef.current = clampVector(x, y);
      frameRef.current ??= requestAnimationFrame(flush);
    },
    [flush],
  );

  const beginDrag = React.useCallback(() => {
    draggingRef.current = true;
    document.documentElement.dataset.lightDragging = "";
  }, []);

  const endDrag = React.useCallback(() => {
    draggingRef.current = false;
    delete document.documentElement.dataset.lightDragging;
    const current = pendingRef.current;
    if (current) flush();
    if (persistKey) {
      persistVector(persistKey, current ?? readCurrentVector());
    }
  }, [flush, persistKey]);

  return { vector, setVector, beginDrag, endDrag };
}
