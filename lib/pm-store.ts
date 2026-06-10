"use client";

import * as React from "react";

export const PACKAGE_MANAGERS = ["pnpm", "npm", "yarn", "bun"] as const;
export type Pm = (typeof PACKAGE_MANAGERS)[number];

const STORAGE_KEY = "emboss-pm";
const listeners = new Set<() => void>();
let current: Pm = "pnpm";
let hydrated = false;

function emit() {
  for (const listener of listeners) listener();
}

export function setPm(pm: Pm) {
  current = pm;
  try {
    localStorage.setItem(STORAGE_KEY, pm);
  } catch {
    // Persistence is best-effort.
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Pm {
  return current;
}

function getServerSnapshot(): Pm {
  return "pnpm";
}

/**
 * The package manager selected for install commands, synced across every
 * code block on the site and persisted between visits.
 */
export function usePm(): Pm {
  const pm = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  React.useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (
        stored &&
        stored !== current &&
        (PACKAGE_MANAGERS as readonly string[]).includes(stored)
      ) {
        current = stored as Pm;
        emit();
      }
    } catch {
      // Ignore unavailable storage.
    }
  }, []);

  return pm;
}

/** The run-a-package-binary command for each package manager. */
export function dlx(pm: Pm): string {
  switch (pm) {
    case "pnpm":
      return "pnpm dlx";
    case "npm":
      return "npx";
    case "yarn":
      return "yarn dlx";
    case "bun":
      return "bunx";
  }
}

/** The add-dependencies command for each package manager. */
export function addDeps(pm: Pm, deps: string[]): string {
  const list = deps.join(" ");
  switch (pm) {
    case "pnpm":
      return `pnpm add ${list}`;
    case "npm":
      return `npm install ${list}`;
    case "yarn":
      return `yarn add ${list}`;
    case "bun":
      return `bun add ${list}`;
  }
}
