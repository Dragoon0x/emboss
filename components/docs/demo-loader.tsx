"use client";

import { demoComponents } from "@/demos/loaders";

/**
 * Resolves a manifest demo id to its lazily loaded component. CI guarantees
 * every manifest id has a loader, so a miss renders nothing rather than
 * crashing the page.
 */
export function DemoLoader({ id }: { id: string }) {
  const Demo = demoComponents[id];
  if (!Demo) return null;
  return <Demo />;
}
