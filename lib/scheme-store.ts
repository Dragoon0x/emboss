"use client";

import * as React from "react";

export type Scheme = "light" | "dark";

const STORAGE_KEY = "emboss-scheme";
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener("storage", emit);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", emit);
    }
  };
}

function getSnapshot(): Scheme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Scheme {
  return "light";
}

/** Applies a scheme to the document and persists the explicit choice. */
export function setScheme(scheme: Scheme) {
  document.documentElement.classList.toggle("dark", scheme === "dark");
  try {
    localStorage.setItem(STORAGE_KEY, scheme);
  } catch {
    // Persistence is best-effort.
  }
  emit();
}

/**
 * The current color scheme. The pre-paint inline script applies the stored
 * or system preference before hydration; this hook just mirrors the class.
 */
export function useScheme(): Scheme {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
