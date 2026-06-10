import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => {
  cleanup();
});

/**
 * jsdom is missing several browser APIs that Base UI and motion rely on.
 * DOM lib types claim these always exist, so shims go through Partial casts
 * that express the runtime truth.
 */

let reducedMotion = false;

/** Force `prefers-reduced-motion: reduce` for the current test. */
export function setReducedMotion(value: boolean) {
  reducedMotion = value;
}

afterEach(() => {
  reducedMotion = false;
});

const win = window as unknown as Omit<Window, "matchMedia"> & {
  matchMedia?: (query: string) => MediaQueryList;
};

win.matchMedia ??= (query: string): MediaQueryList => ({
  matches: query.includes("prefers-reduced-motion") && reducedMotion,
  media: query,
  onchange: null,
  addListener: vi.fn(),
  removeListener: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  dispatchEvent: vi.fn().mockReturnValue(false),
});

class ObserverStub {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  takeRecords = vi.fn().mockReturnValue([]);
}

const globals = globalThis as typeof globalThis & {
  ResizeObserver?: typeof ResizeObserver;
  IntersectionObserver?: typeof IntersectionObserver;
};

globals.ResizeObserver ??= ObserverStub as unknown as typeof ResizeObserver;
globals.IntersectionObserver ??=
  ObserverStub as unknown as typeof IntersectionObserver;

const elementProto = Element.prototype as Partial<Element>;
elementProto.scrollIntoView ??= vi.fn();
elementProto.hasPointerCapture ??= vi.fn().mockReturnValue(false);
elementProto.setPointerCapture ??= vi.fn();
elementProto.releasePointerCapture ??= vi.fn();
