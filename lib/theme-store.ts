"use client";

import * as React from "react";

/** The five tunable physics variables, shared with the pre-paint restore script. */
export const OVERRIDE_KEYS = [
  "--light-x",
  "--light-y",
  "--depth",
  "--accent-h",
  "--radius-scale",
] as const;

export type OverrideKey = (typeof OVERRIDE_KEYS)[number];
export type Overrides = Partial<Record<OverrideKey, number>>;

/** Token defaults, used for the emitted snippet when a knob is untouched. */
export const OVERRIDE_DEFAULTS: Record<OverrideKey, number> = {
  "--light-x": -0.45,
  "--light-y": -0.89,
  "--depth": 1,
  "--accent-h": 45,
  "--radius-scale": 1,
};

const STORAGE_KEY = "emboss-overrides";
const listeners = new Set<() => void>();
let current: Overrides = {};
let hydrated = false;

function emit() {
  for (const listener of listeners) listener();
}

function applyToRoot() {
  const root = document.documentElement;
  for (const key of OVERRIDE_KEYS) {
    const value = current[key];
    if (value === undefined) root.style.removeProperty(key);
    else root.style.setProperty(key, String(value));
  }
}

function persist() {
  try {
    if (Object.keys(current).length === 0) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    }
  } catch {
    // Best-effort persistence.
  }
}

function readStorage(): Overrides {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const result: Overrides = {};
    for (const key of OVERRIDE_KEYS) {
      const value = (parsed as Record<string, unknown>)[key];
      if (typeof value === "number" && Number.isFinite(value)) {
        result[key] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function setOverride(key: OverrideKey, value: number | null) {
  if (value === null) {
    const { [key]: _removed, ...rest } = current;
    current = rest;
  } else {
    current = { ...current, [key]: Number(value.toFixed(3)) };
  }
  applyToRoot();
  persist();
  emit();
}

export function resetOverrides() {
  current = {};
  applyToRoot();
  persist();
  emit();
}

/** A tasteful randomization: hue anywhere, light from the upper hemisphere. */
export function shuffleOverrides(seed: number) {
  const hue = Math.round((seed * 9301 + 49297) % 360);
  const angle = ((seed * 233280) % 140) + 200; // 200°–340°: light from above
  const radians = (angle * Math.PI) / 180;
  current = {
    ...current,
    "--accent-h": hue,
    "--light-x": Number(Math.cos(radians).toFixed(3)),
    "--light-y": Number(Math.sin(radians).toFixed(3)),
  };
  applyToRoot();
  persist();
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Overrides {
  return current;
}

const EMPTY: Overrides = {};
function getServerSnapshot(): Overrides {
  return EMPTY;
}

/** The current overrides, synced across every customizer control. */
export function useOverrides(): Overrides {
  const overrides = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  React.useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    const stored = readStorage();
    if (Object.keys(stored).length > 0) {
      current = stored;
      emit();
    }
  }, []);

  return overrides;
}

/** The effective value for a key: override if set, token default otherwise. */
export function effectiveValue(overrides: Overrides, key: OverrideKey): number {
  return overrides[key] ?? OVERRIDE_DEFAULTS[key];
}

/** The copyable CSS block reflecting the current tuning. */
export function buildSnippet(overrides: Overrides): string {
  const lines = OVERRIDE_KEYS.map(
    (key) => `  ${key}: ${effectiveValue(overrides, key)};`,
  );
  return `:root {\n${lines.join("\n")}\n}`;
}
